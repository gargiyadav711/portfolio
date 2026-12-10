import { useInViewOnce } from "../hooks/useReveal";
import "./ExploringSection.css";

const EXPLORING_TOPICS = [
  {
    num: "01",
    title: "Building interactive and responsive web applications.",
    detail:
      "Designing fluid React interfaces with clean component architecture and cross-device responsiveness.",
  },
  {
    num: "02",
    title: "Strengthening my Data Structures and Algorithms skills.",
    detail:
      "Sharpening algorithmic efficiency, problem decomposition, and core computer science fluency in Java and C.",
  },
  {
    num: "03",
    title: "Exploring Artificial Intelligence and Machine Learning.",
    detail:
      "Understanding intelligent recommendation systems, automation pipelines, and practical AI integration in web products.",
  },
  {
    num: "04",
    title: "Understanding full-stack development.",
    detail:
      "Connecting React frontends with Node.js, Express.js, MongoDB, and clean RESTful backend APIs.",
  },
  {
    num: "05",
    title: "Experimenting with creative UI designs and web animations.",
    detail:
      "Crafting expressive typography, canvas/WebGL interactions, and purposeful motion choreography.",
  },
];

export default function ExploringSection() {
  const [sectionRef, isVisible] = useInViewOnce({ threshold: 0.14 });

  return (
    <section
      ref={sectionRef}
      className={`exploring-section ${isVisible ? "is-visible" : ""}`}
      id="exploring"
    >
      <div className="exploring-container">
        <div className="exploring-left">
          <span className="section-kicker">05 / CURRENTLY EXPLORING</span>
          <h2 className="exploring-heading">
            WHAT I&apos;M <span>EXPLORING</span>
          </h2>
          <p className="exploring-lead">
            I&apos;m constantly exploring new ways to combine technology,
            creativity, and problem-solving.
          </p>
          <p className="exploring-sub">
            Currently, I&apos;m focused on pushing the boundary between clean
            engineering and memorable interactive craft.
          </p>
        </div>

        <div className="exploring-list">
          {EXPLORING_TOPICS.map((topic, idx) => (
            <div
              key={topic.num}
              className="exploring-item"
              style={{ "--item-delay": `${idx * 0.08}s` }}
            >
              <span className="exploring-num">{topic.num}</span>
              <div className="exploring-text">
                <h3>{topic.title}</h3>
                <p>{topic.detail}</p>
              </div>
              <span className="exploring-arrow" aria-hidden="true">
                ↗
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
