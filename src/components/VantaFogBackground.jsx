import { useEffect, useRef } from "react";
import "./VantaFogBackground.css";

export default function VantaFogBackground() {
  const elementRef = useRef(null);

  useEffect(() => {
    const element = elementRef.current;

    if (
      !element ||
      !window.VANTA ||
      typeof window.VANTA.FOG !== "function" ||
      !window.THREE
    ) {
      return undefined;
    }

    const effect = window.VANTA.FOG({
      el: element,
      mouseControls: true,
      touchControls: true,
      gyroControls: false,
      minHeight: 200.0,
      minWidth: 200.0,
      highlightColor: 0x60502,
      midtoneColor: 0x310c0c,
      lowlightColor: 0x0,
      baseColor: 0x0,
      blurFactor: 0.54,
      speed: 3.6,
      zoom: 1.2,
    });

    return () => effect.destroy();
  }, []);

  return (
    <div
      ref={elementRef}
      className="vanta-fog-background"
      aria-hidden="true"
    />
  );
}
