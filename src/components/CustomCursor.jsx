import { useEffect, useRef } from "react";
import "./CustomCursor.css";

export default function CustomCursor() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!finePointer || reducedMotion) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;
    let hovering = false;
    let pressed = false;
    let raf = 0;

    const interactiveSelector =
      "a, button, [role='button'], [role='tab'], .pm-card, .skill-card, .exp-row";

    const updateClasses = () => {
      ring.classList.toggle("is-visible", visible);
      dot.classList.toggle("is-visible", visible);
      ring.classList.toggle("is-hover", hovering);
      dot.classList.toggle("is-hover", hovering);
      ring.classList.toggle("is-pressed", pressed);
    };

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) {
        visible = true;
        ringX = mouseX;
        ringY = mouseY;
      }
      const target = e.target?.closest?.(interactiveSelector);
      hovering = Boolean(target);
      updateClasses();
    };

    const onDown = () => {
      pressed = true;
      updateClasses();
    };

    const onUp = () => {
      pressed = false;
      updateClasses();
    };

    const onLeave = () => {
      visible = false;
      updateClasses();
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;

      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;

      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.addEventListener("mouseleave", onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="custom-cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="custom-cursor-dot" aria-hidden="true" />
    </>
  );
}
