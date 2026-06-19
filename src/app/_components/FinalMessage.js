"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";

// SVG portrait path data - abstract feminine portrait outline
const portraitPaths = [
  // Face outline
  "M 150 50 C 100 50, 60 90, 60 150 C 60 210, 100 260, 150 280 C 200 260, 240 210, 240 150 C 240 90, 200 50, 150 50",
  // Hair flowing
  "M 80 100 C 60 60, 80 30, 120 25 C 140 22, 160 22, 180 25 C 220 30, 240 60, 220 100",
  "M 70 110 C 50 80, 55 45, 100 30",
  "M 230 110 C 250 80, 245 45, 200 30",
  // Left eye
  "M 110 140 C 115 132, 130 132, 135 140 C 130 146, 115 146, 110 140",
  // Right eye
  "M 165 140 C 170 132, 185 132, 190 140 C 185 146, 170 146, 165 140",
  // Nose
  "M 148 155 C 142 170, 145 180, 150 182 C 155 180, 158 170, 152 155",
  // Lips
  "M 130 200 C 135 195, 145 192, 150 195 C 155 192, 165 195, 170 200 C 165 208, 155 212, 150 210 C 145 212, 135 208, 130 200",
  // Neck
  "M 130 275 L 130 310",
  "M 170 275 L 170 310",
  // Shoulders
  "M 130 310 C 100 315, 70 320, 50 330",
  "M 170 310 C 200 315, 230 320, 250 330",
  // Hair strand details
  "M 85 90 C 75 120, 70 160, 75 190",
  "M 215 90 C 225 120, 230 160, 225 190",
  // Eyebrows
  "M 108 128 C 115 122, 130 122, 137 126",
  "M 163 126 C 170 122, 185 122, 192 128",
];

// ==========================================
// CUSTOMIZATION: Edit the final message paragraphs below
// ==========================================
const messageLines = [
  "You once asked me to draw your portrait.",
  "",
  "The truth is, I can't draw like you can.",
  "",
  "But every developer creates art in a different way.",
  "",
  "This website is my portrait of you.",
  "",
  "Not drawn with pencils,",
  "but with thousands of lines of code.",
  "",
  "And just like every masterpiece,",
  "you make my world more beautiful.",
];

export default function FinalMessage() {
  const sectionRef = useRef(null);
  const [isInView, setIsInView] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const drawProgress = useTransform(scrollYProgress, [0.15, 0.45], [0, 1]);

  useEffect(() => {
    const unsubscribe = drawProgress.on("change", (v) => {
      if (v > 0.1) setIsInView(true);
    });
    return unsubscribe;
  }, [drawProgress]);

  return (
    <section
      id="final-message"
      ref={sectionRef}
      className="relative py-32 md:py-40"
    >
      <div className="section-container">
        <motion.p
          className="font-handwritten text-accent-secondary text-xl md:text-2xl mb-4 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          The Final Stroke
        </motion.p>

        <motion.h2
          className="font-heading text-3xl md:text-5xl font-bold mb-16 text-center text-gradient"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          A Portrait, In My Own Way
        </motion.h2>

        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* SVG Portrait Drawing */}
          <div className="w-full lg:w-1/2 flex justify-center order-1 lg:order-none">
            <div className="relative w-full max-w-[300px]">
              {/* Glow behind the portrait */}
              <div
                className="absolute inset-0 rounded-full opacity-20 blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(196,160,255,0.4) 0%, transparent 70%)",
                }}
              />

              <svg
                viewBox="0 0 300 360"
                className="svg-draw relative z-10 w-full h-auto"
                style={{ filter: "drop-shadow(0 0 10px rgba(196,160,255,0.3))" }}
              >
                {portraitPaths.map((d, i) => (
                  <motion.path
                    key={i}
                    d={d}
                    strokeDasharray="1000"
                    strokeDashoffset="1000"
                    animate={
                      isInView
                        ? { strokeDashoffset: 0 }
                        : { strokeDashoffset: 1000 }
                    }
                    transition={{
                      duration: 2.5,
                      delay: i * 0.2,
                      ease: "easeInOut",
                    }}
                    style={{
                      stroke:
                        i < 4
                          ? "rgba(196,160,255,0.7)"
                          : i < 8
                          ? "rgba(255,142,196,0.7)"
                          : "rgba(126,184,255,0.5)",
                    }}
                  />
                ))}
              </svg>
            </div>
          </div>

          {/* Message text */}
          <div className="w-full lg:w-1/2 order-2 lg:order-none">
            <div className="space-y-1">
              {messageLines.map((line, index) => {
                if (line === "") {
                  return <div key={index} className="h-4" />;
                }
                return (
                  <motion.p
                    key={index}
                    className="font-elegant text-lg md:text-xl lg:text-2xl text-text-secondary leading-relaxed"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{
                      duration: 0.8,
                      delay: 0.1 * index,
                      ease: [0.25, 0.46, 0.45, 0.94],
                    }}
                  >
                    {line}
                  </motion.p>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
