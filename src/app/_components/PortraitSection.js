"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export default function PortraitSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const sketchOpacity = useTransform(scrollYProgress, [0.2, 0.5], [1, 0]);
  const photoScale = useTransform(scrollYProgress, [0.1, 0.5], [0.9, 1]);
  const glowIntensity = useTransform(scrollYProgress, [0.3, 0.6], [0, 1]);

  return (
    <section
      id="portrait"
      ref={sectionRef}
      style={{ position: "relative", paddingTop: "clamp(4rem, 10vw, 8rem)", paddingBottom: "clamp(4rem, 10vw, 8rem)", display: "flex", alignItems: "center", justifyContent: "center" }}
    >
      <div className="section-container text-center">
        <motion.p
          style={{ fontFamily: "'Dancing Script',cursive", color: "var(--accent-secondary)", fontSize: "clamp(1.1rem, 4vw, 1.4rem)", marginBottom: 12 }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          The Muse
        </motion.p>

        <motion.h2
          style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(1.8rem, 6vw, 3.2rem)", fontWeight: 800, marginBottom: "clamp(2rem, 6vw, 4rem)", background: "linear-gradient(135deg,#c4a0ff,#ff8ec4,#7eb8ff)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          A Portrait of You
        </motion.h2>

        {/* Portrait frame */}
        <div className="relative mx-auto" style={{ width: "clamp(260px, 80vw, 380px)" }}>
          {/* Glowing frame */}
          <motion.div
            className="absolute -inset-4 md:-inset-6 rounded-3xl"
            style={{
              background:
                "linear-gradient(135deg, rgba(196,160,255,0.4), rgba(255,142,196,0.4), rgba(126,184,255,0.4))",
              filter: "blur(20px)",
              opacity: glowIntensity,
            }}
          />

          <motion.div
            className="relative rounded-2xl overflow-hidden border-2 border-glass-border"
            style={{ scale: photoScale }}
          >
            <div
              className="aspect-[3/4] w-full relative"
              style={{
                background:
                  "linear-gradient(135deg, #1a1025 0%, #15101e 50%, #1e1030 100%)",
              }}
            >
              {/* Her actual photo */}
              <Image
                src="/portrait.jpg"
                alt="Portrait"
                fill
                style={{ objectFit: "cover", objectPosition: "top" }}
                sizes="(max-width: 480px) 260px, (max-width: 768px) 60vw, 380px"
                priority
              />

              {/* Sketch overlay that fades on scroll */}
              <motion.div
                className="absolute inset-0 pointer-events-none"
                style={{ opacity: sketchOpacity }}
              >
                <svg
                  className="w-full h-full"
                  viewBox="0 0 300 400"
                  preserveAspectRatio="xMidYMid slice"
                >
                  <defs>
                    <filter id="pencil">
                      <feTurbulence
                        type="fractalNoise"
                        baseFrequency="0.04"
                        numOctaves="5"
                        result="noise"
                      />
                      <feDisplacementMap in="SourceGraphic" in2="noise" scale="3" />
                    </filter>
                  </defs>
                  <g
                    filter="url(#pencil)"
                    stroke="rgba(196,160,255,0.35)"
                    strokeWidth="1"
                    fill="none"
                  >
                    <ellipse cx="150" cy="160" rx="70" ry="90" />
                    <path d="M120 150 Q130 145 140 150" />
                    <path d="M160 150 Q170 145 180 150" />
                    <path d="M140 180 Q150 190 160 180" />
                    <path d="M80 160 Q75 120 90 80 Q120 40 150 35 Q180 40 210 80 Q225 120 220 160" />
                    <path d="M100 200 Q125 240 150 250 Q175 240 200 200" />
                  </g>
                </svg>
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(26,16,37,0.6) 0%, rgba(21,16,30,0.6) 50%, rgba(30,16,48,0.6) 100%)",
                  }}
                />
              </motion.div>
            </div>
          </motion.div>

          {/* Frame decoration corners */}
          <div className="absolute -top-2 -left-2 w-8 h-8 border-t-2 border-l-2 border-accent-primary/40 rounded-tl-lg" />
          <div className="absolute -top-2 -right-2 w-8 h-8 border-t-2 border-r-2 border-accent-primary/40 rounded-tr-lg" />
          <div className="absolute -bottom-2 -left-2 w-8 h-8 border-b-2 border-l-2 border-accent-primary/40 rounded-bl-lg" />
          <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-2 border-r-2 border-accent-primary/40 rounded-br-lg" />
        </div>

        <motion.p
          style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(1.1rem, 4vw, 1.4rem)", fontStyle: "italic", color: "rgba(240,230,255,0.8)", marginTop: "clamp(2rem, 6vw, 3rem)", maxWidth: 440, marginInline: "auto" }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          &ldquo;Every artist needs a muse. You are mine.&rdquo;
        </motion.p>
      </div>
    </section>
  );
}
