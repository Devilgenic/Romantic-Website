"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import Image from "next/image";

export default function EndingSection() {
  const [revealed, setRevealed] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const hearts = mounted
    ? Array.from({ length: 18 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        delay: Math.random() * 5,
        duration: 5 + Math.random() * 4,
        size: 10 + Math.random() * 18,
        opacity: 0.08 + Math.random() * 0.2,
        targetY: -(window.innerHeight * 1.2),
        driftX: (Math.random() - 0.5) * 100,
        rotation: (Math.random() - 0.5) * 60,
      }))
    : [];

  return (
    <section
      id="ending"
      style={{ position: "relative", paddingTop: "clamp(4rem, 10vw, 8rem)", paddingBottom: "clamp(4rem, 10vw, 8rem)", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}
    >
      {/* Floating hearts background */}
      {mounted && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {hearts.map((heart) => (
            <motion.div
              key={heart.id}
              className="absolute"
              style={{
                left: `${heart.x}%`,
                bottom: "-10%",
                fontSize: `${heart.size}px`,
                opacity: heart.opacity,
              }}
              animate={{
                y: [0, heart.targetY],
                x: [0, heart.driftX],
                rotate: [0, heart.rotation],
              }}
              transition={{
                duration: heart.duration,
                delay: heart.delay,
                repeat: Infinity,
                ease: "easeOut",
              }}
            >
              {["💜", "🌸", "✨", "💫"][heart.id % 4]}
            </motion.div>
          ))}
        </div>
      )}

      <div className="section-container text-center relative z-10">
        {/* Decorative line */}
        <motion.div
          className="flex items-center justify-center gap-3 mb-12"
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
        >
          <div className="h-px w-20 bg-gradient-to-r from-transparent to-accent-primary opacity-50" />
          <motion.div
            className="text-accent-primary text-lg"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            💜
          </motion.div>
          <div className="h-px w-20 bg-gradient-to-l from-transparent to-accent-primary opacity-50" />
        </motion.div>

        <motion.p
          style={{ fontFamily: "'Dancing Script',cursive", color: "var(--accent-secondary)", fontSize: "clamp(1.1rem, 4vw, 1.4rem)", marginBottom: 16 }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          And finally...
        </motion.p>

        <motion.p
          style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(1.1rem, 4vw, 1.4rem)", fontStyle: "italic", color: "rgba(240,230,255,0.8)", maxWidth: 440, margin: "0 auto clamp(2rem, 8vw, 4rem)" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          Every good thing in life deserves to be said out loud.
          This is me saying it.
        </motion.p>

        {/* The button / reveal */}
        <div className="min-h-[320px] flex flex-col items-center justify-center">
          <AnimatePresence mode="wait">
            {!revealed ? (
              <motion.button
                key="button"
                onClick={() => setRevealed(true)}
                className="relative group px-10 py-5 rounded-full font-heading text-lg md:text-xl tracking-wider overflow-hidden cursor-pointer"
                style={{
                  background: "rgba(255, 255, 255, 0.04)",
                  border: "1px solid rgba(196, 160, 255, 0.35)",
                  color: "var(--foreground)",
                }}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.8 }}
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 0 40px rgba(196, 160, 255, 0.25)",
                  borderColor: "rgba(196, 160, 255, 0.7)",
                }}
                whileTap={{ scale: 0.98 }}
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, rgba(196,160,255,0.08), transparent)",
                    animation: "shimmer 2s ease-in-out infinite",
                    backgroundSize: "200% auto",
                  }}
                />
                <span className="relative z-10">Read this 💜</span>
              </motion.button>
            ) : (
              <motion.div
                key="revealed"
                initial={{ opacity: 0, scale: 0.6, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{
                  duration: 0.9,
                  type: "spring",
                  stiffness: 90,
                  damping: 12,
                }}
                className="flex flex-col items-center max-w-xl mx-auto"
              >
                {/* Pulsing icon */}
                <motion.div
                  className="text-5xl md:text-6xl mb-8"
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                  🌸
                </motion.div>

                {/* Main reveal text */}
                <motion.h2
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "clamp(2rem, 6vw, 4rem)",
                    fontWeight: 800,
                    background: "linear-gradient(135deg, #c4a0ff 0%, #ff8ec4 60%, #7eb8ff 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    textAlign: "center",
                    lineHeight: 1.25,
                    marginBottom: 24,
                  }}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.1, delay: 0.2 }}
                >
                  I will always
                  <br />be with you.
                </motion.h2>

                {/* Supporting lines */}
                {[
                  "Not just when things are easy —",
                  "but through every quiet, difficult, ordinary moment.",
                  "That is a promise from me, to you. 💜",
                ].map((line, i) => (
                  <motion.p
                    key={i}
                    style={{
                      fontFamily: i === 2 ? "'Dancing Script', cursive" : "'Cormorant Garamond', serif",
                      fontSize: i === 2 ? "1.3rem" : "1.05rem",
                      fontStyle: i === 2 ? "normal" : "italic",
                      color: i === 2 ? "var(--accent-secondary)" : "rgba(240,230,255,0.65)",
                      marginBottom: 8,
                      textAlign: "center",
                    }}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.6 + i * 0.18 }}
                  >
                    {line}
                  </motion.p>
                ))}

                {/* Her circular photo */}
                <motion.div
                  style={{
                    marginTop: "clamp(24px, 6vw, 40px)",
                    position: "relative",
                    width: "clamp(100px, 25vw, 130px)",
                    height: "clamp(100px, 25vw, 130px)",
                    borderRadius: "50%",
                    overflow: "hidden",
                    border: "2px solid rgba(196,160,255,0.45)",
                    boxShadow:
                      "0 0 50px rgba(196,160,255,0.3), 0 0 100px rgba(255,142,196,0.12)",
                  }}
                  initial={{ opacity: 0, scale: 0.4 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 1.2, type: "spring" }}
                >
                  <Image
                    src="/portrait.jpg"
                    alt="You"
                    fill
                    style={{ objectFit: "cover", objectPosition: "top" }}
                    sizes="(max-width: 480px) 100px, 130px"
                  />
                </motion.div>

                {/* Extra glow pulse */}
                <motion.div
                  className="absolute inset-0 pointer-events-none"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 2.5, delay: 0.5 }}
                  style={{
                    background:
                      "radial-gradient(circle at center, rgba(196,160,255,0.1) 0%, transparent 60%)",
                  }}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <motion.div
          className="mt-24 pt-8 border-t border-glass-border"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1 }}
        >
          <p className="font-handwritten text-text-muted text-base">
            Crafted with care, code, and a heart full of warmth 💜
          </p>
          <p className="font-elegant text-text-muted text-sm mt-2 italic">
            — This is made by your Prashant ❤️
          </p>
        </motion.div>
      </div>
    </section>
  );
}
