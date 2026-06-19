"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useCallback, useRef } from "react";

// ==========================================
// Friendship-first, subtly flirty star notes ✨
// ==========================================
const loveNotes = [
  {
    id: 1,
    message: "Honestly? Having you as a friend is one of the best things that's happened to me this year. And I don't say that lightly. 🌟",
    x: "18%", y: "12%",
  },
  {
    id: 2,
    message: "You have this way of making even the most boring conversations feel like the highlight of my day. That's a rare superpower, you know. 🌙",
    x: "72%", y: "8%",
  },
  {
    id: 3,
    message: "Your art is genuinely incredible — but the person behind it? Even more so. I'm lucky to know both. 🎨",
    x: "45%", y: "28%",
  },
  {
    id: 4,
    message: "There are friends you talk to every day, and friends who actually get you. You're somehow both. I don't know how you manage that. ☀️",
    x: "20%", y: "48%",
  },
  {
    id: 5,
    message: "Not gonna lie — every time you laugh, my whole mood shifts. It's probably illegal how effective that is. 😏✨",
    x: "70%", y: "42%",
  },
  {
    id: 6,
    message: "If someone asked me to describe my favorite kind of person, I'd probably just describe you. Funny how that works. 💜",
    x: "80%", y: "62%",
  },
  {
    id: 7,
    message: "You make me want to be more thoughtful, more creative, more present. Most people don't have that effect on anyone. You do it effortlessly. 🌸",
    x: "15%", y: "72%",
  },
  {
    id: 8,
    message: "Out of everyone in the world I could've ended up talking to — I'm really glad it was you. Some things just feel like they were meant to happen. 💫",
    x: "50%", y: "82%",
  },
];

function StarIcon({ isRevealed, size = 32 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={isRevealed ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

function CelebrationBurst() {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    angle: (i / 20) * 360,
    color: ["#c4a0ff", "#ff8ec4", "#7eb8ff", "#ffd700", "#ffb3de"][i % 5],
    size: 4 + Math.random() * 6,
    distance: 60 + Math.random() * 80,
  }));

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
      {particles.map((p) => {
        const rad = (p.angle * Math.PI) / 180;
        const tx = Math.cos(rad) * p.distance;
        const ty = Math.sin(rad) * p.distance;
        return (
          <motion.div
            key={p.id}
            style={{
              position: "absolute",
              top: "50%", left: "50%",
              width: p.size, height: p.size,
              borderRadius: "50%",
              background: p.color,
              marginLeft: -p.size / 2,
              marginTop: -p.size / 2,
            }}
            initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
            animate={{ x: tx, y: ty, opacity: 0, scale: 0 }}
            transition={{ duration: 1.2, delay: p.id * 0.03, ease: "easeOut" }}
          />
        );
      })}
    </div>
  );
}

/* ─── Mobile star grid item ─── */
function MobileStar({ note, isRevealed, isActive, onClick, index }) {
  return (
    <motion.button
      onClick={onClick}
      initial={{ opacity: 0, scale: 0 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      whileTap={{ scale: 0.85 }}
      transition={{ delay: index * 0.08, type: "spring", stiffness: 200 }}
      aria-label={`Star note ${note.id}`}
      style={{
        background: isActive
          ? "rgba(255,215,0,0.08)"
          : isRevealed
          ? "rgba(255,215,0,0.05)"
          : "rgba(196,160,255,0.06)",
        border: `1.5px solid ${
          isActive ? "rgba(255,215,0,0.5)" : isRevealed ? "rgba(255,215,0,0.3)" : "rgba(196,160,255,0.2)"
        }`,
        borderRadius: 16,
        padding: "18px 12px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        cursor: "pointer",
        minHeight: 80,
        position: "relative",
        overflow: "hidden",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        color: isRevealed ? "var(--accent-gold)" : "rgba(196,160,255,0.7)",
        transition: "all 0.3s ease",
      }}
    >
      {/* Pulse ring */}
      {!isRevealed && (
        <motion.div
          style={{
            position: "absolute",
            inset: -2,
            borderRadius: 16,
            border: "1px solid rgba(196,160,255,0.2)",
          }}
          animate={{ opacity: [0.4, 0, 0.4] }}
          transition={{ duration: 2.5, repeat: Infinity, delay: index * 0.4 }}
        />
      )}
      <motion.div
        animate={!isRevealed ? { y: [0, -4, 0] } : {}}
        transition={{ duration: 2.5 + index * 0.3, repeat: Infinity, ease: "easeInOut" }}
      >
        <StarIcon isRevealed={isRevealed} size={28} />
      </motion.div>
      <span style={{
        fontFamily: "'Dancing Script', cursive",
        fontSize: "0.7rem",
        opacity: 0.6,
        letterSpacing: "0.03em",
      }}>
        {isRevealed ? "read ✓" : `#${note.id}`}
      </span>
    </motion.button>
  );
}

/* ─── Desktop star (absolute positioned) ─── */
function DesktopStar({ note, isRevealed, isActive, onClick, index }) {
  return (
    <motion.button
      onClick={onClick}
      style={{
        position: "absolute",
        left: note.x,
        top: note.y,
        transform: "translate(-50%, -50%)",
        background: "none",
        border: "none",
        padding: "12px",
        cursor: "pointer",
        color: isRevealed ? "var(--accent-gold)" : "rgba(196,160,255,0.65)",
      }}
      initial={{ opacity: 0, scale: 0 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.4 }}
      whileTap={{ scale: 0.85 }}
      animate={!isRevealed ? { y: [0, -8, 0], opacity: [0.6, 1, 0.6] } : {}}
      transition={{
        duration: 0.5,
        delay: 0.1 * index,
        type: "spring",
        stiffness: 200,
        y: { repeat: isRevealed ? 0 : Infinity, duration: 3 + index * 0.5, ease: "easeInOut" },
        opacity: { repeat: isRevealed ? 0 : Infinity, duration: 3 + index * 0.5, ease: "easeInOut" },
      }}
      aria-label={`Star note ${note.id}`}
    >
      <div style={{ position: "relative" }}>
        <StarIcon isRevealed={isRevealed} size={30} />
        <div style={{
          position: "absolute",
          inset: 0,
          borderRadius: "50%",
          filter: "blur(10px)",
          background: isRevealed ? "rgba(255,215,0,0.4)" : "rgba(196,160,255,0.2)",
        }} />
        {!isRevealed && (
          <motion.div
            style={{
              position: "absolute",
              inset: -8,
              borderRadius: "50%",
              border: "1px solid rgba(196,160,255,0.25)",
            }}
            animate={{ scale: [1, 1.9], opacity: [0.5, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: index * 0.35 }}
          />
        )}
      </div>
    </motion.button>
  );
}

export default function LoveNotes() {
  const [revealedNotes, setRevealedNotes] = useState(new Set());
  const [activeNote, setActiveNote] = useState(null);
  const [showCelebration, setShowCelebration] = useState(false);
  const noteCardRef = useRef(null);

  const toggleNote = useCallback(
    (id) => {
      const newRevealed = new Set(revealedNotes);
      if (activeNote === id) {
        setActiveNote(null);
      } else {
        newRevealed.add(id);
        setRevealedNotes(newRevealed);
        setActiveNote(id);
        // Scroll to note card after short delay (let it render first)
        setTimeout(() => {
          noteCardRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });
        }, 120);
        // Trigger celebration when all found
        if (newRevealed.size === loveNotes.length && !showCelebration) {
          setTimeout(() => setShowCelebration(true), 500);
        }
      }
    },
    [revealedNotes, activeNote, showCelebration]
  );

  const activeNoteData = loveNotes.find((n) => n.id === activeNote);

  return (
    <section id="love-notes" style={{ position: "relative", paddingTop: "clamp(3rem,8vw,6rem)", paddingBottom: "clamp(3rem,8vw,6rem)" }}>
      <div className="section-container">

        {/* Header */}
        <motion.p
          style={{ fontFamily: "'Dancing Script',cursive", color: "var(--accent-secondary)", fontSize: "clamp(1.1rem,4vw,1.4rem)", textAlign: "center", marginBottom: 8 }}
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
        >
          Secrets in the Stars
        </motion.p>

        <motion.h2
          style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(1.8rem,6vw,3.2rem)", fontWeight: 800, textAlign: "center", marginBottom: 12, background: "linear-gradient(135deg,#c4a0ff,#ff8ec4,#7eb8ff)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }}
        >
          Hidden Star Notes
        </motion.h2>

        <motion.p
          style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(0.95rem,3vw,1.15rem)", fontStyle: "italic", color: "rgba(240,230,255,0.65)", textAlign: "center", maxWidth: 440, margin: "0 auto 24px" }}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.4 }}
        >
          Tap the glowing stars to discover hidden thoughts written just for you.
        </motion.p>

        {/* Progress */}
        <motion.div
          style={{ textAlign: "center", marginBottom: "clamp(1.5rem,4vw,3rem)" }}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.6 }}
        >
          <span style={{ fontFamily: "'Dancing Script',cursive", color: "var(--accent-primary)", fontSize: "clamp(0.95rem,3vw,1.1rem)" }}>
            {revealedNotes.size} / {loveNotes.length} stars discovered
          </span>
          <div style={{ maxWidth: 180, margin: "10px auto 0", height: 3, borderRadius: 2, background: "rgba(196,160,255,0.12)", overflow: "hidden" }}>
            <motion.div
              style={{ height: "100%", background: "linear-gradient(90deg,#c4a0ff,#ff8ec4)", borderRadius: 2 }}
              animate={{ width: `${(revealedNotes.size / loveNotes.length) * 100}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          </div>
        </motion.div>

        {/* ── MOBILE: tap-friendly grid ── */}
        <div className="stars-mobile">
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "clamp(8px,2vw,14px)",
            marginBottom: "clamp(1.5rem,4vw,2.5rem)",
          }}>
            {loveNotes.map((note, i) => (
              <MobileStar
                key={note.id}
                note={note}
                index={i}
                isRevealed={revealedNotes.has(note.id)}
                isActive={activeNote === note.id}
                onClick={() => toggleNote(note.id)}
              />
            ))}
          </div>
        </div>

        {/* ── DESKTOP: absolute starfield ── */}
        <div className="stars-desktop" style={{ position: "relative", width: "100%", height: 480, marginBottom: "2rem" }}>
          {loveNotes.map((note, i) => (
            <DesktopStar
              key={note.id}
              note={note}
              index={i}
              isRevealed={revealedNotes.has(note.id)}
              isActive={activeNote === note.id}
              onClick={() => toggleNote(note.id)}
            />
          ))}
        </div>

        {/* ── Revealed note card ── */}
        <div ref={noteCardRef} style={{ minHeight: activeNote ? "auto" : 0 }}>
          <AnimatePresence mode="wait">
            {activeNoteData && (
              <motion.div
                key={activeNote}
                initial={{ opacity: 0, y: 24, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -16, scale: 0.95 }}
                transition={{ duration: 0.4, type: "spring", stiffness: 180, damping: 20 }}
                style={{
                  background: "rgba(255,255,255,0.035)",
                  backdropFilter: "blur(20px)",
                  WebkitBackdropFilter: "blur(20px)",
                  border: "1px solid rgba(255,215,0,0.18)",
                  borderRadius: "clamp(16px,3vw,24px)",
                  padding: "clamp(20px,5vw,40px)",
                  textAlign: "center",
                  boxShadow: "0 0 60px rgba(255,215,0,0.1), 0 0 120px rgba(196,160,255,0.08)",
                  maxWidth: 560,
                  margin: "0 auto",
                  position: "relative",
                }}
              >
                <motion.span
                  style={{ fontSize: "clamp(1.2rem,4vw,1.6rem)", display: "block", marginBottom: 14 }}
                  animate={{ rotate: [0, -8, 8, 0] }}
                  transition={{ duration: 0.7 }}
                >
                  ✨
                </motion.span>
                <p style={{
                  fontFamily: "'Cormorant Garamond',serif",
                  fontSize: "clamp(1.05rem,3.5vw,1.4rem)",
                  fontStyle: "italic",
                  color: "rgba(240,230,255,0.95)",
                  lineHeight: 1.65,
                  margin: 0,
                }}>
                  &ldquo;{activeNoteData.message}&rdquo;
                </p>
                <button
                  onClick={() => setActiveNote(null)}
                  style={{
                    marginTop: 18,
                    fontFamily: "'Dancing Script',cursive",
                    fontSize: "0.85rem",
                    color: "rgba(196,160,255,0.45)",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    minHeight: 36,
                    padding: "4px 12px",
                  }}
                >
                  close ✕
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ── All-found celebration ── */}
        <AnimatePresence>
          {showCelebration && (
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
              style={{
                position: "relative",
                background: "rgba(255,255,255,0.03)",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
                border: "1px solid rgba(196,160,255,0.35)",
                borderRadius: "clamp(16px,3vw,24px)",
                padding: "clamp(24px,5vw,40px)",
                textAlign: "center",
                maxWidth: 480,
                margin: "clamp(1.5rem,4vw,2.5rem) auto 0",
                overflow: "hidden",
                boxShadow: "0 0 80px rgba(196,160,255,0.15), 0 0 40px rgba(255,142,196,0.08)",
              }}
            >
              <CelebrationBurst />
              <motion.div
                style={{ fontSize: "clamp(1.8rem,5vw,2.5rem)", marginBottom: 12 }}
                animate={{ scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] }}
                transition={{ duration: 1, repeat: Infinity, repeatDelay: 2 }}
              >
                🌟
              </motion.div>
              <h3 style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: "clamp(1.2rem,4vw,1.7rem)",
                fontWeight: 700,
                background: "linear-gradient(135deg,#c4a0ff,#ff8ec4)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                marginBottom: 10,
              }}>
                You found them all 🎉
              </h3>
              <p style={{ fontFamily: "'Dancing Script',cursive", fontSize: "clamp(0.95rem,3vw,1.1rem)", color: "rgba(240,230,255,0.75)" }}>
                See? Good things happen to curious people. 😏
              </p>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
