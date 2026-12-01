import { useState } from "react";
import { EXPLORATIONS_CATALOG, routeToHref, handleSpaClick } from "../catalog.js";
import imgTheTell from "../assets/explorations/the-tell.jpg";
import imgGitHubConstellation from "../assets/explorations/github-constellation.jpg";
import imgSoftwareFactory from "../assets/explorations/software-factory.jpg";
import imgFinalFiveYears from "../assets/explorations/final-five-years.jpg";
import imgAlsLimit from "../assets/explorations/als-limit.jpg";
import imgAncientWisdom from "../assets/explorations/ancient-wisdom.jpg";
import imgBoltzmannBrain from "../assets/explorations/boltzmann-brain.jpg";
import imgIntelligenceCurrency from "../assets/explorations/intelligence-currency.jpg";
import imgMultiAgentCiv from "../assets/explorations/multi-agent-civ.jpg";
import imgPathDependency from "../assets/explorations/path-dependency.jpg";
import imgSoftwareTheory from "../assets/explorations/software-theory.jpg";
import imgTechEntropy from "../assets/explorations/tech-entropy.jpg";
import imgEntropyFilter from "../assets/explorations/entropy-filter.jpg";
import imgEmergentLifeLab from "../assets/explorations/emergent-life-lab.jpg";
import imgCognitiveSymbiosis from "../assets/explorations/cognitive-symbiosis.jpg";
import imgDeclarativeAgents from "../assets/explorations/declarative-agents.jpg";
import imgDerivativeUniverses from "../assets/explorations/derivative-universes.jpg";
import imgJWSTDominoes from "../assets/explorations/jwst-dominoes.jpg";
import imgSimulationEvolution from "../assets/explorations/simulation-evolution.jpg";
import imgTapestryLattice from "../assets/explorations/tapestry-lattice.jpg";

const IMAGES = {
  "the-tell": imgTheTell,
  "github-constellation": imgGitHubConstellation,
  "software-factory": imgSoftwareFactory,
  "final-five-years": imgFinalFiveYears,
  "als-limit": imgAlsLimit,
  "ancient-wisdom": imgAncientWisdom,
  "boltzmann-brain": imgBoltzmannBrain,
  "intelligence-currency": imgIntelligenceCurrency,
  "multi-agent-civ": imgMultiAgentCiv,
  "path-dependency": imgPathDependency,
  "software-theory": imgSoftwareTheory,
  "tech-entropy": imgTechEntropy,
  "entropy-filter": imgEntropyFilter,
  "emergent-life-lab": imgEmergentLifeLab,
  "cognitive-symbiosis": imgCognitiveSymbiosis,
  "declarative-agents": imgDeclarativeAgents,
  "derivative-universes": imgDerivativeUniverses,
  "jwst-dominoes": imgJWSTDominoes,
  "simulation-evolution": imgSimulationEvolution,
  "tapestry-lattice": imgTapestryLattice,
};

export default function Explorations({ onNavigate }) {
  const [topic, setTopic] = useState("all");

  const visible =
    topic === "all"
      ? EXPLORATIONS_CATALOG
      : EXPLORATIONS_CATALOG.filter((e) => e.topic === topic);

  return (
    <div className="bento-wrap">
      <main style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <section className="lg-surface sq-xl section-shell">
          <div className="sec-head" style={{ marginBottom: 0 }}>
            <div>
              <h1 className="hero-h1">Explorations</h1>
              <p className="hero-lead" style={{ maxWidth: "60ch" }}>
                Twenty interactive visual essays and browser simulations on AI agents, platform
                engineering, cosmology, and decision-making.
              </p>
            </div>
            <div className="filter-bar" role="group" aria-label="Filter essays by topic">
              {[
                { id: "all", label: "All (20)" },
                { id: "software", label: "Agents & Software" },
                { id: "cosmos", label: "Cosmology & Entropy" },
                { id: "mind", label: "Memory & Philosophy" },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={topic === t.id}
                  onClick={() => setTopic(t.id)}
                  className="filter-chip pill"
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="lg-surface sq-xl section-shell" aria-label="Interactive visual essays">
          <div className="essays-grid">
            {visible.map((exp) => (
              <article key={exp.id} className="essay-card-article sq-lg">
                <a
                  href={routeToHref(exp.id)}
                  onClick={(e) => handleSpaClick(e, onNavigate, exp.id)}
                  className="essay-card-link sq-lg"
                >
                  <img
                    className="sq-md"
                    src={IMAGES[exp.id]}
                    alt={`${exp.title} visual preview`}
                    width="2400"
                    height="1350"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="essay-meta">
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "baseline",
                        gap: 8,
                      }}
                    >
                      <h2
                        style={{
                          fontFamily: "var(--apple-font-display)",
                          fontSize: 19,
                          fontWeight: 700,
                          letterSpacing: "-0.02em",
                          color: "var(--ink)",
                          margin: 0,
                        }}
                      >
                        {exp.title}
                      </h2>
                      <span className="work-tag">{exp.date}</span>
                    </div>
                    <p>{exp.description}</p>
                    <span className="apple-text-link" style={{ minHeight: 32, fontSize: 14, marginTop: 6 }}>
                      Explore &rarr;
                    </span>
                  </div>
                </a>
              </article>
            ))}
          </div>
        </section>

        <footer className="lg-surface sq-xl footer-bar">
          <div>2025 - 2026 &middot; alsharma.com &middot; 20 interactive essays</div>
          <a
            href={routeToHref("home")}
            onClick={(e) => handleSpaClick(e, onNavigate, "")}
            className="apple-text-link"
          >
            Return home &rarr;
          </a>
        </footer>
      </main>
    </div>
  );
}
