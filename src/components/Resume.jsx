import { C, F } from "../design.js";

const CAPABILITY_PILLARS = [
  {
    title: "Post-Sales Scale & Revenue Architecture",
    items: [
      "CS function design and enterprise revenue ops",
      "NRR and GRR ownership at $100M+ ARR scale",
      "Adoption frameworks, health scoring, and renewal governance",
      "Cross-functional GTM alignment across Sales, Product, and R&D",
    ],
  },
  {
    title: "Enterprise Delivery & Talent (34+ Hired)",
    items: [
      "Team building and talent architecture (34+ CSMs, engineers & team members hired)",
      "C-suite and VP stakeholder engagement across Fortune 500 portfolios",
      "Multi-pillar implementation standards and partner delivery governance",
      "Structured escalation leadership and churn-prevention playbooks",
    ],
  },
  {
    title: "Platform Engineering & Agentic CS",
    items: [
      "Internal developer portals, CI/CD, Kubernetes, and cloud operating models",
      "Application security, secrets management, and release governance",
      "AI-native CS operations and Model Context Protocol (MCP) workflows",
      "Deterministic PR verification and institutional financial data systems",
    ],
  },
];

const SUMMARY_STATS = [
  { n: "$125M+", l: "Cumulative enterprise ARR book" },
  { n: "135%+", l: "Net revenue retention at Snyk" },
  { n: "34+", l: "CSMs, engineers & team members hired" },
  { n: "3 Orgs", l: "Post-sales teams built or rebuilt" },
];

const EXPERIENCE_COMPANIES = [
  {
    company: "Port.io",
    tenure: "Aug 2025 - Present",
    context: "Series C Internal Developer Platform",
    live: true,
    roles: [
      {
        title: "Head of Technical Success Managers, AMER",
        period: "Aug 2025 - Present",
        bullets: [
          "Designed and stood up the Americas Technical Success Management practice from scratch: defined roles, hiring profiles, operating cadence, and the enterprise engagement model across a Fortune 500 portfolio spanning financial services, telecom, and professional services.",
          "Created a three-pillar implementation methodology adopted as the company-wide post-sales delivery standard, reducing onboarding friction and accelerating time-to-first-value.",
          "Prevented churn on multiple at-risk enterprise accounts through structured risk intervention, secured multi-year renewals, and drove expansion across LATAM and North America portfolios.",
          "Built MCP-based knowledge integrations, AI-assisted escalation triage, and agentic engagement patterns across CS workflows to improve team leverage and proactive customer management.",
          "Led structured field intelligence initiatives surfacing platform gaps directly to CEO and VP R&D, driving roadmap commitments on scalability and release governance.",
        ],
      },
    ],
  },
  {
    company: "Harness",
    tenure: "Oct 2023 - Sep 2025",
    context: "CI/CD and Software Delivery Platform (Series D)",
    roles: [
      {
        title: "Senior Technical Program Manager",
        period: "Jun 2024 - Sep 2025",
        bullets: [
          "Individually managed 7 of Harness\u2019s largest enterprise relationships totaling $45M+ ARR, driving adoption of Kubernetes-based delivery pipelines and advanced deployment strategies.",
          "Oversaw post-sales delivery standards across Professional Services, Solutions Architects, Product, Support, and Partner channels.",
          "Partnered directly with product and engineering to align platform capabilities with enterprise requirements.",
        ],
      },
      {
        title: "Manager, Technical Customer Success",
        period: "Oct 2023 - Jul 2024",
        bullets: [
          "Led growth and adoption initiatives for strategic accounts through cross-functional customer engagement.",
          "Guided enterprise teams through secure CI/CD adoption, application security programs, and risk management.",
        ],
      },
    ],
  },
  {
    company: "Snyk",
    tenure: "Sep 2021 - Nov 2023",
    context: "Application Security Leader (Series F)",
    roles: [
      {
        title: "Sr. Manager, Technical Success - Strategic Accounts",
        period: "Sep 2021 - Nov 2023",
        bullets: [
          "Led implementation and adoption of cloud-native application security for strategic accounts.",
          "Advised enterprise teams on secure software development and vulnerability management, and brought adoption feedback to product teams.",
        ],
      },
      {
        title: "Manager, Customer Solutions Group",
        period: "Feb 2023 - Sep 2023 (Concurrent scope)",
        bullets: [
          "Hired and developed 12+ Technical CSMs managing a $100M+ ARR enterprise portfolio, part of 34+ technical CSMs, engineers, and team members hired and developed across my career.",
          "Repositioned CS as a revenue contributor through cross-functional collaboration. Maintained 135%+ net revenue retention across the enterprise portfolio.",
          "Streamlined onboarding, implementation, and adoption processes to measurably improve time-to-value and long-term retention.",
        ],
      },
    ],
  },
  {
    company: "HashiCorp",
    tenure: "Jan 2021 - Sep 2021",
    context: "Cloud Infrastructure Automation (Pre-IPO)",
    roles: [
      {
        title: "Enterprise User Success Manager",
        period: "Jan 2021 - Sep 2021",
        bullets: [
          "Guided enterprise teams through cloud operating model adoption: infrastructure-as-code, secrets management, and service mesh.",
          "Served as technical bridge between customer platform teams and HashiCorp product engineering.",
        ],
      },
    ],
  },
  {
    company: "Western Digital",
    tenure: "Apr 2013 - Jan 2021",
    context: "Fortune 200 Data Infrastructure ($16B Revenue)",
    roles: [
      {
        title: "Staff Enterprise TAM",
        period: "Apr 2013 - Jan 2021",
        bullets: [
          "Led cross-functional teams of engineers, researchers, and technicians. Built performance frameworks driving sustained productivity and high talent retention.",
          "Led global quality audits achieving full compliance across departments and geographies.",
        ],
      },
    ],
  },
  {
    company: "Element Energy",
    tenure: "Jan 2010 - Jul 2012",
    context: "Renewable Energy",
    roles: [
      {
        title: "Business Development Consultant",
        period: "Jan 2010 - Jul 2012",
        bullets: [
          "Led business development and market entry for solar and other renewable energy projects in India and Southeast Asia.",
          "Supported solar product registration, testing and compliance, and helped develop a 5 kW hybrid wind-solar system.",
        ],
      },
    ],
  },
];

const EDUCATION = [
  { degree: "MS, Materials Engineering", school: "San Jose State University" },
  { degree: "B.Tech, Mechanical Engineering", school: "MIT Pune, India" },
];

const CERTS = [
  "Terraform Associate",
  "Vault Associate",
  "Certified Kubernetes Administrator",
  "Snyk AppSec",
  "Harness CD Architect",
  "Deep Learning / Neural Networks",
];

export default function Resume() {
  return (
    <div className="bento-wrap resume-page">
      <main style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {/* Executive CV Header */}
        <section className="lg-surface sq-xl section-shell">
          <h1 className="hero-h1">Al Sharma</h1>
          <div className="hero-subline">
            <span className="dock-green-pill pill">Curriculum Vit&aelig;</span>
            <span>Post-sales executive for developer platforms &middot; Austin, TX</span>
          </div>
          <div className="print-only resume-print-contacts">
            <span>hello@darkvectorcognition.ai</span>
            <span>&middot;</span>
            <span>linkedin.com/in/alsharma</span>
            <span>&middot;</span>
            <span>alsharma.com</span>
          </div>
          <p className="hero-lead" style={{ maxWidth: "60ch" }}>
            Fifteen-plus years building post-sales organizations that protect and grow enterprise
            revenue: $125M+ cumulative ARR book, 135%+ net revenue retention, and 34+ technical CSMs,
            engineers, and team members hired and developed across developer platforms, AppSec, and
            cloud infrastructure.
          </p>

          <div className="hero-actions no-print">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("open-contact"))}
              className="apple-btn-primary pill"
            >
              Get in touch
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="apple-btn-secondary pill"
            >
              Print / Save PDF
            </button>
            <a
              href="https://www.linkedin.com/in/alsharma"
              target="_blank"
              rel="noopener noreferrer"
              className="apple-btn-secondary pill"
            >
              linkedin.com/in/alsharma &#8599;
            </a>
            <a href="mailto:hello@darkvectorcognition.ai" className="apple-btn-secondary pill">
              hello@darkvectorcognition.ai
            </a>
          </div>

          <div className="stat-strip" style={{ marginTop: 28 }}>
            {SUMMARY_STATS.map((s) => (
              <div key={s.l} className="stat-cell">
                <strong>{s.n}</strong>
                <span>{s.l}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Signature Capabilities (3 Balanced Executive Pillars) */}
        <section className="lg-surface sq-xl section-shell">
          <div className="sec-head">
            <div>
              <h2 className="sec-h2">What I bring to the room</h2>
              <p className="sec-sub">Three pillars across enterprise post-sales leadership, delivery, and AI-native systems.</p>
            </div>
          </div>
          <div className="pillars-grid">
            {CAPABILITY_PILLARS.map((pillar) => (
              <article
                key={pillar.title}
                className="sq-lg pillar-card"
                style={{
                  background: C.tray,
                  padding: "22px 24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                }}
              >
                <h3
                  style={{
                    fontFamily: F.display,
                    fontSize: 19,
                    fontWeight: 700,
                    letterSpacing: "-0.02em",
                    color: C.ink,
                  }}
                >
                  {pillar.title}
                </h3>
                <ul
                  style={{
                    listStyle: "none",
                    margin: 0,
                    padding: 0,
                    display: "flex",
                    flexDirection: "column",
                    gap: 8,
                  }}
                >
                  {pillar.items.map((item) => (
                    <li
                      key={item}
                      style={{
                        fontSize: 14.5,
                        lineHeight: 1.5,
                        color: C.inkSoft,
                        paddingLeft: 14,
                        position: "relative",
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          position: "absolute",
                          left: 0,
                          top: "0.58em",
                          width: 5,
                          height: 5,
                          borderRadius: "50%",
                          background: C.inkMute,
                        }}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Chronological Experience Grouped by Company */}
        <section className="lg-surface sq-xl section-shell">
          <div className="sec-head">
            <div>
              <h2 className="sec-h2">Experience</h2>
              <p className="sec-sub">Enterprise leadership across Port.io, Harness, Snyk, HashiCorp, and Western Digital.</p>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {EXPERIENCE_COMPANIES.map((org) => (
              <article
                key={org.company}
                className="sq-lg resume-org-card"
                style={{
                  background: C.tray,
                  padding: "26px 28px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                    gap: 10,
                    paddingBottom: 14,
                    borderBottom: `1px solid ${C.rule}`,
                    marginBottom: 18,
                  }}
                >
                  <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "6px 12px" }}>
                    <h3
                      style={{
                        fontFamily: F.display,
                        fontSize: 24,
                        fontWeight: 700,
                        letterSpacing: "-0.025em",
                        color: C.ink,
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 8,
                      }}
                    >
                      {org.company}
                      {org.live && (
                        <span
                          className="live-dot"
                          role="img"
                          title="Current role"
                          aria-label="Current role"
                        />
                      )}
                    </h3>
                    <span style={{ fontSize: 14.5, fontWeight: 500, color: C.inkMute }}>
                      {org.context}
                    </span>
                  </div>
                  <span
                    style={{
                      fontFamily: F.mono,
                      fontSize: 12.5,
                      fontVariantNumeric: "tabular-nums",
                      color: org.live ? "var(--green)" : C.inkMute,
                    }}
                  >
                    {org.tenure}
                  </span>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                  {org.roles.map((role) => (
                    <div key={role.title} className="resume-role-block">
                      <div
                        style={{
                          display: "flex",
                          flexWrap: "wrap",
                          justifyContent: "space-between",
                          alignItems: "baseline",
                          gap: 8,
                          marginBottom: 10,
                        }}
                      >
                        <h4
                          style={{
                            fontFamily: F.display,
                            fontSize: 18.5,
                            fontWeight: 700,
                            letterSpacing: "-0.018em",
                            color: C.ink,
                          }}
                        >
                          {role.title}
                        </h4>
                        {org.roles.length > 1 && (
                          <span
                            style={{
                              fontFamily: F.mono,
                              fontSize: 12,
                              fontVariantNumeric: "tabular-nums",
                              color: C.inkMute,
                            }}
                          >
                            {role.period}
                          </span>
                        )}
                      </div>
                      <ul
                        style={{
                          listStyle: "none",
                          display: "flex",
                          flexDirection: "column",
                          gap: 9,
                          margin: 0,
                          padding: 0,
                        }}
                      >
                        {role.bullets.map((b, idx) => (
                          <li
                            key={idx}
                            style={{
                              fontSize: 15,
                              lineHeight: 1.58,
                              color: C.inkSoft,
                              paddingLeft: 16,
                              position: "relative",
                              maxWidth: "58ch",
                            }}
                          >
                            <span
                              aria-hidden="true"
                              style={{
                                position: "absolute",
                                left: 0,
                                top: "0.62em",
                                width: 5,
                                height: 5,
                                borderRadius: "50%",
                                background: org.live ? "var(--green)" : C.inkMute,
                              }}
                            />
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Education & Credentials */}
        <section className="exec-split" aria-label="Education and technical credentials">
          <div className="lg-surface sq-xl section-shell">
            <h2 className="sec-h2" style={{ fontSize: 28, marginBottom: 18 }}>
              Education
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {EDUCATION.map((edu) => (
                <div key={edu.degree} className="sq-md edu-card" style={{ background: C.tray, padding: "16px 20px" }}>
                  <div style={{ fontFamily: F.display, fontSize: 18, fontWeight: 700, color: C.ink }}>
                    {edu.degree}
                  </div>
                  <div style={{ marginTop: 4, fontSize: 15, color: C.inkMute }}>{edu.school}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg-surface sq-xl section-shell">
            <h2 className="sec-h2" style={{ fontSize: 28, marginBottom: 18 }}>
              Certifications &amp; AI systems
            </h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 18 }}>
              {CERTS.map((cert) => (
                <span
                  key={cert}
                  className="pill"
                  style={{
                    background: C.tray,
                    padding: "8px 14px",
                    fontSize: 13.5,
                    fontWeight: 500,
                    color: C.ink,
                  }}
                >
                  {cert}
                </span>
              ))}
            </div>
            <p style={{ fontSize: 15, lineHeight: 1.56, color: C.inkSoft, maxWidth: "56ch" }}>
              Hands-on builder of MCP knowledge integrations, deterministic PR &amp; SQL verification
              (MergeLock), SEC XBRL data infrastructure (filings.tools), and multi-agent post-sales
              workflows.
            </p>
          </div>
        </section>

        <footer className="lg-surface sq-xl footer-bar">
          <div>&copy; 2026 Al Sharma &middot; Built in Austin, Texas</div>
          <a href="mailto:hello@darkvectorcognition.ai" className="apple-text-link">
            hello@darkvectorcognition.ai
          </a>
        </footer>
      </main>
    </div>
  );
}
