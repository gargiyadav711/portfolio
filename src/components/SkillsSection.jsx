import { useInViewOnce } from "../hooks/useReveal";
import VantaFogBackground from "./VantaFogBackground";
import "./SkillsSection.css";

const SKILL_GROUPS = [
  {
    index: "01",
    category: "Frontend Development",
    subtitle: "Interactive, responsive user interfaces & motion systems",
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
    subtitle: "Core computer science foundations & problem solving",
    items: ["Java", "C", "Data Structures & Algorithms", "OOP"],
  },
  {
    index: "03",
    category: "Backend & Database",
    subtitle: "Scalable APIs, data modeling & full-stack integration",
    items: ["Node.js", "Express.js", "MongoDB", "REST APIs"],
  },
  {
    index: "04",
    category: "Tools & Platforms",
    subtitle: "Version control, development workflows & cloud deployment",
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
            SKILLS &amp; <span>TECHNOLOGIES</span>
          </h2>
          <p className="skills-lead">
            A focused toolkit spanning interactive frontend engineering, core
            computer science fundamentals, and full-stack delivery.
          </p>
        </header>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group, idx) => (
            <article
              key={group.category}
              className="skill-card"
              style={{ "--stagger": `${idx * 0.08}s` }}
            >
              <div className="skill-card-top">
                <span className="skill-index">{group.index}</span>
                <span className="skill-dot" aria-hidden="true" />
              </div>
              <h3 className="skill-title">{group.category}</h3>
              <p className="skill-subtitle">{group.subtitle}</p>
              <ul className="skill-list">
                {group.items.map((tech) => (
                  <li key={tech} className="skill-pill">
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
