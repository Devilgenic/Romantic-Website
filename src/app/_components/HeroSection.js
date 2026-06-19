"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section
      id="hero"
      style={{ position: "relative", minHeight: "100svh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "clamp(16px,4vw,48px)", overflow: "hidden" }}
    >
      {/* Ambient glow orbs */}
      <div
        className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full opacity-20 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(196,160,255,0.3) 0%, transparent 70%)",
          filter: "blur(60px)",
          animation: "pulse-glow 6s ease-in-out infinite",
        }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] rounded-full opacity-15 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(255,142,196,0.3) 0%, transparent 70%)",
          filter: "blur(60px)",
          animation: "pulse-glow 8s ease-in-out infinite 2s",
        }}
      />

      {/* Main content */}
      <div style={{ position: "relative", zIndex: 10, textAlign: "center", maxWidth: 800, margin: "0 auto", width: "100%", padding: "0 8px" }}>
        {/* Small decorative text */}
        <motion.p
          style={{ fontFamily: "'Dancing Script',cursive", color: "var(--accent-secondary)", fontSize: "clamp(1rem,3.5vw,1.3rem)", marginBottom: "clamp(12px,3vw,24px)", letterSpacing: "0.04em" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          A Digital Art Exhibition
        </motion.p>

        {/* ==========================================
            CUSTOMIZATION: Change the main heading text below
            ========================================== */}
        <motion.h1
          style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(2rem,8vw,5rem)", fontWeight: 800, lineHeight: 1.18, marginBottom: "clamp(16px,4vw,32px)" }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6 }}
        >
          <span style={{ display: "block", color: "var(--foreground)" }}>
            I Couldn&apos;t Draw
          </span>
          <span style={{ display: "block", color: "var(--foreground)" }}>
            Your Portrait,
          </span>
          <span style={{ display: "block", marginTop: 8, background: "linear-gradient(135deg,#c4a0ff,#ff8ec4,#7eb8ff)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            So I Built One.
          </span>
        </motion.h1>

        {/* ==========================================
            CUSTOMIZATION: Change the subheading text below
            ========================================== */}
        <motion.p
          style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(1rem,3.5vw,1.6rem)", fontStyle: "italic", color: "rgba(240,230,255,0.75)", maxWidth: 520, margin: "0 auto" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.0 }}
        >
          Because coding is my art, and you are my masterpiece.
        </motion.p>

        {/* Decorative line */}
        <motion.div
          className="mt-12 flex items-center justify-center gap-3"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1.5, delay: 1.4 }}
        >
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-accent-primary opacity-50" />
          <div className="w-2 h-2 rounded-full bg-accent-primary opacity-60" />
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-accent-primary opacity-50" />
        </motion.div>

        {/* Her floating portrait circle */}
        <motion.div
          style={{
            marginTop: "40px",
            display: "flex",
            justifyContent: "center",
          }}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 1.8, type: "spring" }}
        >
          <motion.div
            style={{
              position: "relative",
              width: "clamp(90px,20vw,140px)",
              height: "clamp(90px,20vw,140px)",
              borderRadius: "50%",
              overflow: "hidden",
              border: "2.5px solid rgba(196,160,255,0.5)",
              boxShadow: "0 0 40px rgba(196,160,255,0.35), 0 0 80px rgba(255,142,196,0.18)",
              flexShrink: 0,
            }}
            animate={{ y: [-6, 6, -6] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <Image
              src="/portrait.jpg"
              alt="The Muse"
              fill
              style={{ objectFit: "cover", objectPosition: "top center" }}
              sizes="(max-width:480px) 90px, (max-width:768px) 110px, 140px"
              priority
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
      >
        <span className="font-handwritten text-sm text-text-muted tracking-widest">
          scroll to explore
        </span>
        <div className="scroll-indicator" />
      </motion.div>
    </section>
  );
}
