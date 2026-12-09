import { useEffect, useRef } from "react";
import "./Hero.css";

function clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function Hero() {
  const runwayRef = useRef(null);
  const vantaRef = useRef(null);
  const portalCanvasRef = useRef(null);
  const scriptNameRef = useRef(null);
  const descRef = useRef(null);
  const scrollHintRef = useRef(null);

  // Initialize Vanta.NET background
  useEffect(() => {
    const el = vantaRef.current;
    if (!el) return;

    let effect = null;
    let retryTimer = null;
    let cancelled = false;

    const initVanta = () => {
      if (cancelled || effect) return true;
      if (window.VANTA && typeof window.VANTA.NET === "function" && window.THREE) {
        try {
          effect = window.VANTA.NET({
            el,
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.0,
            minWidth: 200.0,
            scale: 1.0,
            scaleMobile: 1.0,
            color: 0xff3f3f,
            backgroundColor: 0xf0a1a,
            points: 8.0,
            spacing: 14.0,
            showDots: false,
          });
        } catch {
          // Graceful fallback if WebGL is unavailable
        }
        return true;
      }
      return false;
    };

    if (!initVanta()) {
      retryTimer = window.setInterval(() => {
        if (initVanta() && retryTimer) {
          window.clearInterval(retryTimer);
          retryTimer = null;
        }
      }, 100);
    }

    return () => {
      cancelled = true;
      if (retryTimer) window.clearInterval(retryTimer);
      if (effect && typeof effect.destroy === "function") {
        effect.destroy();
      }
    };
  }, []);

  // Scroll-driven Letter Portal from "GARGI"
  useEffect(() => {
    const runway = runwayRef.current;
    const canvas = portalCanvasRef.current;
    const vantaEl = vantaRef.current;
    if (!runway || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;
    let lastTime = performance.now();
    let targetProgress = 0;
    let progress = 0;

    const updateTarget = () => {
      if (prefersReducedMotion) {
        targetProgress = 0;
        return;
      }
      const rect = runway.getBoundingClientRect();
      const scrollable = Math.max(1, runway.offsetHeight - window.innerHeight);
      targetProgress = clamp01(-rect.top / scrollable);
    };

    updateTarget();
    window.addEventListener("scroll", updateTarget, { passive: true });
    window.addEventListener("resize", updateTarget);

    const letters = ["G", "A", "R", "G", "I"];
    const portalIndex = 2; // Center letter "R" in GARGI acts as the portal

    const render = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      progress += (targetProgress - progress) * Math.min(1, dt * 12);
      if (Math.abs(targetProgress - progress) < 0.0005) {
        progress = targetProgress;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || window.innerHeight;
      const bw = Math.max(1, Math.round(w * dpr));
      const bh = Math.max(1, Math.round(h * dpr));
      if (canvas.width !== bw || canvas.height !== bh) {
        canvas.width = bw;
        canvas.height = bh;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // Update overlay HTML elements smoothly without React re-renders
      const introFade = 1 - smoothstep(0.0, 0.24, progress);
      if (scriptNameRef.current) {
        scriptNameRef.current.style.opacity = introFade.toFixed(3);
        scriptNameRef.current.style.transform = `translate(-50%, calc(-48% - ${(
          progress * 70
        ).toFixed(1)}px)) scale(${(1 + progress * 0.25).toFixed(3)})`;
      }
      if (descRef.current) {
        descRef.current.style.opacity = introFade.toFixed(3);
        descRef.current.style.transform = `translateY(${(progress * 45).toFixed(
          1
        )}px)`;
      }
      if (scrollHintRef.current) {
        scrollHintRef.current.style.opacity = (
          1 - smoothstep(0.0, 0.14, progress)
        ).toFixed(3);
      }
      if (vantaEl) {
        const bgFade = 1 - smoothstep(0.76, 1.0, progress);
        vantaEl.style.opacity = bgFade.toFixed(3);
        const bgScale = 1 + progress * 0.14;
        vantaEl.style.transform = `scale(${bgScale.toFixed(3)})`;
      }

      // Compute responsive base font size matching clamp(110px, 21vw, 300px)
      const baseFontSize = Math.max(110, Math.min(300, w * 0.21));
      ctx.font = `400 ${baseFontSize}px "Anton", Impact, sans-serif`;
      ctx.textBaseline = "middle";
      ctx.textAlign = "left";

      // Measure individual glyphs so we know the exact center of the portal letter "R"
      const tracking = Math.min(5, baseFontSize * 0.022);
      const widths = letters.map((ch) => ctx.measureText(ch).width);
      const totalWidth =
        widths.reduce((acc, cw) => acc + cw, 0) + tracking * (letters.length - 1);

      let cursorX = -totalWidth / 2;
      const positions = widths.map((cw) => {
        const x = cursorX;
        cursorX += cw + tracking;
        return x;
      });

      // Portal focal point: the upper loop / heart of the middle letter "R"
      const portalGlyphCenterX = positions[portalIndex] + widths[portalIndex] * 0.44;
      const portalGlyphCenterY = -baseFontSize * 0.09;

      // Exponential zoom into the letter portal
      const zoomEase = Math.pow(progress, 2.15);
      const scale = prefersReducedMotion ? 1 : 1 + zoomEase * 52;
      const wordAlpha = prefersReducedMotion
        ? 1
        : 1 - smoothstep(0.72, 0.96, progress);

      const cx = w / 2;
      const cy = h / 2 - (w <= 768 ? 18 : 26);

      // Glowing crimson portal ring & depth rays expanding from the center letter
      const portalAura = smoothstep(0.08, 0.65, progress) * (1 - smoothstep(0.84, 1.0, progress));
      if (portalAura > 0.005) {
        const ringRadius = Math.max(w, h) * (0.04 + Math.pow(progress, 1.6) * 0.95);
        const radGrad = ctx.createRadialGradient(
          cx,
          cy,
          ringRadius * 0.08,
          cx,
          cy,
          ringRadius
        );
        radGrad.addColorStop(0, `rgba(255, 63, 63, ${(0.18 * portalAura).toFixed(3)})`);
        radGrad.addColorStop(0.45, `rgba(227, 38, 54, ${(0.28 * portalAura).toFixed(3)})`);
        radGrad.addColorStop(0.75, `rgba(120, 10, 22, ${(0.14 * portalAura).toFixed(3)})`);
        radGrad.addColorStop(1, "rgba(15, 10, 26, 0)");

        ctx.fillStyle = radGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, ringRadius, 0, Math.PI * 2);
        ctx.fill();

        // Crisp concentric portal aperture ring
        ctx.strokeStyle = `rgba(255, 90, 90, ${(0.42 * portalAura).toFixed(3)})`;
        ctx.lineWidth = Math.max(1.2, 2.4 * (1 - progress * 0.5));
        ctx.beginPath();
        ctx.arc(cx, cy, ringRadius * 0.52, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (wordAlpha > 0.005) {
        ctx.save();
        ctx.globalAlpha = wordAlpha;

        // Keep portal focal point anchored at screen center while scaling outward
        ctx.translate(cx, cy);
        ctx.scale(scale, scale);
        ctx.translate(
          -portalGlyphCenterX * smoothstep(0, 0.35, progress),
          -portalGlyphCenterY * smoothstep(0, 0.35, progress)
        );

        // Moving red gradient matching original GARGI styling
        const t = (now * 0.00018) % 1;
        const shift = Math.sin(t * Math.PI * 2) * totalWidth * 0.5;
        const grad = ctx.createLinearGradient(
          -totalWidth * 0.75 + shift,
          -baseFontSize * 0.45,
          totalWidth * 0.75 + shift,
          baseFontSize * 0.45
        );
        grad.addColorStop(0.0, "#650000");
        grad.addColorStop(0.2, "#ff1717");
        grad.addColorStop(0.4, "#ff7777");
        grad.addColorStop(0.6, "#9b0000");
        grad.addColorStop(0.8, "#e32636");
        grad.addColorStop(1.0, "#450000");

        ctx.fillStyle = grad;

        // Subtle crimson portal rim glow as zoom starts
        if (progress > 0.04) {
          ctx.shadowColor = "rgba(255, 63, 63, 0.55)";
          ctx.shadowBlur = Math.min(28, 8 + progress * 20) / Math.max(1, Math.sqrt(scale));
        }

        for (let i = 0; i < letters.length; i++) {
          ctx.fillText(letters[i], positions[i], 0);
        }

        ctx.restore();
      }

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", updateTarget);
      window.removeEventListener("resize", updateTarget);
    };
  }, []);

  const handleScrollExplore = () => {
    const aboutSection = document.getElementById("about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="hero-portal-runway" id="home" ref={runwayRef}>
      <div className="hero">
        <div ref={vantaRef} className="hero-vanta-bg" aria-hidden="true" />
        <canvas
          ref={portalCanvasRef}
          className="hero-portal-canvas"
          aria-hidden="true"
        />

        <div className="hero-content">
          <h1 className="sr-only">Gargi Yadav</h1>
          <div className="name-container">
            <span ref={scriptNameRef} className="script-name" aria-hidden="true">
              Yadav
            </span>
          </div>
          <div ref={descRef} className="hero-description">
            <p className="hero-role">
              DEVELOPER
              <span>•</span>
              CREATOR
              <span>•</span>
              DREAMER
            </p>
          </div>
        </div>

        <div className="glow glow-one" aria-hidden="true"></div>
        <div className="glow glow-two" aria-hidden="true"></div>

        <button
          ref={scrollHintRef}
          type="button"
          className="scroll-indicator"
          onClick={handleScrollExplore}
        >
          <span></span>
          SCROLL TO EXPLORE
        </button>
      </div>
    </section>
  );
}

export default Hero;
