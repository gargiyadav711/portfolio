import { useState } from "react";
import { useInViewOnce } from "../hooks/useReveal";
import "./ContactSection.css";

const EMAIL = "gargiyadav711@gmail.com";

export default function ContactSection() {
  const [sectionRef, isVisible] = useInViewOnce({ threshold: 0.14 });
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(EMAIL).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      className={`contact-section ${isVisible ? "is-visible" : ""}`}
      id="contact"
    >
      <div className="contact-glow" aria-hidden="true" />
      <div className="contact-orb" aria-hidden="true" />

      <div className="contact-container">
        <span className="section-kicker">06 / CONTACT</span>
        <h2 className="contact-heading">
          HAVE AN IDEA?
          <span>LET&apos;S BUILD SOMETHING GREAT.</span>
        </h2>
        <p className="contact-lead">
          I&apos;m always open to exciting projects, collaborations, learning
          opportunities, and connecting with people who love building things.
        </p>

        <div className="contact-cards">
          <div className="contact-card contact-card-email">
            <span className="contact-label">EMAIL</span>
            <a href={`mailto:${EMAIL}`} className="contact-value">
              {EMAIL}
            </a>
            <div className="contact-card-actions">
              <a href={`mailto:${EMAIL}`} className="contact-pill-link">
                Send Email <span aria-hidden="true">↗</span>
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="contact-copy-btn"
              >
                {copied ? "Copied!" : "Copy Address"}
              </button>
            </div>
          </div>

          <a
            href="https://github.com/gargiyadav711"
            target="_blank"
            rel="noreferrer"
            className="contact-card"
          >
            <span className="contact-label">GITHUB</span>
            <span className="contact-value">@gargiyadav711</span>
            <span className="contact-cta">
              Explore Repositories <span aria-hidden="true">↗</span>
            </span>
          </a>

          <a
            href="https://www.linkedin.com/in/gargiyadav711"
            target="_blank"
            rel="noreferrer"
            className="contact-card"
          >
            <span className="contact-label">LINKEDIN</span>
            <span className="contact-value">Gargi Yadav</span>
            <span className="contact-cta">
              Connect Professionally <span aria-hidden="true">↗</span>
            </span>
          </a>
        </div>

        <footer className="contact-footer">
          <div className="contact-footer-left">
            <span className="contact-logo">Gargi.</span>
            <span>Portfolio 2026 · Built with React &amp; Purposeful Motion</span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="contact-top-btn"
          >
            Back to Top <span aria-hidden="true">↑</span>
          </button>
        </footer>
      </div>
    </section>
  );
}
