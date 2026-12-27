// Page views only. Use the site's published route, never the browser's raw URL or referrer.
// The random identifier lasts for this document only, with no cookie or persistent storage.
(() => {
  if (!['https://alsharma.com', 'https://www.alsharma.com'].includes(location.origin) || window.__ga4PageView) return;
  if (window !== window.top || new URLSearchParams(location.search).getAll('dvc_internal').includes('1')) return;
  let lastPath;
  const started = Math.floor(Date.now() / 1000);
  const random = () => Math.floor(Math.random() * 2147483647);
  const client = random() + '.' + started;
  let sequence = 0;
  window.__ga4PageView = (path, title) => {
    if (!path || path === lastPath || navigator.globalPrivacyControl ||
        ['1', 'yes'].includes(navigator.doNotTrack) || window.doNotTrack === '1') return;
    try {
      if (new URLSearchParams(location.search).getAll('dvc_internal').includes('1') ||
          /(?:^|;\s*)dvc_internal=1(?:;|$)/.test(document.cookie) ||
          localStorage.getItem('dvc_internal') === '1') return;
      lastPath = path;
      const params = new URLSearchParams({
        v: '2', tid: 'G-2JG1LV0DZE', en: 'page_view', cid: client, sid: String(started), sct: '1', seg: sequence ? '1' : '0',
        _p: String(random()), _s: String(++sequence), dl: location.origin + path, dt: title,
      });
      if (sequence === 1) params.set('_ss', '1');
      void fetch('https://region1.google-analytics.com/g/collect?' + params, {
        method: 'POST', mode: 'no-cors', credentials: 'omit', referrerPolicy: 'no-referrer',
        keepalive: true,
      }).catch(() => {});
    } catch { /* A blocked measurement must never interrupt navigation. */ }
  };
  const path = document.currentScript?.dataset.page;
  if (path) window.__ga4PageView(path, document.title);
})();
