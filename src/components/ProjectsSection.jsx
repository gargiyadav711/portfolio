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
    title: "Socia",
    tagline: "Skill-based college society recruitment & mentor discovery",
    image: sociaImage,
    summary:
      "A skill-based society recruitment platform that helps mentors discover student potential through projects, assessments, performance insights, and AI-powered recommendations.",
    stack: ["React", "JavaScript", "Node.js", "MongoDB", "ML"],
    overview:
      "Traditional campus society recruitment relies heavily on short interviews and static forms, making it difficult for mentors to objectively evaluate practical skills and project depth across hundreds of applicants.",
    solution:
      "Socia centralizes student portfolios, structured skill assessments, and performance analytics with AI-assisted candidate matching so mentors can evaluate applicants fairly and efficiently.",
    role: "Frontend & Full-Stack Contributor — designed interactive applicant dashboards, assessment workflows, reusable React components, and REST API integrations backed by MongoDB.",
    features: [
      "Skill-based candidate profiles showcasing verified projects and technical domains",
      "Structured online assessments with automated scoring and performance breakdowns",
      "AI-powered mentor recommendation feed ranking top fits per society track",
      "Responsive review dashboard for shortlisting and interview scheduling",
    ],
    github: "https://github.com/anushkamishra0619-collab/Bdtech",
    demo: "https://bdtech-eta.vercel.app",
  },
  {
    id: "smartrecruit",
    num: "02",
    badge: "Assessment Platform",
    title: "SmartRecruit",
    tagline: "Streamlined candidate evaluation & monitored online testing",
    image: smartRecruitImage,
    summary:
      "An intelligent recruitment and assessment platform designed to streamline candidate evaluation through online assessments and monitoring features.",
    stack: ["React", "JavaScript", "Tailwind CSS", "Backend APIs"],
    overview:
      "Hiring teams and screening coordinators face friction juggling disconnected test tools, manual proctoring checks, and fragmented candidate scorecards.",
    solution:
      "SmartRecruit brings test delivery, live session monitoring signals, and structured evaluation metrics into one clean, low-latency web experience.",
    role: "Frontend Developer — built the responsive test-taking interface, candidate pipeline views, timer/state guards, and backend API data bindings.",
    features: [
      "Distraction-free online assessment workspace with live timer and section navigation",
      "Integrated session monitoring indicators and integrity event logging",
      "Recruiter scorecard view with filterable candidate status and results",
      "Modular Tailwind CSS UI optimized for fast load times across devices",
    ],
    github: "https://github.com/gargiyadav711/SmartRecruit",
    demo: "https://smart-recruit-chi.vercel.app/",
  },
  {
    id: "perfect-alibi",
    num: "03",
    badge: "Interactive Game",
    title: "The Perfect Alibi",
    tagline: "Noir mystery-solving experience built on logical deduction",
    image: deductionImage,
     summary:
      "An interactive mystery-solving game where players explore clues, analyze evidence, and solve cases through logical reasoning.",
    stack: ["React", "JavaScript", "Context API", "CSS"],
    overview:
      "Wanted to craft an engaging browser-native narrative game that rewards critical thinking and feels tactile rather than a plain quiz.",
    solution:
      "Designed an atmospheric detective desk interface powered by React Context API to track discovered clues, suspect alibis, contradictions, and case progression.",
    role: "Creator & Frontend Developer — architected the game state engine, interactive evidence board UI, branching clue logic, and custom CSS transitions.",
    features: [
      "Interactive clue inspection and evidence cross-referencing board",
      "Persistent case state and deduction tracking via React Context API",
      "Branching suspect interrogation timelines with contradiction checks",
      "Atmospheric dark noir styling with responsive micro-interactions",
    ],
    github: "https://github.com/gargiyadav711/Logic-Game",
    demo: "https://logic-game-pied.vercel.app/",
  },
  {
    id: "aftermath",
    num: "04",
    badge: "AI Security Platform",
    title: "AFTERMATH",
    tagline: "AI-powered security testing & agent behavior verification",
    image: aftermathImage,
    summary:
      "An AI security testing platform designed to verify whether AI agents follow security policies and authorization rules after changes to code, prompts, tools, or system configurations.",
    stack: [
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Python",
      "FastAPI",
      "SQLite",
      "LLM APIs",
      "ArmorIQ SDK",
      "MCP"
    ],
    overview:
      "AI agents can behave unpredictably when their prompts, tools, code, or policies change. Traditional testing often fails to identify authorization violations, unauthorized data modifications, and security regressions in agent workflows.",
    solution:
      "AFTERMATH provides an AI security testing environment that executes attack scenarios, verifies agent authorization decisions, tracks security evidence, and detects behavioral regressions through repeatable testing.",
    role:
      "AI Security Platform Developer — contributed to the platform's interactive frontend, security testing workflows, scenario visualization, and integration of AI-powered agent verification capabilities.",
    features: [
      "Scenario & Attack Runner for testing AI agent security boundaries",
      "Evidence Timeline for tracking agent decisions and security events",
      "Regression Testing Lab for validating security after code, prompt, or tool changes",
      "Consequence Graph for visualizing the impact of agent actions and security violations"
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

  // Orb & vertical title subtle scroll glide mirroring reference video 00:01-00:02 & 00:09-00:10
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
              Selected builds exploring product architecture, interactive UI,
              and AI-driven workflows. Select any card to inspect the full case
              study.
            </p>
          </div>
          <span className="pm-hint">CLICK A CARD TO INSPECT</span>
        </div>

        <div className="pm-stage">
          <div className="pm-cards-strip" role="tablist" aria-label="Featured Projects">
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
        <article
          key={activeProject.id}
          className="pm-detail-panel"
          role="tabpanel"
          aria-label={`${activeProject.title} details`}
        >
          <div className="pm-detail-head">
            <div>
              <div className="pm-detail-meta">
                <span className="pm-detail-num">{activeProject.num}</span>
                <span className="pm-detail-badge">{activeProject.badge}</span>
              </div>
              <h3 className="pm-detail-title">{activeProject.title}</h3>
              <p className="pm-detail-summary">{activeProject.summary}</p>
            </div>

            <div className="pm-detail-links">
              <a
                href={activeProject.github}
                target="_blank"
                rel="noreferrer"
                className="pm-link-btn pm-link-github"
              >
                GitHub Repository <span aria-hidden="true">↗</span>
              </a>
              {activeProject.demo ? (
                <a
                  href={activeProject.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="pm-link-btn pm-link-demo"
                >
                  Live Demo <span aria-hidden="true">↗</span>
                </a>
              ) : (
                <span className="pm-demo-note">Live Demo: Preview on Request</span>
              )}
            </div>
          </div>

          <div className="pm-detail-grid">
            <div className="pm-detail-block">
              <h4>Problem &amp; Overview</h4>
              <p>{activeProject.overview}</p>
            </div>

            <div className="pm-detail-block">
              <h4>Solution</h4>
              <p>{activeProject.solution}</p>
            </div>

            <div className="pm-detail-block">
              <h4>Role &amp; Contributions</h4>
              <p>{activeProject.role}</p>
            </div>

            <div className="pm-detail-block">
              <h4>Key Features</h4>
              <ul className="pm-features-list">
                {activeProject.features.map((feat) => (
                  <li key={feat}>{feat}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pm-detail-tech">
            <span>Technologies Used</span>
            <div className="pm-tech-row">
              {activeProject.stack.map((tech) => (
                <span key={tech} className="pm-tech-chip">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
