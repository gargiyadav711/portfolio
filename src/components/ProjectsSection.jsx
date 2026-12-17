import { useRef, useState } from "react";
import { useInViewOnce, useScrollProgress } from "../hooks/useReveal";
import sociaImage from "../Socia.jpeg";
import smartRecruitImage from "../SmartRecruit.jpeg";
import deductionImage from "../Deduction.jpeg";
import aftermathImage from "../AfterMath.jpeg";
import VantaFogBackground from "./VantaFogBackground";
import "./ProjectsSection.css";

const PROJECTS = [
  {
    id: "Socia",
    num: "01",
    badge: "Featured Project",
    roleTag: "Frontend & Full-Stack",
    title: "Socia",
    tagline: "Skill-based college society recruitment & AI mentor discovery",
    image: sociaImage,
    previewHost: "bdtech-eta.vercel.app",
    stack: ["React", "JavaScript", "Node.js", "MongoDB", "ML"],
    flow: ["Skill Profiles", "Live Assessments", "AI Mentor Match"],
    highlights: [
      { tag: "PORTFOLIO", title: "Verified Builds", note: "Projects over static resumes" },
      { tag: "ASSESS", title: "Auto-Scored Tests", note: "Domain skill breakdowns" },
      { tag: "AI RANK", title: "Smart Matching", note: "Top fits per society track" },
      { tag: "REVIEW", title: "Mentor Dashboard", note: "Fast shortlist & interviews" },
    ],
    github: "https://github.com/anushkamishra0619-collab/Bdtech",
    demo: "https://bdtech-eta.vercel.app",
  },
  {
    id: "smartrecruit",
    num: "02",
    badge: "Assessment Platform",
    roleTag: "Frontend Developer",
    title: "SmartRecruit",
    tagline: "Monitored online candidate assessments & instant scorecards",
    image: smartRecruitImage,
    previewHost: "smart-recruit-chi.vercel.app",
    stack: ["React", "JavaScript", "Tailwind CSS", "Backend APIs"],
    flow: ["Timed Workspace", "Live Integrity Signals", "Recruiter Scorecard"],
    highlights: [
      { tag: "EXAM UI", title: "Focus Test Mode", note: "Live timer & section nav" },
      { tag: "PROCTOR", title: "Session Signals", note: "Real-time integrity logs" },
      { tag: "PIPELINE", title: "Scorecard View", note: "Filterable candidate status" },
      { tag: "SPEED", title: "Low-Latency UI", note: "Modular responsive layout" },
    ],
    github: "https://github.com/gargiyadav711/SmartRecruit",
    demo: "https://smart-recruit-chi.vercel.app/",
  },
  {
    id: "perfect-alibi",
    num: "03",
    badge: "Interactive Game",
    roleTag: "Creator & Frontend",
    title: "The Perfect Alibi",
    tagline: "Noir detective mystery solved through clues & logic",
    image: deductionImage,
    previewHost: "logic-game-pied.vercel.app",
    stack: ["React", "JavaScript", "Context API", "CSS"],
    flow: ["Inspect Clues", "Cross-Check Alibis", "Crack the Case"],
    highlights: [
      { tag: "BOARD", title: "Evidence Desk", note: "Interactive clue inspection" },
      { tag: "STATE", title: "Context Engine", note: "Persistent deduction graph" },
      { tag: "LOGIC", title: "Alibi Checks", note: "Branching contradiction paths" },
      { tag: "NOIR UI", title: "Tactile Feel", note: "Atmospheric dark transitions" },
    ],
    github: "https://github.com/gargiyadav711/Logic-Game",
    demo: "https://logic-game-pied.vercel.app/",
  },
  {
    id: "aftermath",
    num: "04",
    badge: "AI Security Platform",
    roleTag: "AI Security Frontend",
    title: "AFTERMATH",
    tagline: "Automated red-team & policy regression testing for AI agents",
    image: aftermathImage,
    previewHost: "aftermath-dashboard-cosmic.onrender.com",
    stack: [
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Python",
      "FastAPI",
      "SQLite",
      "LLM APIs",
      "ArmorIQ SDK",
      "MCP",
    ],
    flow: ["Run Attack Scenarios", "Verify Auth Policy", "Trace Consequence Graph"],
    highlights: [
      { tag: "RUNNER", title: "Attack Scenarios", note: "Probe agent policy limits" },
      { tag: "TIMELINE", title: "Evidence Trail", note: "Audit every tool & decision" },
      { tag: "REGRESS", title: "Regression Lab", note: "Catch prompt/code drift" },
      { tag: "GRAPH", title: "Impact Map", note: "Visual consequence paths" },
    ],
    github: "https://github.com/Anjalijha1/AFTERMATH",
    demo: "https://aftermath-dashboard-cosmic.onrender.com",
  },
];

function ProjectThumb({ project }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <div className="pm-thumb-fallback" aria-hidden="true">
        <span>{project.num}</span>
        <small>{project.title}</small>
      </div>
    );
  }

  return (
    <img
      src={project.image}
      alt={`${project.title} preview`}
      className="pm-thumb-img"
      loading="lazy"
      onError={() => setImgFailed(true)}
    />
  );
}

export default function ProjectsSection() {
  const sectionRef = useRef(null);
  const [stageRef, isVisible] = useInViewOnce({ threshold: 0.12 });
  const [activeId, setActiveId] = useState(PROJECTS[0].id);
  const progress = useScrollProgress(sectionRef);

  const activeProject =
    PROJECTS.find((p) => p.id === activeId) || PROJECTS[0];

  // Orb & vertical title subtle scroll glide
  const orbParallax = ((0.5 - progress) * 46).toFixed(1);

  return (
    <section
      ref={sectionRef}
      className={`projects-map-section ${isVisible ? "is-visible" : ""}`}
      id="projects"
    >
      <VantaFogBackground />
      <div className="pm-container" ref={stageRef}>
        <div className="pm-top-bar">
          <div>
            <span className="section-kicker">03 / FEATURED PROJECTS</span>
            <p className="pm-intro-copy">
              Visual previews, core flow, and key highlights at a glance.
            </p>
          </div>
          <span className="pm-hint">SELECT A PROJECT TO PREVIEW</span>
        </div>

        <div className="pm-stage">
          <div
            className="pm-cards-strip"
            role="tablist"
            aria-label="Featured Projects"
          >
            {PROJECTS.map((project, idx) => {
              const isSelected = project.id === activeProject.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`pm-card ${isSelected ? "is-selected" : ""}`}
                  style={{ "--card-delay": `${idx * 0.09}s` }}
                  onClick={() => setActiveId(project.id)}
                >
                  <div className="pm-thumb-wrap">
                    <ProjectThumb project={project} />
                    <div className="pm-thumb-overlay" />
                    <span className="pm-card-badge">{project.badge}</span>
                  </div>

                  <div className="pm-card-index" aria-hidden="true">
                    {project.num}
                  </div>

                  <div className="pm-card-body">
                    <h3 className="pm-card-title">{project.title}</h3>
                    <p className="pm-card-tagline">{project.tagline}</p>
                    <div className="pm-card-tags">
                      {project.stack.slice(0, 3).map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <aside className="pm-map-anchor" aria-hidden="true">
            <div
              className="pm-red-circle"
              style={{ transform: `translate3d(0, ${orbParallax}px, 0)` }}
            />
            <div className="pm-title-lockup">
              <span className="pm-vertical-word">PORTFOLIO</span>
              <span className="pm-horizontal-word"> MAP</span>
            </div>
          </aside>
        </div>

        {/* Visual-First Project Showcase */}
        <article
          key={activeProject.id}
          className="pm-detail-panel"
          role="tabpanel"
          aria-label={`${activeProject.title} visual showcase`}
        >
          <div className="pm-showcase-grid">
            {/* Left: Visual Browser Frame + 3-Step Flow */}
            <div className="pm-visual-col">
              <div className="pm-browser-frame">
                <div className="pm-browser-top">
                  <div className="pm-browser-dots" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <span className="pm-browser-url">
                    {activeProject.previewHost}
                  </span>
                  {activeProject.demo && (
                    <a
                      href={activeProject.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="pm-browser-open"
                      aria-label={`Open ${activeProject.title} live demo`}
                    >
                      ↗
                    </a>
                  )}
                </div>

                <div className="pm-browser-screen">
                  <ProjectThumb project={activeProject} />
                  <div className="pm-browser-vignette" />
                  {activeProject.demo && (
                    <a
                      href={activeProject.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="pm-screen-cta"
                    >
                      Launch Live Preview <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </div>

              {/* At-a-glance 3-step visual flow */}
              <div className="pm-flow-strip" aria-label="Product flow">
                {activeProject.flow.map((step, i) => (
                  <div
                    key={step}
                    className="pm-flow-step"
                    style={{ "--flow-delay": `${i * 0.08}s` }}
                  >
                    <span className="pm-flow-num">0{i + 1}</span>
                    <span className="pm-flow-label">{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Crisp Title + Visual Highlights + Animated Stack */}
            <div className="pm-info-col">
              <div className="pm-detail-head">
                <div className="pm-detail-meta">
                  <span className="pm-detail-num">{activeProject.num}</span>
                  <span className="pm-detail-badge">{activeProject.badge}</span>
                  <span className="pm-detail-role">{activeProject.roleTag}</span>
                </div>

                <h3 className="pm-detail-title">{activeProject.title}</h3>
                <p className="pm-detail-summary">{activeProject.tagline}</p>
              </div>

              <div className="pm-highlights-grid">
                {activeProject.highlights.map((item, idx) => (
                  <div
                    key={item.title}
                    className="pm-highlight-card"
                    style={{ "--hl-delay": `${idx * 0.06}s` }}
                  >
                    <span className="pm-highlight-tag">{item.tag}</span>
                    <h4 className="pm-highlight-title">{item.title}</h4>
                    <p className="pm-highlight-note">{item.note}</p>
                  </div>
                ))}
              </div>

              <div className="pm-detail-tech">
                <span>Tech Stack</span>
                <div className="pm-tech-row">
                  {activeProject.stack.map((tech, idx) => (
                    <span
                      key={tech}
                      className="pm-tech-chip"
                      style={{ "--chip-delay": `${idx * 0.045}s` }}
                    >
                      <span className="pm-tech-pulse" aria-hidden="true" />
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pm-detail-links">
                {activeProject.demo && (
                  <a
                    href={activeProject.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="pm-link-btn pm-link-github"
                  >
                    Live Demo <span aria-hidden="true">↗</span>
                  </a>
                )}
                <a
                  href={activeProject.github}
                  target="_blank"
                  rel="noreferrer"
                  className="pm-link-btn pm-link-demo"
                >
                  GitHub Code <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
