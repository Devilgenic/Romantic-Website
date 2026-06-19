"use client";

import { useEffect, useRef } from "react";

// ==========================================
// CUSTOMIZATION: Adjust star count, colors, and speed here
// ==========================================
const STAR_COUNT = 120;
const PAINT_STROKE_COUNT = 5;

export default function StarBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let animationId;
    let stars = [];
    let paintStrokes = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = document.documentElement.scrollHeight;
    };

    const createStars = () => {
      stars = [];
      for (let i = 0; i < STAR_COUNT; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: Math.random() * 1.5 + 0.3,
          opacity: Math.random() * 0.5 + 0.1,
          twinkleSpeed: Math.random() * 0.02 + 0.005,
          phase: Math.random() * Math.PI * 2,
        });
      }
    };

    const createPaintStrokes = () => {
      paintStrokes = [];
      const colors = [
        "rgba(196, 160, 255, 0.03)",
        "rgba(255, 142, 196, 0.03)",
        "rgba(126, 184, 255, 0.02)",
        "rgba(255, 179, 102, 0.02)",
        "rgba(160, 255, 200, 0.02)",
      ];
      for (let i = 0; i < PAINT_STROKE_COUNT; i++) {
        paintStrokes.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          width: Math.random() * 600 + 200,
          height: Math.random() * 200 + 50,
          color: colors[i % colors.length],
          rotation: Math.random() * 360,
          driftX: (Math.random() - 0.5) * 0.15,
          driftY: (Math.random() - 0.5) * 0.1,
        });
      }
    };

    const draw = (time) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw paint strokes (subtle artistic background elements)
      paintStrokes.forEach((stroke) => {
        ctx.save();
        ctx.translate(
          stroke.x + Math.sin(time * 0.0003 + stroke.rotation) * 20,
          stroke.y + Math.cos(time * 0.0002 + stroke.rotation) * 15
        );
        ctx.rotate((stroke.rotation * Math.PI) / 180);
        ctx.beginPath();
        ctx.ellipse(0, 0, stroke.width / 2, stroke.height / 2, 0, 0, Math.PI * 2);
        ctx.fillStyle = stroke.color;
        ctx.fill();
        ctx.restore();
      });

      // Draw stars with twinkling
      stars.forEach((star) => {
        const twinkle =
          Math.sin(time * star.twinkleSpeed + star.phase) * 0.5 + 0.5;
        const opacity = star.opacity * twinkle;

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
        ctx.fill();

        // Small glow around brighter stars
        if (star.radius > 1) {
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.radius * 3, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(196, 160, 255, ${opacity * 0.15})`;
          ctx.fill();
        }
      });

      animationId = requestAnimationFrame(draw);
    };

    resize();
    createStars();
    createPaintStrokes();
    animationId = requestAnimationFrame(draw);

    const handleResize = () => {
      resize();
      createStars();
      createPaintStrokes();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
      aria-hidden="true"
    />
  );
}
