import { useRef } from "react";
import { useInViewOnce, useScrollProgress } from "../hooks/useReveal";
import "./AboutSection.css";

const HIGHLIGHTS = [
  { label: "Location", value: "AKGEC · Ghaziabad" },
  { label: "Focus", value: "Frontend · AI · Full-Stack" },
  { label: "Core Stack", value: "React · JavaScript · Java" },
];

export default function AboutSection() {
  const sectionRef = useRef(null);
  const [contentRef, isVisible] = useInViewOnce({ threshold: 0.16 });
  const scrollP = useScrollProgress(sectionRef);

  const orbShiftY = ((scrollP - 0.5) * -70).toFixed(1);
  const orbScale = (0.94 + Math.sin(scrollP * Math.PI) * 0.12).toFixed(3);
  const cardShiftY = ((scrollP - 0.5) * 32).toFixed(1);

  return (
    <section
      ref={sectionRef}
      className={`about-section ${isVisible ? "is-visible" : ""}`}
      id="about-story"
    >
      <div className="about-grid-bg" aria-hidden="true" />
      <div
        ref={contentRef}
        className="about-container"
      >
        <div className="about-left">
          <span className="section-kicker about-reveal" style={{ "--d": "0s" }}>
            01 / ABOUT ME
          </span>
          <h2 className="about-heading about-reveal" style={{ "--d": "0.06s" }}>
            GARGI <span>YADAV</span>
          </h2>
          <p className="about-script-sub about-reveal" style={{ "--d": "0.12s" }}>
            Creative Frontend Developer
          </p>

          <div className="about-copy">
            <p className="about-reveal" style={{ "--d": "0.18s" }}>
              I&apos;m a Computer Science Engineering student at Ajay Kumar Garg
              Engineering College with a strong interest in frontend
              development, software engineering, and emerging technologies.
            </p>
            <p className="about-reveal" style={{ "--d": "0.24s" }}>
              I enjoy transforming ideas into functional and visually engaging
              applications. From designing responsive interfaces to developing
              interactive web experiences, I love exploring how technology and
              creativity can work together.
            </p>
            <p className="about-reveal" style={{ "--d": "0.30s" }}>
              With a foundation in Java, JavaScript, Data Structures, and
              Object-Oriented Programming, I&apos;m continuously learning,
              experimenting, and building projects that solve real-world
              problems.
            </p>
            <blockquote
              className="about-quote about-reveal"
              style={{ "--d": "0.36s" }}
            >
              &ldquo;I believe great development is not just about writing code
              &mdash; it&apos;s about creating experiences that make a
              difference.&rdquo;
            </blockquote>
          </div>

          <div className="about-highlights about-reveal" style={{ "--d": "0.42s" }}>
            {HIGHLIGHTS.map((item) => (
              <div key={item.label} className="about-chip">
                <span className="about-chip-label">{item.label}</span>
                <span className="about-chip-value">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="about-right">
          <div
            className="about-crimson-orb"
            style={{
              transform: `translate3d(0, ${orbShiftY}px, 0) scale(${orbScale})`,
            }}
            aria-hidden="true"
          />
          <div
            className="about-monogram-card about-reveal"
            style={{
              "--d": "0.2s",
              transform: `translate3d(0, ${cardShiftY}px, 0)`,
            }}
          >
            <div className="about-card-top">
              <span>CSE &apos;29</span>
              <span className="about-status-dot">
                <i aria-hidden="true" /> OPEN TO BUILD
              </span>
            </div>
            <div className="about-monogram">GY</div>
            <div className="about-card-meta">
              <p className="about-card-role">
                Frontend Developer with an interest in AI &amp; Full-Stack
                Development
              </p>
              <div className="about-card-divider" />
              <div className="about-card-stats">
                <div>
                  <strong>04+</strong>
                  <span>Featured Builds</span>
                </div>
                <div>
                  <strong>DSA</strong>
                  <span>Java &amp; OOP Core</span>
                </div>
                <div>
                  <strong>UI/UX</strong>
                  <span>Motion Systems</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
