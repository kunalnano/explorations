import { useState, useEffect, useCallback, lazy, Suspense } from "react";
import Home from "./components/Home";
import Explorations from "./components/Explorations";
import Resume from "./components/Resume";
import PageFrame from "./components/PageFrame";
import CommandPalette from "./components/CommandPalette";
import { ROUTE_META } from "./routeMeta";
import { STATIC_PATH_ROUTES, getDocumentTitle } from "./catalog";

const Operator = lazy(() => import("./components/Operator"));
const AncientWisdomMap = lazy(() => import("./components/AncientWisdomMap"));
const BoltzmannBrain = lazy(() => import("./components/BoltzmannBrain"));
const SoftwareTheory = lazy(() => import("./components/SoftwareTheory"));
const MultiAgentCiv = lazy(() => import("./components/MultiAgentCiv"));
const PathDependency = lazy(() => import("./components/PathDependency"));
const TechEntropy = lazy(() => import("./components/TechEntropy"));
const JWSTDominoes = lazy(() => import("./components/JWSTDominoes"));
const SimulationEvolution = lazy(() => import("./components/SimulationEvolution"));
const DerivativeUniverses = lazy(() => import("./components/DerivativeUniverses"));
const FinalFiveYears = lazy(() => import("./components/FinalFiveYears"));
const CognitiveSymbiosis = lazy(() => import("./components/CognitiveSymbiosis"));
const DeclarativeAgents = lazy(() => import("./components/DeclarativeAgents"));
const TapestryLattice = lazy(() => import("./components/TapestryLattice"));
const IntelligenceAsCurrency = lazy(() => import("./components/IntelligenceAsCurrency"));
const EmergentLifeLab = lazy(() => import("./components/EmergentLifeLab"));
const EntropyFilter = lazy(() => import("./components/EntropyFilter"));
const AlsLimit = lazy(() => import("./components/AlsLimit"));
const SoftwareFactoryPlatformer = lazy(() => import("./components/SoftwareFactoryPlatformer"));
const GitHubConstellation = lazy(() => import("./components/GitHubConstellation"));
const TheTell = lazy(() => import("./components/TheTell"));
const Travel = lazy(() => import("./pages/travel/Travel"));

const HOSTNAME_ROUTES = { travel: "travel" };

const ROUTES = {
  "operator":              { C: Operator, props: (h) => ({ onBegin: h.finishIntro }) },
  "explorations":          { C: Explorations, props: (h) => ({ onNavigate: h.navigate, onBack: h.goHome }) },
  "resume":                { C: Resume, props: (h) => ({ onBack: h.goHome, onNavigate: h.navigate }) },
  "ancient-wisdom":        { C: AncientWisdomMap, props: (h) => ({ onBack: h.goExplorations }) },
  "boltzmann-brain":       { C: BoltzmannBrain, props: (h) => ({ onBack: h.goExplorations }) },
  "software-theory":       { C: SoftwareTheory, props: (h) => ({ onBack: h.goExplorations }) },
  "multi-agent-civ":       { C: MultiAgentCiv, props: (h) => ({ onBack: h.goExplorations }) },
  "path-dependency":       { C: PathDependency, props: (h) => ({ onBack: h.goExplorations }) },
  "tech-entropy":          { C: TechEntropy, props: (h) => ({ onBack: h.goExplorations }) },
  "jwst-dominoes":         { C: JWSTDominoes, props: (h) => ({ onBack: h.goExplorations }) },
  "simulation-evolution":  { C: SimulationEvolution, props: (h) => ({ onBack: h.goExplorations }) },
  "derivative-universes":  { C: DerivativeUniverses, props: (h) => ({ onBack: h.goExplorations }) },
  "final-five-years":      { C: FinalFiveYears, props: (h) => ({ onBack: h.goExplorations }) },
  "cognitive-symbiosis":   { C: CognitiveSymbiosis, props: (h) => ({ onBack: h.goExplorations }) },
  "declarative-agents":    { C: DeclarativeAgents, props: (h) => ({ onBack: h.goExplorations }) },
  "tapestry-lattice":      { C: TapestryLattice, props: (h) => ({ onBack: h.goExplorations }) },
  "intelligence-currency": { C: IntelligenceAsCurrency, props: (h) => ({ onBack: h.goExplorations }) },
  "emergent-life-lab":     { C: EmergentLifeLab, props: (h) => ({ onBack: h.goExplorations }) },
  "als-limit":             { C: AlsLimit, props: (h) => ({ onBack: h.goExplorations }) },
  "entropy-filter":        { C: EntropyFilter, props: (h) => ({ onBack: h.goExplorations }) },
  "software-factory":      { C: SoftwareFactoryPlatformer, props: (h) => ({ onBack: h.goExplorations }) },
  "github-constellation":  { C: GitHubConstellation, props: (h) => ({ onBack: h.goExplorations }) },
  "the-tell":              { C: TheTell, props: (h) => ({ onBack: h.goExplorations }) },
  "travel":                { C: Travel, props: (h) => ({ onBack: h.goHome }) },
};

const PATH_ROUTES = new Set(Object.keys(ROUTES));

function getRoute() {
  const hash = window.location.hash.replace("#", "");
  if (hash && PATH_ROUTES.has(hash)) return hash;
  if (hash === "home") return "home";
  const path = window.location.pathname.replace(/^\/+|\/+$/g, "");
  if (PATH_ROUTES.has(path)) return path;
  const hostPrefix = window.location.hostname.split(".")[0];
  if (HOSTNAME_ROUTES[hostPrefix]) return HOSTNAME_ROUTES[hostPrefix];
  return "home";
}

const FRAMED = new Set(Object.keys(ROUTE_META));

function RouteFallback() {
  return (
    <div
      style={{
        minHeight: "70vh",
        display: "grid",
        placeItems: "center",
        color: "var(--muted)",
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", Helvetica, Arial, sans-serif',
        fontSize: 14,
      }}
    >
      Loading surface
    </div>
  );
}

export default function App() {
  const [route, setRoute] = useState(getRoute);

  useEffect(() => {
    const onNavChange = () => {
      setRoute(getRoute());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onNavChange);
    window.addEventListener("popstate", onNavChange);
    return () => {
      window.removeEventListener("hashchange", onNavChange);
      window.removeEventListener("popstate", onNavChange);
    };
  }, []);

  useEffect(() => {
    document.title = getDocumentTitle(route);
  }, [route]);

  const navigate = useCallback((id) => {
    const hostPrefix = window.location.hostname.split(".")[0];
    const normalized = !id || id === "home" ? "home" : id;
    let targetUrl = "/";
    if (normalized === "home") {
      targetUrl = HOSTNAME_ROUTES[hostPrefix] ? "/#home" : "/";
    } else if (STATIC_PATH_ROUTES.has(normalized) && !HOSTNAME_ROUTES[hostPrefix]) {
      targetUrl = `/${normalized}`;
    } else {
      targetUrl = `/#${normalized}`;
    }

    const currentUrl = `${window.location.pathname}${window.location.hash}`;
    if (currentUrl !== targetUrl) {
      window.history.pushState(null, "", targetUrl);
    }
    setRoute(normalized);
    window.scrollTo(0, 0);
  }, []);

  const goHome = useCallback(() => navigate("home"), [navigate]);
  const finishIntro = useCallback(() => navigate("home"), [navigate]);
  const goExplorations = useCallback(() => navigate("explorations"), [navigate]);

  const helpers = { goHome, finishIntro, goExplorations, navigate };

  if (route === "home" || route === "intro") {
    return (
      <>
        <Home onNavigate={navigate} />
        <CommandPalette onNavigate={navigate} />
      </>
    );
  }

  if (route === "operator") {
    return (
      <>
        <Suspense fallback={<RouteFallback />}>
          <Operator onBegin={finishIntro} />
        </Suspense>
        <CommandPalette onNavigate={navigate} />
      </>
    );
  }

  const entry = ROUTES[route];
  if (!entry) {
    return (
      <>
        <Home onNavigate={navigate} />
        <CommandPalette onNavigate={navigate} />
      </>
    );
  }

  const Component = entry.C;
  const componentProps = entry.props(helpers);
  const meta = ROUTE_META[route] || { surface: "adaptive", backLabel: "Home" };
  const backRoute = meta.backLabel === "Home" ? "home" : "explorations";
  const backFn = meta.backLabel === "Home" ? goHome : goExplorations;

  if (!FRAMED.has(route)) {
    return (
      <>
        <Suspense fallback={<RouteFallback />}>
          <Component {...componentProps} />
        </Suspense>
        <CommandPalette onNavigate={navigate} />
      </>
    );
  }

  return (
    <>
      <PageFrame
        surface={meta.surface}
        onBack={backFn}
        backRoute={backRoute}
        onNavigate={navigate}
        currentRoute={route}
        backLabel={meta.backLabel}
      >
        <Suspense fallback={<RouteFallback />}>
          <Component {...componentProps} />
        </Suspense>
      </PageFrame>
      <CommandPalette onNavigate={navigate} />
    </>
  );
}
