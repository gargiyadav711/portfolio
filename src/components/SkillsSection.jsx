import { useInViewOnce } from "../hooks/useReveal";
import VantaFogBackground from "./VantaFogBackground";
import "./SkillsSection.css";

const MARQUEE_ROW_ONE = [
  { code: "⚛", name: "React.js" },
  { code: "JS", name: "JavaScript" },
  { code: "TS", name: "TypeScript" },
  { code: "H5", name: "HTML5" },
  { code: "C3", name: "CSS3" },
  { code: "TW", name: "Tailwind CSS" },
  { code: "UI", name: "Motion & UI" },
  { code: "RS", name: "Responsive Systems" },
];

const MARQUEE_ROW_TWO = [
  { code: "JV", name: "Java" },
  { code: "C", name: "C Language" },
  { code: "DS", name: "DSA & OOP" },
  { code: "ND", name: "Node.js" },
  { code: "EX", name: "Express.js" },
  { code: "DB", name: "MongoDB" },
  { code: "API", name: "REST APIs" },
  { code: "GT", name: "Git & GitHub" },
  { code: "▲", name: "Vercel & Render" },
];

const SKILL_GROUPS = [
  {
    index: "01",
    category: "Frontend Development",
    subtitle: "Interactive UI, responsive layouts & motion",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Responsive Design",
    ],
  },
  {
    index: "02",
    category: "Programming",
    subtitle: "Core CS foundations & algorithmic logic",
    items: ["Java", "C", "Data Structures & Algorithms", "OOP"],
  },
  {
    index: "03",
    category: "Backend & Database",
    subtitle: "APIs, schemas & full-stack data flow",
    items: ["Node.js", "Express.js", "MongoDB", "REST APIs"],
  },
  {
    index: "04",
    category: "Tools & Platforms",
    subtitle: "Version control & cloud deployments",
    items: ["Git", "GitHub", "VS Code", "Vercel", "Render"],
  },
];

export default function SkillsSection() {
  const [sectionRef, isVisible] = useInViewOnce({ threshold: 0.14 });

  return (
    <section
      ref={sectionRef}
      className={`skills-section ${isVisible ? "is-visible" : ""}`}
      id="skills"
    >
      <VantaFogBackground />
      <div className="skills-glow" aria-hidden="true" />
      <div className="skills-container">
        <header className="skills-header">
          <span className="section-kicker">02 / CAPABILITIES</span>
          <h2 className="skills-heading">
            SKILLS &amp; <span>TECH STACK</span>
          </h2>
          <p className="skills-lead">
            Frontend craft, computer science fundamentals, and full-stack tools.
          </p>
        </header>

        {/* Animated Dual-Track Tech Stack Marquee */}
        <div className="skills-marquee" aria-label="Animated technology stack">
          <div className="skills-marquee-row">
            <div className="skills-marquee-track skills-marquee-left">
              {[...MARQUEE_ROW_ONE, ...MARQUEE_ROW_ONE].map((item, idx) => (
                <div
                  key={`r1-${item.name}-${idx}`}
                  className="skills-marquee-chip"
                >
                  <span className="skills-chip-badge" aria-hidden="true">
                    {item.code}
                  </span>
                  <span>{item.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="skills-marquee-row">
            <div className="skills-marquee-track skills-marquee-right">
              {[...MARQUEE_ROW_TWO, ...MARQUEE_ROW_TWO].map((item, idx) => (
                <div
                  key={`r2-${item.name}-${idx}`}
                  className="skills-marquee-chip"
                >
                  <span className="skills-chip-badge" aria-hidden="true">
                    {item.code}
                  </span>
                  <span>{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group, idx) => (
            <article
              key={group.category}
              className="skill-card"
              style={{ "--stagger": `${idx * 0.08}s` }}
            >
              <div className="skill-card-sheen" aria-hidden="true" />
              <div className="skill-card-top">
                <span className="skill-index">{group.index}</span>
                <span className="skill-dot" aria-hidden="true" />
              </div>
              <h3 className="skill-title">{group.category}</h3>
              <p className="skill-subtitle">{group.subtitle}</p>
              <ul className="skill-list">
                {group.items.map((tech, pillIdx) => (
                  <li
                    key={tech}
                    className="skill-pill"
                    style={{
                      "--pill-delay": `${idx * 0.08 + pillIdx * 0.055}s`,
                    }}
                  >
                    <span className="skill-pill-dot" aria-hidden="true" />
                    {tech}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
