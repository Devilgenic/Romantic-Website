"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const vibeMessages = [
  "You make everything feel like a movie scene 🎬",
  "Listening to this with you in mind 🎵",
  "Some people are just meant to be in your story 📖",
  "Good vibes only — especially when you're around 🌸",
  "If this were a playlist, you'd be the favorite track ✨",
];

export default function VibeButton() {
  const [open, setOpen] = useState(false);
  const [msgIdx, setMsgIdx] = useState(0);

  const handleClick = () => {
    if (!open) {
      setMsgIdx(Math.floor(Math.random() * vibeMessages.length));
    }
    setOpen(!open);
  };

  return (
    <div
      style={{
        position: "fixed",
        bottom: "clamp(16px, 3vw, 28px)",
        right: "clamp(16px, 3vw, 28px)",
        zIndex: 1000,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        gap: 12,
      }}
    >
      {/* Tooltip message */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            transition={{ duration: 0.3, type: "spring", stiffness: 260, damping: 20 }}
            style={{
              background: "rgba(10,10,18,0.92)",
              border: "1px solid rgba(196,160,255,0.3)",
              borderRadius: 16,
              padding: "14px 18px",
              maxWidth: "min(260px, 80vw)",
              backdropFilter: "blur(20px)",
              boxShadow: "0 0 40px rgba(196,160,255,0.15)",
              cursor: "pointer",
            }}
            onClick={() => {
              setMsgIdx((prev) => (prev + 1) % vibeMessages.length);
            }}
          >
            <p
              style={{
                fontFamily: "'Dancing Script', cursive",
                fontSize: "clamp(0.9rem, 2.5vw, 1rem)",
                color: "rgba(240,230,255,0.9)",
                lineHeight: 1.5,
                margin: 0,
              }}
            >
              {vibeMessages[msgIdx]}
            </p>
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "0.7rem",
                color: "rgba(196,160,255,0.45)",
                marginTop: 6,
                fontStyle: "italic",
              }}
            >
              tap for another ✨
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* The floating button */}
      <motion.button
        onClick={handleClick}
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.92 }}
        animate={open ? {} : {
          boxShadow: [
            "0 0 20px rgba(196,160,255,0.3)",
            "0 0 40px rgba(255,142,196,0.4)",
            "0 0 20px rgba(196,160,255,0.3)",
          ],
        }}
        transition={open ? {} : { duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        aria-label="Vibe messages"
        style={{
          width: 52,
          height: 52,
          borderRadius: "50%",
          background: "linear-gradient(135deg, rgba(196,160,255,0.25), rgba(255,142,196,0.2))",
          border: "1px solid rgba(196,160,255,0.4)",
          backdropFilter: "blur(20px)",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "1.4rem",
          color: "white",
          flexShrink: 0,
        }}
      >
        <motion.span
          animate={open ? {} : { rotate: [0, -8, 8, 0] }}
          transition={{ duration: 3, repeat: Infinity, repeatDelay: 1 }}
          style={{ display: "inline-block" }}
        >
          {open ? "✕" : "🎵"}
        </motion.span>
      </motion.button>
    </div>
  );
}
