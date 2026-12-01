export const STATIC_PATH_ROUTES = new Set(["resume", "explorations", "travel", "operator"]);
export const HOME_SECTION_HASHES = new Set(["shipped", "career", "studios", "worlds"]);

export function foldSearchText(str) {
  return String(str || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export function isTravelHostname(hostname) {
  const host =
    typeof hostname === "string"
      ? hostname
      : typeof window !== "undefined"
        ? window.location.hostname
        : "";
  return host.split(".")[0] === "travel";
}

export function routeToHref(route, hostname) {
  const onTravelHost = isTravelHostname(hostname);
  if (!route || route === "home") return onTravelHost ? "/#home" : "/";
  if (STATIC_PATH_ROUTES.has(route) && !onTravelHost) return `/${route}`;
  return `/#${route}`;
}

export function handleSpaClick(e, onNavigate, route) {
  if (
    !onNavigate ||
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
  onNavigate(route);
}

export function handleSkipLinkClick(e, targetId) {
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
  const el = document.getElementById(targetId);
  if (!el) return;
  e.preventDefault();
  el.focus({ preventScroll: true });
  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 92);
  window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
}

export const CORE_PAGES = [
  {
    id: "home",
    label: "Home · Executive & Builder Overview",
    shortTitle: "Al Sharma | Post-Sales Executive & Software Builder",
    kind: "Page",
    group: "Pages",
    route: "home",
  },
  {
    id: "resume",
    label: "Résumé · Port.io, Harness, Snyk, HashiCorp & Western Digital",
    searchExtra: "resume cv curriculum vitae",
    shortTitle: "Résumé | Al Sharma",
    kind: "Page",
    group: "Pages",
    route: "resume",
  },
  {
    id: "explorations",
    label: "Explorations · All 20 Interactive Visual Essays",
    shortTitle: "Explorations (20 Interactive Essays) | Al Sharma",
    kind: "Anthology",
    group: "Pages",
    route: "explorations",
  },
  {
    id: "operator",
    label: "The Operator · 3D Pinwheel Galaxy",
    shortTitle: "The Operator | Al Sharma",
    kind: "WebGL",
    group: "Pages",
    route: "operator",
  },
  {
    id: "travel",
    label: "Travel Index · Six Bucket-List Destinations & Plans",
    searchExtra: "bucket list dolomites alps patagonia alta",
    shortTitle: "Travel Bucket List | Al Sharma",
    kind: "Travel",
    group: "Pages",
    route: "travel",
  },
];

export const SHIPPED_CATALOG = [
  {
    id: "mergelock",
    name: "MergeLock",
    label: "MergeLock · Deterministic PR & Remote MCP Verification",
    tag: "GitHub App + Remote MCP",
    kind: "Product",
    group: "Shipped Systems (10)",
    cat: "infra",
    span6: true,
    desc: "Agents write the code; MergeLock checks the proof. Flags deleted tests, tautological assertions, and open SQL RLS policies with zero LLMs and zero raw diffs stored.",
    alt: "MergeLock verification overview",
    href: "https://darkvectorcognition.ai/mergelock/",
  },
  {
    id: "filings",
    name: "filings.tools",
    label: "filings.tools · SEC EDGAR 10-K/10-Q & XBRL API",
    tag: "SEC EDGAR API + MCP",
    kind: "API",
    group: "Shipped Systems (10)",
    cat: "infra",
    span6: true,
    desc: "Structured SEC 10-K, 10-Q, and 8-K sections, XBRL facts, and clean Markdown built for quantitative research and institutional pipelines.",
    alt: "filings.tools SEC filing parser and XBRL API",
    href: "https://filings.tools",
  },
  {
    id: "mapledger",
    name: "MapLedger",
    label: "MapLedger · Austin & Nashville Parcel Intelligence",
    tag: "Civic Data + MCP",
    kind: "Product",
    group: "Shipped Systems (10)",
    cat: "infra",
    desc: "What you can build on any parcel in Austin or Nashville, cited directly from municipal zoning and permit records.",
    alt: "MapLedger municipal parcel map",
    href: "https://mapledger.app",
  },
  {
    id: "moment",
    name: "Moment",
    label: "Moment · Calm Native Daily Focus App",
    tag: "Apple App Store",
    kind: "App Store",
    group: "Shipped Systems (10)",
    cat: "consumer",
    desc: "A calm native surface for the next visible move, keeping daily priorities clear without turning life into another dashboard.",
    alt: "Moment native Apple focus application",
    href: "https://apps.apple.com/us/app/id6779027217",
  },
  {
    id: "quartermaster",
    name: "QuarterMaster",
    label: "QuarterMaster · 6 Situation Rooms & 38 Object Dossiers",
    tag: "Editorial + Vol. I Manual",
    kind: "Editorial",
    group: "Shipped Systems (10)",
    cat: "consumer",
    desc: "The room decides the kit. Six situation rooms, 38 object dossiers, and a typeset digital manual on dress, hospitality, and restraint.",
    alt: "QuarterMaster field manual interface",
    href: "https://quartermaster.style",
  },
  {
    id: "pdfmd",
    name: "pdfmd.dev",
    label: "pdfmd.dev · High-Precision PDF-to-Markdown API",
    tag: "Document API",
    kind: "API",
    group: "Shipped Systems (10)",
    cat: "infra",
    desc: "High-precision PDF-to-Markdown conversion API preserving tables, headings, and reading order for regulated document workflows.",
    alt: "pdfmd.dev PDF conversion interface",
    href: "https://pdfmd.dev",
  },
  {
    id: "fileroom",
    name: "File Room",
    label: "File Room · Browser File Inspection Desk & MCP",
    tag: "Inspection Desk + MCP",
    kind: "Product",
    group: "Shipped Systems (10)",
    cat: "infra",
    desc: "Browser-first file inspection desk paired with local MCP integration and metered API endpoints.",
    alt: "File Room browser file inspection desk",
    href: "https://getfileroom.com",
  },
  {
    id: "grandmornings",
    name: "Grand Mornings",
    label: "Grand Mornings · Tactile Daily Greetings & Archival Prints",
    tag: "Interactive Print & Web",
    kind: "Web & Print",
    group: "Shipped Systems (10)",
    cat: "consumer",
    desc: "Tactile daily greetings sealed inside an interactive wax-stamped cream envelope with archival print editions.",
    alt: "Grand Mornings interactive greeting envelope",
    href: "https://grandmornings.com",
  },
  {
    id: "witness",
    name: "Witness",
    label: "Witness · Tamper-Evident MCP Proxy & Chain Verifier",
    tag: "Open Source · GitHub",
    kind: "Open Source",
    group: "Shipped Systems (10)",
    cat: "oss",
    span6: true,
    desc: "Zero-dependency MCP proxy writing SHA-256-chained tamper-evident logs of every tool call, latency, and outcome with Ed25519 receipts.",
    alt: "Witness tamper-evident MCP proxy verification terminal",
    href: "https://github.com/dark-vector-cognition/witness",
  },
  {
    id: "helm",
    name: "HELM & Instrument UI",
    label: "HELM & Instrument UI · Local-First Workstation Mission Control",
    tag: "Open Source · macOS + React",
    kind: "Open Source",
    group: "Shipped Systems (10)",
    cat: "oss",
    span6: true,
    desc: "Local-first developer workstation mission control and precision React interface components published for agent-native tools.",
    alt: "HELM workstation mission control telemetry interface",
    href: "https://github.com/dark-vector-cognition/helm",
  },
];

export const STUDIOS_CATALOG = [
  {
    id: "dvc-youtube",
    label: "DVC Studios · YouTube Channel (13,000+ Subscribers)",
    kind: "YouTube",
    group: "DVC Studios Cinema",
    href: "https://www.youtube.com/@darkvectorcognition",
  },
  {
    id: "film-before-ruins",
    label: "Vaults of Sand: Before the Ruins · Documentary Film",
    kind: "Film",
    group: "DVC Studios Cinema",
    href: "https://www.youtube.com/watch?v=JzHGGhV1aV8",
  },
  {
    id: "film-vatican",
    label: "The Vatican's Impossible Dome · Engineering Film",
    kind: "Film",
    group: "DVC Studios Cinema",
    href: "https://www.youtube.com/watch?v=JD3Oso5pc4w",
  },
  {
    id: "film-chinese-ai",
    label: "How Chinese AI Labs Got More From Less · Technical Explainer",
    kind: "Film",
    group: "DVC Studios Cinema",
    href: "https://www.youtube.com/watch?v=Hgk8zwN5GrE",
  },
];

export const EXPLORATIONS_CATALOG = [
  {
    id: "the-tell",
    title: "The Tell",
    topic: "mind",
    eyebrow: "Memory",
    description:
      "A Saturday morning on memory, cognition, and the archaeological mound. Each conversation builds on the flattened last one. The tell is taller.",
    date: "Apr 2026",
  },
  {
    id: "github-constellation",
    title: "GitHub Constellation",
    topic: "software",
    eyebrow: "Live data",
    description:
      "A living force-directed graph of public repositories, colored by language, connected by shared technologies. Fetched live from the GitHub API.",
    date: "Mar 2026",
  },
  {
    id: "software-factory",
    title: "The Software Factory",
    topic: "software",
    eyebrow: "Platform",
    description:
      "Walk through a software delivery pipeline rendered as a physical factory. Inspect crates of compromised dependencies, CI/CD risks, and code assembly.",
    date: "Mar 2026",
  },
  {
    id: "als-limit",
    title: "Al\u2019s Limit",
    topic: "software",
    eyebrow: "Complexity",
    description:
      "A Kardashev scale for software complexity. Software grows through discrete cognitive regimes. AI enables the transitions rather than erasing them.",
    date: "Mar 2026",
  },
  {
    id: "entropy-filter",
    title: "The Entropy Filter",
    topic: "cosmos",
    eyebrow: "Fermi",
    description:
      "A thermodynamic answer to Fermi. The corridor between smart enough to try and coordinated enough to succeed narrows as complexity increases.",
    date: "Mar 2026",
  },
  {
    id: "emergent-life-lab",
    title: "Emergent Life Lab",
    topic: "cosmos",
    eyebrow: "Cellular",
    description:
      "Eight cellular automata rulesets, six visual modes, real-time audio synthesis, and a mutation engine running natively in the browser.",
    date: "Mar 2026",
  },
  {
    id: "intelligence-currency",
    title: "Intelligence as Currency",
    topic: "software",
    eyebrow: "Intelligence",
    description:
      "The compounding spiral. Seven theses on why intelligence compounds, credentialism collapses, and compute becomes the reserve asset.",
    date: "Mar 2026",
  },
  {
    id: "tapestry-lattice",
    title: "The Tapestry of the Lattice",
    topic: "mind",
    eyebrow: "Mythology",
    description:
      "A syncretic narrative weaving crystal geometry, semiconductor physics, and creation myth into one interactive lattice.",
    date: "Feb 2026",
  },
  {
    id: "software-theory",
    title: "The Software Theory of Civilization",
    topic: "software",
    eyebrow: "Civilization",
    description:
      "Civilization does not merely use software; civilization is software, from oral tradition and legal code to probabilistic intelligence.",
    date: "Feb 2026",
  },
  {
    id: "boltzmann-brain",
    title: "The Boltzmann Brain Problem",
    topic: "cosmos",
    eyebrow: "Cosmology",
    description:
      "A visual essay on thermodynamics, consciousness, and the structural parallel between cosmological fluctuations and next-token prediction.",
    date: "Feb 2026",
  },
  {
    id: "multi-agent-civ",
    title: "Multi-Agent Civilization",
    topic: "software",
    eyebrow: "Agents",
    description:
      "Put autonomous AI agents in a shared environment and watch them reinvent property rights, markets, law, and governance from first principles.",
    date: "Feb 2026",
  },
  {
    id: "path-dependency",
    title: "Path Dependency of Innovation",
    topic: "software",
    eyebrow: "Strategy",
    description:
      "Why Tesla and Waymo built opposite self-driving architectures and why both were locally rational: your ecosystem chooses your solution.",
    date: "2025",
  },
  {
    id: "tech-entropy",
    title: "Technology as Entropy",
    topic: "cosmos",
    eyebrow: "Entropy",
    description:
      "Technology as a thermodynamic gradient: once complex enough to become self-improving, its acceleration becomes structurally hard to halt.",
    date: "2025",
  },
  {
    id: "jwst-dominoes",
    title: "The Cosmic Domino Collapse",
    topic: "cosmos",
    eyebrow: "Cosmology",
    description:
      "JWST observed early galaxies that challenge standard timelines, putting twenty linked results of modern cosmology under fresh scrutiny.",
    date: "2025",
  },
  {
    id: "simulation-evolution",
    title: "Simulation as Evolution",
    topic: "cosmos",
    eyebrow: "Substrate",
    description:
      "Carbon life bootstrapping silicon intelligence, consciousness as compression, and substrate transitions explored interactively.",
    date: "2025",
  },
  {
    id: "derivative-universes",
    title: "Derivative Universes",
    topic: "cosmos",
    eyebrow: "Hive mind",
    description:
      "Selection across child universes, distributed neural collectives, and how replication with variation drives emergence.",
    date: "2025 - 2026",
  },
  {
    id: "final-five-years",
    title: "Humanity\u2019s Final Five Years",
    topic: "mind",
    eyebrow: "Meaning",
    description:
      "The difference between preserved information and lived meaning: a quiet meditation on memory, agency, and presence.",
    date: "Jul 2025",
  },
  {
    id: "cognitive-symbiosis",
    title: "Cognitive Symbiosis",
    topic: "mind",
    eyebrow: "Collaboration",
    description:
      "The spark plug and the V8 engine: how human intuition and machine precision pair into a single creative loop.",
    date: "Jun 2025",
  },
  {
    id: "declarative-agents",
    title: "Declarative Agents",
    topic: "software",
    eyebrow: "Direction",
    description:
      "The shift from imperative line-by-line control to declarative intent, constraints, and verification gates.",
    date: "Dec 2025",
  },
  {
    id: "ancient-wisdom",
    title: "Ancient Wisdom",
    topic: "mind",
    eyebrow: "Decision map",
    description:
      "An interactive concept map connecting six philosophical traditions through their shared decision-making principles.",
    date: "2025",
  },
];

export const ALL_JUMP_ITEMS = [
  ...CORE_PAGES,
  ...SHIPPED_CATALOG.map((s) => ({
    id: `shipped-${s.id}`,
    label: s.label,
    kind: s.kind,
    group: s.group,
    href: s.href,
  })),
  ...STUDIOS_CATALOG,
  ...EXPLORATIONS_CATALOG.map((e) => ({
    id: `essay-${e.id}`,
    label: `${e.title} · ${e.eyebrow}`,
    searchExtra: e.description,
    kind: "Essay",
    group: "Interactive Visual Essays (20)",
    route: e.id,
  })),
];

const TITLE_MAP = new Map([
  ...CORE_PAGES.map((p) => [p.route, p.shortTitle]),
  ...EXPLORATIONS_CATALOG.map((e) => [e.id, `${e.title} | Al Sharma`]),
]);

export function getDocumentTitle(route) {
  return TITLE_MAP.get(route || "home") || "Al Sharma | Post-Sales Executive & Software Builder";
}

export const VALID_APP_ROUTES = new Set([
  ...STATIC_PATH_ROUTES,
  ...EXPLORATIONS_CATALOG.map((e) => e.id),
]);

export function resolveRouteFromLocation({ pathname = "/", hash = "", hostname = "" } = {}) {
  const cleanHash = String(hash || "").replace(/^#/, "");
  if (cleanHash === "home" || HOME_SECTION_HASHES.has(cleanHash)) return "home";
  if (cleanHash && VALID_APP_ROUTES.has(cleanHash)) return cleanHash;
  const cleanPath = String(pathname || "").replace(/^\/+|\/+$/g, "");
  if (VALID_APP_ROUTES.has(cleanPath)) return cleanPath;
  if (isTravelHostname(hostname)) return "travel";
  return "home";
}

export function filterJumpItems(query) {
  const q = foldSearchText(query).trim();
  if (!q) return ALL_JUMP_ITEMS;
  return ALL_JUMP_ITEMS.filter(
    (it) =>
      foldSearchText(it.label).includes(q) ||
      foldSearchText(it.kind).includes(q) ||
      foldSearchText(it.group).includes(q) ||
      foldSearchText(it.route).includes(q) ||
      foldSearchText(it.searchExtra).includes(q)
  );
}
