"use client";

import { useEffect, useRef } from "react";

const COLORS = [
  "rgba(196,160,255,0.9)",
  "rgba(255,142,196,0.9)",
  "rgba(126,184,255,0.9)",
  "rgba(255,215,0,0.8)",
  "rgba(255,179,222,0.9)",
];

export default function CursorSparkle() {
  const containerRef = useRef(null);
  const lastPos = useRef({ x: 0, y: 0 });
  const frameRef = useRef(null);
  const tickRef = useRef(0);

  useEffect(() => {
    // Only on desktop (pointer: fine means mouse)
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const container = containerRef.current;
    if (!container) return;

    const handleMove = (e) => {
      tickRef.current++;
      // Throttle — spawn sparkle every 3rd move event
      if (tickRef.current % 3 !== 0) return;

      const x = e.clientX;
      const y = e.clientY;

      // Skip if barely moved
      const dx = x - lastPos.current.x;
      const dy = y - lastPos.current.y;
      if (Math.abs(dx) + Math.abs(dy) < 6) return;
      lastPos.current = { x, y };

      const sparkle = document.createElement("div");
      const size = 6 + Math.random() * 10;
      const color = COLORS[Math.floor(Math.random() * COLORS.length)];

      sparkle.className = "cursor-sparkle";
      sparkle.style.cssText = `
        left: ${x}px;
        top: ${y}px;
        width: ${size}px;
        height: ${size}px;
        background: ${color};
        box-shadow: 0 0 ${size * 2}px ${color};
      `;

      container.appendChild(sparkle);

      // Remove after animation
      setTimeout(() => {
        if (sparkle.parentNode === container) {
          container.removeChild(sparkle);
        }
      }, 750);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMove);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 9998,
        overflow: "hidden",
      }}
      aria-hidden="true"
    />
  );
}
