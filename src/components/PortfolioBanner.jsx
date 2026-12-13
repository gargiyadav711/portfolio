import { useRef } from "react";
import { useScrollProgress } from "../hooks/useReveal";
import VantaFogBackground from "./VantaFogBackground";
import "./PortfolioBanner.css";

export default function PortfolioBanner() {
  const bannerRef = useRef(null);
  const progress = useScrollProgress(bannerRef);

  // Horizontal kinetic sweep mirroring reference video frames 00:04-00:05
  const sweepPrimary = ((0.5 - progress) * 42).toFixed(2);
  const sweepGhost = ((progress - 0.5) * 34).toFixed(2);

  return (
    <section
      ref={bannerRef}
      className="kinetic-banner"
      aria-label="Creative Frontend Portfolio Kinetic Divider"
    >
      <VantaFogBackground />
      <div className="kinetic-streaks" aria-hidden="true" />
      <div className="kinetic-glow" aria-hidden="true" />

      <div
        className="kinetic-track kinetic-track-ghost"
        style={{ transform: `translate3d(${sweepGhost}%, 0, 0)` }}
        aria-hidden="true"
      >
        <span>CREATIVE FRONTEND</span>
        <span>•</span>
        <span>AI &amp; FULL-STACK</span>
        <span>•</span>
        <span>INTERACTIVE SYSTEMS</span>
        <span>•</span>
        <span>CREATIVE FRONTEND</span>
      </div>

      <div
        className="kinetic-track kinetic-track-main"
        style={{ transform: `translate3d(${sweepPrimary}%, 0, 0)` }}
      >
        <span>PORTFOLIO</span>
        <span className="kinetic-dot" aria-hidden="true" />
        <span className="kinetic-outline">PORTFOLIO</span>
        <span className="kinetic-dot" aria-hidden="true" />
        <span>PORTFOLIO</span>
      </div>
    </section>
  );
}
