import { useState, useEffect, useRef } from "react";
import { useTheme } from "../theme.js";
import {
  SHIPPED_CATALOG,
  HOME_SECTION_HASHES,
  isTravelHostname,
  routeToHref,
  handleSpaClick,
  handleSkipLinkClick,
} from "../catalog.js";
import imgMergeLock from "../assets/shipped/dvc-mergelock.webp";
import imgFilings from "../assets/shipped/filings.webp";
import imgPdfmd from "../assets/shipped/pdfmd.webp";
import imgMapLedger from "../assets/shipped/mapledger.webp";
import imgMoment from "../assets/shipped/moment-sample.webp";
import imgQuarterMaster from "../assets/shipped/quartermaster-desktop.webp";
import imgFileRoom from "../assets/shipped/fileroom.webp";
import imgGrandMornings from "../assets/shipped/grandmornings.webp";
import imgWitness from "../assets/shipped/witness.webp";
import imgHelm from "../assets/shipped/helm.webp";
import imgFilmBeforeRuins from "../assets/shipped/film-before-ruins.webp";
import imgFilmVatican from "../assets/shipped/film-vatican.webp";
import imgFilmChineseAi from "../assets/shipped/film-chinese-ai.webp";
import imgTheTell from "../assets/explorations/the-tell.jpg";
import imgSoftwareFactory from "../assets/explorations/software-factory.jpg";
import imgEmergentLifeLab from "../assets/explorations/emergent-life-lab.jpg";
import imgOperatorCard from "../assets/operator/m101-pinwheel-card.webp";
import imgValDiFunes from "../pages/travel/images/val-di-funes.jpg";

const SHIPPED_IMAGES = {
  mergelock: imgMergeLock,
  filings: imgFilings,
  mapledger: imgMapLedger,
  moment: imgMoment,
  quartermaster: imgQuarterMaster,
  pdfmd: imgPdfmd,
  fileroom: imgFileRoom,
  grandmornings: imgGrandMornings,
  witness: imgWitness,
  helm: imgHelm,
};

const STAGE_ITEMS = [
  {
    key: "mergelock",
    tab: "MergeLock",
    title: "MergeLock",
    desc: "Deterministic PR & Remote MCP integrity check with Ed25519 receipts and zero stored diffs.",
    img: imgMergeLock,
    alt: "MergeLock deterministic pull-request and Remote MCP verification interface",
    href: "https://darkvectorcognition.ai/mergelock/",
    ctaLabel: "Open live",
  },
  {
    key: "mapledger",
    tab: "MapLedger",
    title: "MapLedger",
    desc: "Cited zoning, pending cases, and municipal lot files for Austin and Nashville parcels.",
    img: imgMapLedger,
    alt: "MapLedger parcel zoning and municipal records map",
    href: "https://mapledger.app",
    ctaLabel: "Open live",
  },
  {
    key: "quartermaster",
    tab: "QuarterMaster",
    title: "QuarterMaster",
    desc: "Six situation rooms, 38 object dossiers, and Field Manual Vol. I on taste and hospitality.",
    img: imgQuarterMaster,
    alt: "QuarterMaster room-first menswear and hospitality manual",
    href: "https://quartermaster.style",
    ctaLabel: "Open live",
  },
  {
    key: "factory",
    tab: "Software Factory",
    title: "The Software Factory",
    desc: "One of 20 interactive essays: walk inside a playable CI/CD pipeline inspecting supply-chain risk.",
    img: imgSoftwareFactory,
    alt: "The Software Factory playable software delivery essay",
    route: "software-factory",
    ctaLabel: "Launch essay",
  },
];

const CAREER = [
  {
    co: "Port.io",
    role: "Head of Technical Success Managers, AMER · Built Americas practice from scratch, 3-pillar delivery standard, MCP CS workflows",
    yr: "2025 - Now",
    live: true,
  },
  {
    co: "Harness",
    role: "Sr. Technical Program Manager & Manager, Technical CS · $45M+ ARR across 7 flagship enterprise relationships",
    yr: "2023 - 2025",
  },
  {
    co: "Snyk",
    role: "Sr. Manager, Technical Success & CSG · Scaled enterprise technical CS on a $100M+ ARR book at 135%+ NRR",
    yr: "2021 - 2023",
  },
  {
    co: "HashiCorp",
    role: "Enterprise User Success Manager · Pre-IPO cloud operating model, Terraform, Vault & service mesh",
    yr: "2021",
  },
  {
    co: "Western Digital",
    role: "Staff Enterprise TAM · Cross-functional engineering leadership & global quality compliance ($16B Fortune 200)",
    yr: "2013 - 2021",
  },
  {
    co: "Element Energy",
    role: "Business Development Consultant · Solar & hybrid wind-solar market entry across India and SE Asia",
    yr: "2010 - 2012",
  },
];

const THESES = [
  {
    t: "Agents dissolve absorbed complexity",
    b: "Any software whose moat is aggregating context so humans do not have to is exposed the moment agents aggregate natively. Post-sales must anchor on outcomes an agent cannot reach alone.",
  },
  {
    t: "Telemetry and verification are the durable layer",
    b: "Agents generate volume; they do not replace ground truth. Observability, deterministic verification, and audit evidence become more valuable as workflows turn autonomous.",
  },
  {
    t: "Security must remain a third party",
    b: "Code-generation vendors cannot credibly grade their own homework. Independent verification makes AI customer engineering an executive discipline rather than a ticket queue.",
  },
];

const STUDIOS_AND_ESSAYS = [
  {
    title: "Vaults of Sand: Before the Ruins",
    desc: "DVC Studios film · Documentary world exploring monumental antiquity before time reclaimed it.",
    img: imgFilmBeforeRuins,
    w: 1280,
    h: 720,
    alt: "Vaults of Sand: Before the Ruins film poster",
    href: "https://www.youtube.com/watch?v=JzHGGhV1aV8",
  },
  {
    title: "The Vatican's Impossible Dome",
    desc: "DVC Studios film · The structural engineering and human obsession behind St. Peter's Basilica.",
    img: imgFilmVatican,
    w: 1280,
    h: 720,
    alt: "The Vatican's Impossible Dome film poster",
    href: "https://www.youtube.com/watch?v=JD3Oso5pc4w",
  },
  {
    title: "How Chinese AI Labs Got More From Less",
    desc: "DVC Studios explainer · Technical breakdown of compute constraints and architectural leverage.",
    img: imgFilmChineseAi,
    w: 1280,
    h: 720,
    alt: "How Chinese AI Labs Got More From Less film poster",
    href: "https://www.youtube.com/watch?v=Hgk8zwN5GrE",
  },
  {
    title: "The Tell",
    desc: "Interactive essay · Memory, cognition, and the archaeological mound built layer over layer.",
    img: imgTheTell,
    w: 2400,
    h: 1350,
    alt: "The Tell interactive visual essay artwork",
    route: "the-tell",
  },
  {
    title: "The Software Factory",
    desc: "Playable platformer · Walk inside a live CI/CD pipeline inspecting supply-chain risk and assembly.",
    img: imgSoftwareFactory,
    w: 2400,
    h: 1350,
    alt: "The Software Factory playable essay artwork",
    route: "software-factory",
  },
  {
    title: "Emergent Life Lab (+17 more)",
    desc: "Interactive simulation · Eight cellular automata rulesets with real-time audio synthesis and mutation.",
    img: imgEmergentLifeLab,
    w: 2400,
    h: 1350,
    alt: "Emergent Life Lab cellular automata artwork",
    route: "emergent-life-lab",
  },
];

function sectionHref(id) {
  return isTravelHostname() ? `/#${id}` : `#${id}`;
}

function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const top = el.getBoundingClientRect().top + window.scrollY - 92;
  window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  el.focus({ preventScroll: true });
}

function handleSectionClick(e, id) {
  if (
    e.defaultPrevented ||
    e.button !== 0 ||
    e.metaKey ||
    e.ctrlKey ||
    e.shiftKey ||
    e.altKey
  ) {
    return;
  }
  e.preventDefault();
  scrollToId(id);
}

export default function Home({ onNavigate }) {
  const { theme, toggleTheme } = useTheme();
  const [activeStage, setActiveStage] = useState("mergelock");
  const [filter, setFilter] = useState("all");
  const stageTabRefs = useRef([]);

  useEffect(() => {
    const syncSectionHash = () => {
      const hashId = window.location.hash.replace("#", "");
      if (HOME_SECTION_HASHES.has(hashId)) {
        window.requestAnimationFrame(() => scrollToId(hashId));
      }
    };
    syncSectionHash();
    window.addEventListener("hashchange", syncSectionHash);
    return () => window.removeEventListener("hashchange", syncSectionHash);
  }, []);

  const openContact = () => window.dispatchEvent(new CustomEvent("open-contact"));
  const openCmdK = () => window.dispatchEvent(new CustomEvent("open-cmdk"));

  const visibleWork =
    filter === "all" ? SHIPPED_CATALOG : SHIPPED_CATALOG.filter((w) => w.cat === filter);

  const onStageTabKeyDown = (e, idx) => {
    let nextIdx = -1;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % STAGE_ITEMS.length;
    else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + STAGE_ITEMS.length) % STAGE_ITEMS.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = STAGE_ITEMS.length - 1;
    if (nextIdx >= 0) {
      e.preventDefault();
      setActiveStage(STAGE_ITEMS[nextIdx].key);
      stageTabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <div>
      <a
        href="#main-content"
        onClick={(e) => handleSkipLinkClick(e, "main-content")}
        className="skip-link"
      >
        Skip to main content
      </a>
      <div className="lg-optics" aria-hidden="true" />

      {/* FLOATING SQUIRCLE COMMAND DOCK HEADER */}
      <header className="cmd-dock no-print">
        <nav aria-label="Primary" className="cmd-dock-bar sq-xl">
          <a
            href={routeToHref("home")}
            onClick={(e) => handleSpaClick(e, onNavigate, "")}
            className="dock-id"
          >
            <span className="dock-name">Al Sharma</span>
            <span className="dock-green-pill pill">Port.io AMER + DVC</span>
          </a>

          <div className="dock-seg pill" role="group" aria-label="Jump to section">
            <a
              href={sectionHref("shipped")}
              onClick={(e) => handleSectionClick(e, "shipped")}
              className="dock-nav-btn pill"
            >
              Shipped (10)
            </a>
            <a
              href={sectionHref("career")}
              onClick={(e) => handleSectionClick(e, "career")}
              className="dock-nav-btn pill"
            >
              Post-Sales &amp; CV
            </a>
            <a
              href={sectionHref("studios")}
              onClick={(e) => handleSectionClick(e, "studios")}
              className="dock-nav-btn pill"
            >
              Cinema &amp; Essays (20)
            </a>
            <a
              href={sectionHref("worlds")}
              onClick={(e) => handleSectionClick(e, "worlds")}
              className="dock-nav-btn pill"
            >
              Operator &amp; Travel
            </a>
          </div>

          <div className="dock-actions">
            <button
              type="button"
              onClick={openCmdK}
              className="dock-util-btn pill"
              title="Open quick jump index (Cmd+K)"
            >
              <span className="dock-cmdk-desktop">
                Index <span aria-hidden="true">&#8984;K</span>
              </span>
              <span className="dock-cmdk-mobile">Menu</span>
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              className="dock-util-btn pill"
              title={
                theme === "dark"
                  ? "Switch to Alabaster Pearl Light theme"
                  : "Switch to Smoked Obsidian Dark theme"
              }
            >
              <span className="theme-label-desktop">
                {theme === "dark" ? "Pearl Light" : "Obsidian Dark"}
              </span>
              <span className="theme-label-mobile">
                {theme === "dark" ? "Light" : "Dark"}
              </span>
            </button>
            <button
              type="button"
              onClick={openContact}
              className="apple-btn-primary pill dock-cta-compact"
            >
              Contact
            </button>
          </div>
        </nav>
      </header>

      <main id="main-content" tabIndex={-1} className="bento-wrap" style={{ outline: "none" }}>
        {/* FIRST VIEWPORT: EXECUTIVE IDENTITY + LIVE ARTIFACT STAGE */}
        <section className="hero-bento" aria-label="Executive summary and interactive work preview">
          <div className="lg-surface sq-xl hero-main">
            <div>
              <h1 className="hero-h1">Al Sharma</h1>
              <div className="hero-subline">
                <span className="dock-green-pill pill">Head of Technical Success, AMER @ Port.io</span>
                <span>Founder, Dark Vector Cognition &middot; Austin, TX</span>
              </div>
              <p className="hero-lead">
                Post-sales executive for developer platforms. Fifteen years scaling customer success,
                technical account management, and delivery across HashiCorp, Snyk, Harness, and Port.
                I also build and ship the AI-native software, financial data APIs, and films I want to
                exist in the world.
              </p>
              <div className="hero-actions">
                <button type="button" onClick={openContact} className="apple-btn-primary pill">
                  <span>Get in touch</span>
                  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M3 8h10M9 4l4 4-4 4" />
                  </svg>
                </button>
                <a
                  href={sectionHref("shipped")}
                  onClick={(e) => handleSectionClick(e, "shipped")}
                  className="apple-btn-secondary pill"
                >
                  Explore 10 shipped systems
                </a>
                <a
                  href={routeToHref("resume")}
                  onClick={(e) => handleSpaClick(e, onNavigate, "resume")}
                  className="apple-btn-secondary pill"
                >
                  Read executive CV
                </a>
              </div>
            </div>

            <div className="stat-strip" aria-label="Track record">
              <div className="stat-cell">
                <strong>$125M+</strong>
                <span>Cumulative ARR book across dev platforms &amp; AppSec</span>
              </div>
              <div className="stat-cell">
                <strong>135%+</strong>
                <span>Net revenue retention on Snyk enterprise book</span>
              </div>
              <div className="stat-cell">
                <strong>34+</strong>
                <span>Technical CSMs, engineers &amp; team members hired and developed</span>
              </div>
              <div className="stat-cell">
                <strong>10+ Live</strong>
                <span>Commercial apps, metered APIs, OSS tools &amp; 20 essays</span>
              </div>
            </div>
          </div>

          <aside className="lg-surface sq-xl stage-deck" aria-label="Featured live work stage">
            <div className="stage-tabs sq-md" role="tablist" aria-label="Select featured surface">
              {STAGE_ITEMS.map((item, idx) => {
                const selected = activeStage === item.key;
                return (
                  <button
                    key={item.key}
                    id={`stage-tab-${item.key}`}
                    ref={(el) => {
                      stageTabRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    tabIndex={selected ? 0 : -1}
                    aria-selected={selected}
                    aria-controls={`stage-panel-${item.key}`}
                    onClick={() => setActiveStage(item.key)}
                    onKeyDown={(e) => onStageTabKeyDown(e, idx)}
                    className="stage-tab sq-sm"
                  >
                    {item.tab}
                  </button>
                );
              })}
            </div>

            {STAGE_ITEMS.map((stageItem) => {
              const isSelected = activeStage === stageItem.key;
              return (
                <div
                  key={stageItem.key}
                  role="tabpanel"
                  id={`stage-panel-${stageItem.key}`}
                  aria-labelledby={`stage-tab-${stageItem.key}`}
                  hidden={!isSelected}
                  className="stage-panel"
                >
                  {isSelected && (
                    <>
                      {stageItem.route ? (
                        <a
                          href={routeToHref(stageItem.route)}
                          onClick={(e) => handleSpaClick(e, onNavigate, stageItem.route)}
                          className="stage-screen sq-lg stage-screen-link"
                          aria-label={`${stageItem.ctaLabel}: ${stageItem.title}`}
                        >
                          <img
                            src={stageItem.img}
                            alt={stageItem.alt}
                            width="1440"
                            height="900"
                            decoding="async"
                          />
                        </a>
                      ) : (
                        <a
                          href={stageItem.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="stage-screen sq-lg stage-screen-link"
                          aria-label={`${stageItem.ctaLabel}: ${stageItem.title}`}
                        >
                          <img
                            src={stageItem.img}
                            alt={stageItem.alt}
                            width="1440"
                            height="900"
                            decoding="async"
                          />
                        </a>
                      )}

                      <div className="stage-caption sq-md">
                        <div>
                          <strong>{stageItem.title}</strong>
                          <p>{stageItem.desc}</p>
                        </div>
                        {stageItem.route ? (
                          <a
                            href={routeToHref(stageItem.route)}
                            onClick={(e) => handleSpaClick(e, onNavigate, stageItem.route)}
                            className="apple-text-link"
                            style={{ whiteSpace: "nowrap" }}
                          >
                            <span>{stageItem.ctaLabel}</span>
                            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                              <path d="M3 8h10M9 4l4 4-4 4" />
                            </svg>
                          </a>
                        ) : (
                          <a
                            href={stageItem.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="apple-text-link"
                            style={{ whiteSpace: "nowrap" }}
                          >
                            <span>{stageItem.ctaLabel}</span>
                            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                              <path d="M5 11L11 5M6 5h5v5" />
                            </svg>
                          </a>
                        )}
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </aside>
        </section>

        {/* COMPLETE SHIPPED ECOSYSTEM */}
        <section
          id="shipped"
          tabIndex={-1}
          style={{ outline: "none" }}
          className="lg-surface sq-xl section-shell"
          aria-labelledby="shipped-h2"
        >
          <div className="sec-head">
            <div>
              <h2 id="shipped-h2" className="sec-h2">
                The executive who ships the software
              </h2>
              <p className="sec-sub">
                Live commercial software, metered APIs, native Apple apps, and open-source agent
                infrastructure built under Dark Vector Cognition.
              </p>
            </div>
            <div className="filter-bar" role="group" aria-label="Filter shipped work">
              {[
                { id: "all", label: "All (10)" },
                { id: "infra", label: "APIs & Verification" },
                { id: "consumer", label: "Apps & Editorial" },
                { id: "oss", label: "Open Source" },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={filter === f.id}
                  onClick={() => setFilter(f.id)}
                  className="filter-chip pill"
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="shipped-grid">
            {visibleWork.map((w) => {
              const thumbSrc = SHIPPED_IMAGES[w.id];
              return (
                <a
                  key={w.id}
                  href={w.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`work-tile sq-lg${w.span6 ? " span-6" : ""}`}
                >
                  {thumbSrc && (
                    <div className="work-thumb sq-md">
                      <img
                        src={thumbSrc}
                        alt={w.alt}
                        width="1280"
                        height="720"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  )}
                  <div className="work-body">
                    <div className="work-title-row">
                      <h3>{w.name}</h3>
                      <span className="work-tag">{w.tag}</span>
                    </div>
                    <p>{w.desc}</p>
                  </div>
                </a>
              );
            })}
          </div>
        </section>

        {/* POST-SALES SCALE + OPERATING THESIS */}
        <section
          id="career"
          tabIndex={-1}
          style={{ outline: "none" }}
          className="exec-split"
          aria-label="Executive career and operating thesis"
        >
          <div className="lg-surface sq-xl section-shell">
            <div className="sec-head">
              <div>
                <h2 className="sec-h2">Fifteen years of enterprise scale</h2>
                <p className="sec-sub">
                  Three post-sales organizations built or rebuilt, 34+ hires across technical CS and
                  engineering, and $125M+ cumulative ARR.
                </p>
              </div>
            </div>
            <div className="ledger-list">
              {CAREER.map((c) => (
                <div key={c.co} className="ledger-row">
                  <span className="ledger-co">
                    {c.co}
                    {c.live && (
                      <span
                        className="live-dot"
                        role="img"
                        title="Current role"
                        aria-label="Current role"
                      />
                    )}
                  </span>
                  <span className="ledger-role">{c.role}</span>
                  <span className="ledger-yr">{c.yr}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 18 }}>
              <a
                href={routeToHref("resume")}
                onClick={(e) => handleSpaClick(e, onNavigate, "resume")}
                className="apple-text-link"
              >
                <span>Read full curriculum vit&aelig;</span>
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </a>
            </div>
          </div>

          <div className="lg-surface sq-xl section-shell">
            <div className="sec-head">
              <div>
                <h2 className="sec-h2">When the customer is an agent</h2>
                <p className="sec-sub">
                  Three operating rules for AI-native developer platforms and customer engineering.
                </p>
              </div>
            </div>
            <div className="thesis-stack">
              {THESES.map((th) => (
                <article key={th.t} className="thesis-item sq-lg">
                  <h3>{th.t}</h3>
                  <p>{th.b}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* DVC STUDIOS CINEMA + 20 INTERACTIVE VISUAL ESSAYS */}
        <section
          id="studios"
          tabIndex={-1}
          style={{ outline: "none" }}
          className="lg-surface sq-xl section-shell"
          aria-labelledby="studios-h2"
        >
          <div className="sec-head">
            <div>
              <h2 id="studios-h2" className="sec-h2">
                Films and twenty interactive essays
              </h2>
              <p className="sec-sub">
                Original cinema from DVC Studios (13,000+ YouTube subscribers) alongside twenty
                playable browser essays on cognition, software complexity, and cosmology.
              </p>
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <a
                href={routeToHref("explorations")}
                onClick={(e) => handleSpaClick(e, onNavigate, "explorations")}
                className="apple-btn-primary pill"
              >
                Browse all 20 essays
              </a>
              <a
                href="https://www.youtube.com/@darkvectorcognition"
                target="_blank"
                rel="noopener noreferrer"
                className="apple-btn-secondary pill"
              >
                DVC Studios on YouTube &#8599;
              </a>
            </div>
          </div>

          <div className="essays-grid">
            {STUDIOS_AND_ESSAYS.map((item) =>
              item.route ? (
                <a
                  key={item.title}
                  href={routeToHref(item.route)}
                  onClick={(e) => handleSpaClick(e, onNavigate, item.route)}
                  className="essay-card-tile sq-lg"
                >
                  <img
                    className="sq-md"
                    src={item.img}
                    alt={item.alt}
                    width={item.w}
                    height={item.h}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="essay-meta">
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </a>
              ) : (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="essay-card-tile sq-lg"
                >
                  <img
                    className="sq-md"
                    src={item.img}
                    alt={item.alt}
                    width={item.w}
                    height={item.h}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="essay-meta">
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </a>
              )
            )}
          </div>
        </section>

        {/* OPERATOR 3D GALAXY + TRAVEL BUCKET LIST */}
        <section
          id="worlds"
          tabIndex={-1}
          style={{ outline: "none" }}
          className="worlds-row"
          aria-label="The Operator galaxy and travel bucket list"
        >
          <a
            href={routeToHref("operator")}
            onClick={(e) => handleSpaClick(e, onNavigate, "operator")}
            className="world-plate sq-xl"
          >
            <img
              src={imgOperatorCard}
              alt="M101 Pinwheel Galaxy inside The Operator"
              width="1200"
              height="675"
              loading="lazy"
              decoding="async"
            />
            <div className="world-scrim" aria-hidden="true" />
            <div className="world-copy">
              <h3>The Operator &middot; 3D Pinwheel Galaxy</h3>
              <p>
                Every system has a center. Pull back far enough and what survives the distance is the
                work. Enter the full-screen WebGL experience.
              </p>
            </div>
          </a>

          <a
            href={routeToHref("travel")}
            onClick={(e) => handleSpaClick(e, onNavigate, "travel")}
            className="world-plate sq-xl"
          >
            <img
              src={imgValDiFunes}
              alt="Santa Maddalena and the Odle Peaks in Val di Funes, Italy"
              width="1200"
              height="800"
              loading="lazy"
              decoding="async"
            />
            <div className="world-scrim" aria-hidden="true" />
            <div className="world-copy">
              <h3>Travel Index &middot; Six Bucket-List Destinations</h3>
              <p>
                Six places I want to go next, why, and the smallest plausible plan to get there
                across South Tyrol, Jungfrau, Torres del Paine, and Alta.
              </p>
            </div>
          </a>
        </section>

        {/* FINAL CTA + FOOTER DOCK */}
        <footer className="lg-surface sq-xl footer-bar">
          <div>&copy; 2026 Al Sharma &middot; Built in Austin, Texas &middot; Replies within 24 hours</div>
          <nav aria-label="Elsewhere" className="footer-links">
            <a
              href={routeToHref("resume")}
              onClick={(e) => handleSpaClick(e, onNavigate, "resume")}
              className="dock-nav-btn pill"
            >
              R&eacute;sum&eacute;
            </a>
            <a
              href={routeToHref("explorations")}
              onClick={(e) => handleSpaClick(e, onNavigate, "explorations")}
              className="dock-nav-btn pill"
            >
              Explorations (20)
            </a>
            <a
              href="https://www.linkedin.com/in/alsharma"
              target="_blank"
              rel="noopener noreferrer"
              className="dock-nav-btn pill"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/kunalnano"
              target="_blank"
              rel="noopener noreferrer"
              className="dock-nav-btn pill"
            >
              GitHub
            </a>
            <a
              href="https://darkvectorcognition.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="dock-nav-btn pill"
            >
              Dark Vector Cognition
            </a>
            <a
              href="https://enablement.alsharma.com"
              target="_blank"
              rel="noopener noreferrer"
              className="dock-nav-btn pill"
            >
              Enablement
            </a>
            <a href="mailto:hello@darkvectorcognition.ai" className="dock-nav-btn pill">
              Email
            </a>
          </nav>
        </footer>
      </main>
    </div>
  );
}
