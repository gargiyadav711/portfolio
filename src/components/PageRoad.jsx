import { useEffect, useRef } from "react";
import "./PageRoad.css";

const ROAD_STOPS = [
  {
    id: "about-story",
    num: "01",
    title: "THE STORY",
    subtitle: "Computer Science @ AKGEC · Creative Frontend & Engineering",
    meta: "WHO I AM",
    y: -600,
  },
  {
    id: "skills",
    num: "02",
    title: "CAPABILITIES",
    subtitle: "React · JavaScript · Java · DSA · Node.js · MongoDB",
    meta: "TECH TOOLKIT",
    y: -1180,
  },
  {
    id: "projects",
    num: "03",
    title: "FEATURED BUILDS",
    subtitle: "Socia · SmartRecruit · The Perfect Alibi · AFTERMATH",
    meta: "SELECTED WORK",
    y: -1760,
  },
  {
    id: "experience",
    num: "04",
    title: "EXPERIENCE",
    subtitle: "Hackathons · Campus Tech Societies · Competitive DSA",
    meta: "TRACK RECORD",
    y: -2340,
  },
  {
    id: "exploring",
    num: "05",
    title: "EXPLORING",
    subtitle: "Interactive UI Systems · WebGL · Full-Stack Architecture",
    meta: "NEXT FRONTIER",
    y: -2920,
  },
  {
    id: "contact",
    num: "06",
    title: "LET'S CONNECT",
    subtitle: "Open to collaborations, builds & meaningful engineering roles",
    meta: "DESTINATION",
    y: -3500,
  },
];

const TOTAL_DRIVE_DISTANCE = 3500;

function clamp01(value) {
  return value < 0 ? 0 : value > 1 ? 1 : value;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

export default function PageRoad() {
  const runwayRef = useRef(null);
  const stageRef = useRef(null);
  const skyRef = useRef(null);
  const sunRef = useRef(null);
  const ridgesBackRef = useRef(null);
  const ridgesFrontRef = useRef(null);
  const roadPlaneRef = useRef(null);
  const roadTrackRef = useRef(null);
  const asphaltRef = useRef(null);
  const coverRef = useRef(null);
  const hudRef = useRef(null);
  const hudBarRef = useRef(null);
  const hudStopRef = useRef(null);

  useEffect(() => {
    const runway = runwayRef.current;
    const roadPlane = roadPlaneRef.current;
    const roadTrack = roadTrackRef.current;
    if (!runway || !roadPlane || !roadTrack) return undefined;

    const prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;
    let lastTime = performance.now();
    let targetProgress = prefersReducedMotion ? 0.35 : 0;
    let currentProgress = prefersReducedMotion ? 0.35 : 0;

    const getScrollProgress = () => {
      if (prefersReducedMotion) return 0.35;
      const rect = runway.getBoundingClientRect();
      const scrollable = Math.max(1, runway.offsetHeight - window.innerHeight);
      return clamp01(-rect.top / scrollable);
    };

    const applyFrame = (p) => {
      // 1. Drop flat phase (0 -> 0.20): page tilts from 0deg to 72deg
      const dropT = smoothstep(0.0, 0.2, p);
      // 2. Drive forward phase (0.14 -> 0.88): travel along the tilted highway into sunset
      const driveT = smoothstep(0.14, 0.88, p);
      // 3. Exit blend into About section (0.86 -> 1.0)
      const exitT = smoothstep(0.86, 1.0, p);

      const tiltDeg = dropT * 72;
      const driveY = driveT * TOTAL_DRIVE_DISTANCE;

      roadPlane.style.transform = `rotateX(${tiltDeg.toFixed(2)}deg)`;
      roadPlane.style.opacity = `${(1 - exitT * 0.82).toFixed(3)}`;
      roadTrack.style.transform = `translate3d(0, ${driveY.toFixed(1)}px, 0)`;

      if (asphaltRef.current) {
        asphaltRef.current.style.opacity = smoothstep(0.05, 0.35, dropT).toFixed(3);
      }

      if (coverRef.current) {
        const coverFade = 1 - smoothstep(0.24, 0.42, p);
        coverRef.current.style.opacity = coverFade.toFixed(3);
      }

      if (skyRef.current) {
        const skyOpacity = dropT * (1 - exitT * 0.85);
        skyRef.current.style.opacity = skyOpacity.toFixed(3);
      }

      if (sunRef.current) {
        const sunScale = 0.84 + dropT * 0.16 + driveT * 0.22 + exitT * 0.25;
        const sunRiseY = (1 - dropT) * 44 - driveT * 8;
        sunRef.current.style.transform = `translate3d(-50%, ${sunRiseY.toFixed(1)}px, 0) scale(${sunScale.toFixed(3)})`;
      }

      if (ridgesBackRef.current) {
        const scale = 1 + driveT * 0.08;
        ridgesBackRef.current.style.transform = `scale(${scale.toFixed(3)})`;
      }

      if (ridgesFrontRef.current) {
        const scale = 1 + driveT * 0.16;
        ridgesFrontRef.current.style.transform = `scale(${scale.toFixed(3)})`;
      }

      if (stageRef.current) {
        stageRef.current.classList.toggle("is-flat", dropT > 0.25);
      }

      if (hudRef.current) {
        const hudOpacity = smoothstep(0.12, 0.24, p) * (1 - exitT);
        hudRef.current.style.opacity = hudOpacity.toFixed(3);
      }

      if (hudBarRef.current) {
        hudBarRef.current.style.transform = `scaleX(${driveT.toFixed(3)})`;
      }

      if (hudStopRef.current) {
        const activeIdx = Math.min(
          ROAD_STOPS.length - 1,
          Math.floor(driveT * ROAD_STOPS.length)
        );
        const stop = ROAD_STOPS[activeIdx];
        hudStopRef.current.textContent = `${stop.num} · ${stop.title}`;
      }
    };

    const tick = (now) => {
      raf = 0;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      targetProgress = getScrollProgress();
      const diff = targetProgress - currentProgress;

      if (prefersReducedMotion || Math.abs(diff) < 0.0004) {
        currentProgress = targetProgress;
        applyFrame(currentProgress);
        return;
      }

      const smooth = 1 - Math.exp(-10 * dt);
      currentProgress += diff * smooth;
      applyFrame(currentProgress);
      raf = window.requestAnimationFrame(tick);
    };

    const scheduleTick = () => {
      if (!raf) {
        lastTime = performance.now();
        raf = window.requestAnimationFrame(tick);
      }
    };

    targetProgress = getScrollProgress();
    currentProgress = targetProgress;
    applyFrame(currentProgress);

    if (!prefersReducedMotion) {
      window.addEventListener("scroll", scheduleTick, { passive: true });
      window.addEventListener("resize", scheduleTick);
    }

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", scheduleTick);
      window.removeEventListener("resize", scheduleTick);
    };
  }, []);

  const jumpToSection = (sectionId) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={runwayRef}
      className="page-road-runway"
      aria-label="Scroll-driven Page Road Journey"
    >
      <div ref={stageRef} className="page-road-stage">
        {/* Sunset Sky & Mountain Horizon revealed when the page drops flat */}
        <div ref={skyRef} className="page-road-sky" aria-hidden="true">
          <div className="page-road-sky-gradient" />
          <div ref={sunRef} className="page-road-sun">
            <div className="page-road-sun-halo" />
            <div className="page-road-sun-disc" />
          </div>

          <svg
            ref={ridgesBackRef}
            className="page-road-ridges page-road-ridges-back"
            viewBox="0 0 1440 320"
            preserveAspectRatio="none"
          >
            <path
              d="M0 320 L0 190 Q180 110 380 165 Q560 215 720 225 Q900 215 1090 155 Q1280 100 1440 170 L1440 320 Z"
              fill="#2d0910"
            />
          </svg>

          <svg
            ref={ridgesFrontRef}
            className="page-road-ridges page-road-ridges-front"
            viewBox="0 0 1440 320"
            preserveAspectRatio="none"
          >
            <path
              d="M0 320 L0 145 Q170 70 360 150 Q520 220 675 268 L765 268 Q920 220 1110 140 Q1290 65 1440 145 L1440 320 Z"
              fill="#120306"
            />
          </svg>

          <div className="page-road-horizon-haze" />
        </div>

        {/* 3D Perspective Viewport */}
        <div className="page-road-perspective">
          <div ref={roadPlaneRef} className="page-road-plane">
            <div ref={roadTrackRef} className="page-road-track">
              {/* Ground terrain & highway lanes */}
              <div
                ref={asphaltRef}
                className="page-road-asphalt"
                aria-hidden="true"
              >
                <div className="page-road-shoulder page-road-shoulder-left" />
                <div className="page-road-shoulder page-road-shoulder-right" />
                <div className="page-road-center-dashes" />
              </div>

              {/* Starting poster that drops flat as you begin scrolling after Intro */}
              <div ref={coverRef} className="page-road-cover">
                <span className="page-road-cover-kicker">
                  THE JOURNEY CONTINUES
                </span>
                <h2 className="page-road-cover-title">
                  THE ROAD
                  <span>AHEAD</span>
                </h2>
                <p className="page-road-cover-sub">
                  Scroll to drop into the highway and drive through every
                  chapter of the portfolio.
                </p>
                <div className="page-road-cover-prompt" aria-hidden="true">
                  <span>SCROLL TO DRIVE</span>
                  <span className="page-road-cover-arrow">↓</span>
                </div>
              </div>

              {/* Milestone highway tiles lying along the road toward the sunset */}
              {ROAD_STOPS.map((stop) => (
                <button
                  key={stop.id}
                  type="button"
                  onClick={() => jumpToSection(stop.id)}
                  className="page-road-tile"
                  style={{
                    transform: `translate3d(-50%, ${stop.y}px, 2px)`,
                  }}
                >
                  <div className="page-road-tile-bar">
                    <span className="page-road-tile-num">{stop.num}</span>
                    <span className="page-road-tile-title">{stop.title}</span>
                    <span className="page-road-tile-meta">{stop.meta}</span>
                  </div>
                  <p className="page-road-tile-sub">{stop.subtitle}</p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Minimal Drive HUD + Quick Skip */}
        <div ref={hudRef} className="page-road-hud">
          <div className="page-road-hud-info">
            <span className="page-road-hud-label">DRIVING TOWARD</span>
            <span ref={hudStopRef} className="page-road-hud-stop">
              01 · THE STORY
            </span>
          </div>
          <div className="page-road-hud-meter" aria-hidden="true">
            <span ref={hudBarRef} className="page-road-hud-fill" />
          </div>
          <button
            type="button"
            onClick={() => jumpToSection("about-story")}
            className="page-road-skip-btn"
          >
            Skip to Story ↓
          </button>
        </div>
      </div>
    </section>
  );
}
