const COOLDOWN_KEY = 'alsharma_contact_last_sent_at'
const COOLDOWN_MS = 60 * 1000
const FAVICON_INTERVAL_MS = 320
const FAVICON_FRAME_COUNT = 8
const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]):not([tabindex="-1"]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'

let initialized = false
let lastSentMemory = 0

function initFavicon() {
  const link = document.querySelector("link[rel='icon']")
  if (!link) return

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  if (reducedMotion.matches) return

  const S = 32
  const H = S / 2
  const canvas = document.createElement('canvas')
  canvas.width = S
  canvas.height = S
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  // Pre-render 8 discrete frames once so runtime ticks never allocate or encode PNGs.
  const frames = []
  for (let i = 0; i < FAVICON_FRAME_COUNT; i++) {
    const angle = (i / FAVICON_FRAME_COUNT) * Math.PI * 2
    const pulse = Math.sin(angle) * 0.3 + 0.7
    ctx.clearRect(0, 0, S, S)

    ctx.beginPath()
    ctx.arc(H, H, 12, 0, Math.PI * 2)
    ctx.strokeStyle = 'rgba(201,168,76,' + 0.3 * pulse + ')'
    ctx.lineWidth = 1
    ctx.stroke()

    const g = ctx.createRadialGradient(H, H, 0, H, H, 10 + pulse * 3)
    g.addColorStop(0, 'rgba(201,168,76,' + 0.35 * pulse + ')')
    g.addColorStop(1, 'transparent')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, S, S)

    ctx.beginPath()
    ctx.arc(H, H, 5 + pulse * 1.5, 0, Math.PI * 2)
    const ng = ctx.createRadialGradient(H - 2, H - 2, 0, H, H, 7)
    ng.addColorStop(0, '#e8d48b')
    ng.addColorStop(1, '#8b7a3a')
    ctx.fillStyle = ng
    ctx.fill()

    frames.push(canvas.toDataURL('image/png'))
  }

  let frameIdx = 0
  let timerId = null

  function tick() {
    if (document.hidden || reducedMotion.matches) {
      stop()
      return
    }
    link.href = frames[frameIdx]
    frameIdx = (frameIdx + 1) % frames.length
  }

  function start() {
    if (timerId !== null || document.hidden || reducedMotion.matches) return
    tick()
    timerId = window.setInterval(tick, FAVICON_INTERVAL_MS)
  }

  function stop() {
    if (timerId !== null) {
      window.clearInterval(timerId)
      timerId = null
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop()
    else start()
  })
  reducedMotion.addEventListener('change', (e) => {
    if (e.matches) stop()
    else start()
  })

  start()
}

function getLastSentAt() {
  try {
    const raw = sessionStorage.getItem(COOLDOWN_KEY)
    const parsed = raw ? Number(raw) : 0
    return Math.max(lastSentMemory, Number.isFinite(parsed) ? parsed : 0)
  } catch {
    return lastSentMemory
  }
}

function recordSentAt(ts) {
  lastSentMemory = ts
  try {
    sessionStorage.setItem(COOLDOWN_KEY, String(ts))
  } catch {
    // Storage unavailable; in-memory cooldown remains active.
  }
}

function initContactPanel() {
  const rootEl = document.getElementById('root')
  const panel = document.getElementById('contact-panel')
  const backdrop = document.getElementById('contact-backdrop')
  const closeBtn = document.getElementById('contact-close')
  const formEl = document.getElementById('contact-form')
  const confirmEl = document.getElementById('contact-confirm')
  const doneBtn = document.getElementById('contact-done-btn')
  const anotherBtn = document.getElementById('contact-another-btn')
  const bodyEl = document.getElementById('contact-body')
  if (!panel || !backdrop || !bodyEl || !formEl) return

  let contactReturnFocus = null
  let openFocusTimer = null

  function clearInvalidMarkers() {
    for (const id of ['cf-name', 'cf-email', 'cf-msg']) {
      const el = document.getElementById(id)
      if (el) el.removeAttribute('aria-invalid')
    }
  }

  function toggleContact(open) {
    if (openFocusTimer !== null) {
      window.clearTimeout(openFocusTimer)
      openFocusTimer = null
    }
    if (open) {
      contactReturnFocus = document.activeElement
      if (rootEl) rootEl.inert = true
      panel.inert = false
      panel.classList.add('is-open')
      backdrop.classList.add('is-open')
      const nameInput = document.getElementById('cf-name')
      const targetFocus =
        confirmEl && !confirmEl.hidden ? doneBtn || closeBtn : nameInput || closeBtn
      if (targetFocus) {
        openFocusTimer = window.setTimeout(() => {
          openFocusTimer = null
          if (!panel.inert) targetFocus.focus()
        }, 60)
      }
    } else {
      panel.inert = true
      if (rootEl) rootEl.inert = false
      panel.classList.remove('is-open')
      backdrop.classList.remove('is-open')
      if (contactReturnFocus && typeof contactReturnFocus.focus === 'function') {
        contactReturnFocus.focus()
      }
    }
  }

  function contactFail(msg, invalidEl) {
    const btn = document.getElementById('cf-submit')
    const err = document.getElementById('cf-error')
    if (btn) {
      btn.textContent = 'Send message'
      btn.style.opacity = '1'
      btn.disabled = false
    }
    if (invalidEl) {
      invalidEl.setAttribute('aria-invalid', 'true')
      invalidEl.focus()
    }
    if (err) {
      err.textContent = msg
      err.style.display = 'block'
    }
  }

  function renderConfirmation() {
    const btn = document.getElementById('cf-submit')
    const err = document.getElementById('cf-error')
    clearInvalidMarkers()
    if (err) err.style.display = 'none'
    if (btn) {
      btn.textContent = 'Send message'
      btn.style.opacity = '1'
      btn.disabled = false
    }
    formEl.reset()
    formEl.hidden = true
    if (confirmEl) {
      confirmEl.hidden = false
      if (doneBtn) doneBtn.focus()
    }
  }

  function resetToForm() {
    if (confirmEl) confirmEl.hidden = true
    formEl.hidden = false
    clearInvalidMarkers()
    const err = document.getElementById('cf-error')
    if (err) err.style.display = 'none'
    const nameEl = document.getElementById('cf-name')
    if (nameEl) nameEl.focus()
  }

  function submitContact() {
    const nameEl = document.getElementById('cf-name')
    const emailEl = document.getElementById('cf-email')
    const msgEl = document.getElementById('cf-msg')
    const gotchaEl = document.getElementById('cf-gotcha')
    const btn = document.getElementById('cf-submit')
    const err = document.getElementById('cf-error')
    if (!nameEl || !emailEl || !msgEl || !btn || !err) return

    clearInvalidMarkers()
    err.style.display = 'none'

    // Honeypot check: drop automated submissions without spending Formspree quota.
    const gotcha = gotchaEl ? gotchaEl.value.trim() : ''
    if (gotcha) {
      renderConfirmation()
      return
    }

    const now = Date.now()
    const elapsed = now - getLastSentAt()
    if (elapsed < COOLDOWN_MS) {
      const waitSec = Math.ceil((COOLDOWN_MS - elapsed) / 1000)
      contactFail(`Please wait ${waitSec}s before sending another message.`)
      return
    }

    const n = nameEl.value.trim()
    const e = emailEl.value.trim()
    const m = msgEl.value.trim()

    if (!n) {
      contactFail('Please enter your name.', nameEl)
      return
    }
    if (!e) {
      contactFail('Please enter your email address.', emailEl)
      return
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)) {
      contactFail('That email address does not look right.', emailEl)
      return
    }
    if (!m) {
      contactFail('Please enter a message.', msgEl)
      return
    }
    if (n.length > 100 || e.length > 254 || m.length > 5000) {
      const longEl = n.length > 100 ? nameEl : e.length > 254 ? emailEl : msgEl
      contactFail('One or more fields exceed the maximum length.', longEl)
      return
    }

    btn.textContent = 'Sending\u2026'
    btn.style.opacity = '0.55'
    btn.disabled = true

    fetch('https://formspree.io/f/mykboegz', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: n,
        email: e,
        message: m,
        _gotcha: '',
      }),
    })
      .then((r) => {
        if (!r.ok) throw new Error('Request failed')
        recordSentAt(Date.now())
        renderConfirmation()
      })
      .catch(() => {
        contactFail('That did not send. Email hello@darkvectorcognition.ai instead.')
      })
  }

  for (const id of ['cf-name', 'cf-email', 'cf-msg']) {
    const el = document.getElementById(id)
    if (el) {
      el.addEventListener('input', () => {
        el.removeAttribute('aria-invalid')
      })
    }
  }

  backdrop.addEventListener('click', () => toggleContact(false))
  if (closeBtn) closeBtn.addEventListener('click', () => toggleContact(false))
  if (doneBtn) doneBtn.addEventListener('click', () => toggleContact(false))
  if (anotherBtn) anotherBtn.addEventListener('click', resetToForm)
  formEl.addEventListener('submit', (ev) => {
    ev.preventDefault()
    submitContact()
  })

  document.addEventListener('keydown', (ev) => {
    if (panel.inert) return
    if (ev.key === 'Escape') {
      toggleContact(false)
      return
    }
    if (ev.key === 'Tab') {
      const focusables = Array.from(panel.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
        (el) => el.offsetParent !== null && !el.closest('[hidden]')
      )
      if (focusables.length === 0) {
        ev.preventDefault()
        return
      }
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      const active = document.activeElement
      if (!panel.contains(active)) {
        ev.preventDefault()
        ;(ev.shiftKey ? last : first).focus()
      } else if (ev.shiftKey && active === first) {
        ev.preventDefault()
        last.focus()
      } else if (!ev.shiftKey && active === last) {
        ev.preventDefault()
        first.focus()
      }
    }
  })
  window.addEventListener('open-contact', () => toggleContact(true))
}

export function initSiteShell() {
  if (initialized) return
  initialized = true
  initFavicon()
  initContactPanel()
}
