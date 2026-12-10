import { useRef } from "react";
import { useInViewOnce, useScrollProgress } from "../hooks/useReveal";
import "./ExperienceSection.css";

const EXPERIENCE_ITEMS = [
  {
    title: "CampusFlow AI",
    role: "AI & Biometrics Lead",
    period: "2025 — PRESENT",
    focus: "AI · Biometrics · Workflow Automation",
    description:
      "Leading the AI detection and biometric verification workflow design, streamlining institutional approvals and automated campus operations.",
  },
  {
    title: "Hackathons & Product Sprints",
    role: "Frontend & Full-Stack Builder",
    period: "2025 — 2026",
    focus: "Rapid Prototyping · UI Engineering",
    description:
      "Collaborated in fast-paced hackathon environments to transform real-world problem statements into functional React and full-stack prototypes.",
  },
  {
    title: "Technical Societies & Communities",
    role: "Active Developer · AKGEC",
    period: "BDCOA & HORIZON",
    focus: "Peer Collaboration · Web Systems",
    description:
      "Contributing to campus engineering communities through frontend builds, design-to-code reviews, and collaborative technical workshops.",
  },
  {
    title: "Technical Competitions & DSA",
    role: "Competitive Problem Solver",
    period: "ONGOING",
    focus: "Java · C · Algorithms · OOP",
    description:
      "Practicing algorithmic thinking, data structures, and object-oriented system design across coding contests and structured problem sets.",
  },
  {
    title: "Certifications & Workshops",
    role: "Continuous Technical Learning",
    period: "2025 — 2026",
    focus: "React · Node.js · MongoDB · AI/ML",
    description:
      "Completed hands-on workshops and certifications covering modern frontend architecture, RESTful backend development, and AI fundamentals.",
  },
];

export default function ExperienceSection() {
  const sectionRef = useRef(null);
  const [contentRef, isVisible] = useInViewOnce({ threshold: 0.14 });
  const progress = useScrollProgress(sectionRef);

  // Signature right-edge red circle glide from reference video 00:00 & 00:08
  const orbY = ((0.5 - progress) * 90).toFixed(1);
  const orbScale = (0.92 + Math.sin(progress * Math.PI) * 0.14).toFixed(3);

  return (
    <section
      ref={sectionRef}
      className={`exp-section ${isVisible ? "is-visible" : ""}`}
      id="experience"
    >
      <div
        className="exp-red-orb"
        style={{
          transform: `translate3d(0, ${orbY}px, 0) scale(${orbScale})`,
        }}
        aria-hidden="true"
      />

      <div ref={contentRef} className="exp-container">
        <header className="exp-header">
          <span className="section-kicker">04 / EXPERIENCE &amp; ACHIEVEMENTS</span>
          <h2 className="exp-heading">
            KNOW ME <span>PROFESSIONALLY</span>
          </h2>
        </header>

        <div className="exp-table">
          {EXPERIENCE_ITEMS.map((item, idx) => (
            <article
              key={item.title}
              className="exp-row"
              style={{ "--row-delay": `${idx * 0.08}s` }}
            >
              <div className="exp-col-main">
                <h3>{item.title}</h3>
                <p className="exp-role">{item.role}</p>
              </div>

              <div className="exp-col-period">
                <span>{item.period}</span>
              </div>

              <div className="exp-col-detail">
                <span className="exp-focus-tag">{item.focus}</span>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
