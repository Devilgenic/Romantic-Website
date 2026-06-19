"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const cards = [
  {
    id: 0,
    emoji: "🌟",
    frontTitle: "No Matter How We Met",
    frontSub: "click to read ✨",
    backLines: [
      "I will always be with you.",
      "Distance, time, silence —",
      "none of it changes a thing.",
      "You found your way into my world,",
      "and I'm not letting go of that.",
    ],
    gradient: "linear-gradient(135deg, rgba(196,160,255,0.22), rgba(196,160,255,0.06))",
    border: "rgba(196,160,255,0.45)",
    glow: "rgba(196,160,255,0.35)",
    shimmer: "#c4a0ff",
    tagline: "Always & Forever",
  },
  {
    id: 1,
    emoji: "💜",
    frontTitle: "Don't Ever Feel Guilty",
    frontSub: "tap to feel better ✨",
    backLines: [
      "I have never misjudged you.",
      "Not once. Not ever.",
      "The way I see you —",
      "is with nothing but warmth",
      "and complete trust.",
    ],
    gradient: "linear-gradient(135deg, rgba(255,142,196,0.22), rgba(255,142,196,0.06))",
    border: "rgba(255,142,196,0.45)",
    glow: "rgba(255,142,196,0.35)",
    shimmer: "#ff8ec4",
    tagline: "You're Safe With Me",
  },
  {
    id: 2,
    emoji: "🤝",
    frontTitle: "Whatever It Takes",
    frontSub: "open this one too ✨",
    backLines: [
      "I will cherish your friendship.",
      "Every laugh, every quiet moment,",
      "every time you trusted me —",
      "I hold all of it gently,",
      "like something truly precious.",
    ],
    gradient: "linear-gradient(135deg, rgba(126,184,255,0.22), rgba(126,184,255,0.06))",
    border: "rgba(126,184,255,0.45)",
    glow: "rgba(126,184,255,0.35)",
    shimmer: "#7eb8ff",
    tagline: "Cherished, Always",
  },
];

function SparkleParticles({ color }) {
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden", borderRadius: "inherit" }}>
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          style={{
            position: "absolute",
            width: 4,
            height: 4,
            borderRadius: "50%",
            background: color,
            left: `${10 + i * 12}%`,
            top: `${20 + (i % 3) * 25}%`,
          }}
          animate={{
            y: [-8, -20, -8],
            opacity: [0, 1, 0],
            scale: [0, 1.5, 0],
          }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            delay: i * 0.25,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

function Card({ card, index }) {
  const [flipped, setFlipped] = useState(false);
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      style={{ perspective: 1000, cursor: "pointer" }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, delay: index * 0.2, type: "spring", stiffness: 100 }}
      onClick={() => setFlipped(!flipped)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Outer glow ring on hover */}
      <motion.div
        style={{
          position: "absolute",
          inset: -3,
          borderRadius: 26,
          background: card.gradient,
          filter: "blur(14px)",
          zIndex: -1,
          opacity: 0,
        }}
        animate={{ opacity: hovered || flipped ? 1 : 0 }}
        transition={{ duration: 0.4 }}
      />

      <motion.div
        style={{
          position: "relative",
          width: "100%",
          minHeight: 320,
          transformStyle: "preserve-3d",
          transition: "transform 0.7s cubic-bezier(0.4, 0, 0.2, 1)",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* ---- FRONT ---- */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            background: card.gradient,
            border: `1px solid ${card.border}`,
            borderRadius: 24,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "40px 28px",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            boxShadow: `0 8px 40px ${card.glow}`,
            overflow: "hidden",
          }}
        >
          {hovered && <SparkleParticles color={card.shimmer} />}

          {/* Shimmer sweep on hover */}
          <motion.div
            style={{
              position: "absolute",
              inset: 0,
              background: `linear-gradient(105deg, transparent 30%, ${card.shimmer}18 50%, transparent 70%)`,
              backgroundSize: "200% 100%",
              borderRadius: "inherit",
            }}
            animate={hovered ? { backgroundPosition: ["200% 0", "-200% 0"] } : {}}
            transition={{ duration: 1.2, repeat: hovered ? Infinity : 0, ease: "linear" }}
          />

          {/* Emoji */}
          <motion.div
            style={{ fontSize: "3.2rem", marginBottom: 16, zIndex: 1 }}
            animate={hovered ? { scale: [1, 1.2, 1], rotate: [0, -8, 8, 0] } : { scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            {card.emoji}
          </motion.div>

          {/* Title */}
          <h3
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "1.35rem",
              fontWeight: 700,
              color: "rgba(240,230,255,0.95)",
              textAlign: "center",
              lineHeight: 1.35,
              marginBottom: 14,
              zIndex: 1,
            }}
          >
            {card.frontTitle}
          </h3>

          {/* Divider line */}
          <motion.div
            style={{
              width: 50,
              height: 1.5,
              background: card.border,
              borderRadius: 2,
              marginBottom: 14,
              zIndex: 1,
            }}
            animate={hovered ? { width: 80 } : { width: 50 }}
            transition={{ duration: 0.3 }}
          />

          {/* Sub hint */}
          <motion.p
            style={{
              fontFamily: "'Dancing Script', cursive",
              fontSize: "1rem",
              color: `${card.shimmer}`,
              zIndex: 1,
              opacity: 0.85,
            }}
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {card.frontSub}
          </motion.p>

          {/* Corner decorations */}
          <div style={{ position: "absolute", top: 14, left: 14, width: 20, height: 20, borderTop: `2px solid ${card.border}`, borderLeft: `2px solid ${card.border}`, borderRadius: "4px 0 0 0" }} />
          <div style={{ position: "absolute", top: 14, right: 14, width: 20, height: 20, borderTop: `2px solid ${card.border}`, borderRight: `2px solid ${card.border}`, borderRadius: "0 4px 0 0" }} />
          <div style={{ position: "absolute", bottom: 14, left: 14, width: 20, height: 20, borderBottom: `2px solid ${card.border}`, borderLeft: `2px solid ${card.border}`, borderRadius: "0 0 0 4px" }} />
          <div style={{ position: "absolute", bottom: 14, right: 14, width: 20, height: 20, borderBottom: `2px solid ${card.border}`, borderRight: `2px solid ${card.border}`, borderRadius: "0 0 4px 0" }} />
        </div>

        {/* ---- BACK ---- */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            background: `linear-gradient(160deg, ${card.shimmer}18, rgba(10,10,18,0.95))`,
            border: `1px solid ${card.border}`,
            borderRadius: 24,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "40px 28px",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            boxShadow: `0 8px 60px ${card.glow}, inset 0 0 40px ${card.shimmer}08`,
            overflow: "hidden",
          }}
        >
          {/* Back glow orb */}
          <div
            style={{
              position: "absolute",
              width: 140,
              height: 140,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${card.shimmer}25, transparent 70%)`,
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              filter: "blur(20px)",
              pointerEvents: "none",
            }}
          />

          {/* Lines appear one by one */}
          <div style={{ textAlign: "center", zIndex: 1 }}>
            {card.backLines.map((line, i) => (
              <motion.p
                key={i}
                style={{
                  fontFamily: i === 0 ? "'Playfair Display', serif" : "'Dancing Script', cursive",
                  fontSize: i === 0 ? "1.3rem" : "1.1rem",
                  fontWeight: i === 0 ? 700 : 400,
                  color: i === 0 ? "rgba(240,230,255,1)" : "rgba(240,230,255,0.8)",
                  marginBottom: i === 0 ? 18 : 6,
                  lineHeight: 1.5,
                }}
                initial={{ opacity: 0, y: 12 }}
                animate={flipped ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.12 }}
              >
                {line}
              </motion.p>
            ))}

            {/* Tagline */}
            <motion.div
              style={{
                marginTop: 20,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
              }}
              initial={{ opacity: 0 }}
              animate={flipped ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
            >
              <div style={{ height: 1, width: 28, background: card.border }} />
              <span
                style={{
                  fontFamily: "'Dancing Script', cursive",
                  fontSize: "0.95rem",
                  color: card.shimmer,
                  opacity: 0.9,
                }}
              >
                {card.tagline}
              </span>
              <div style={{ height: 1, width: 28, background: card.border }} />
            </motion.div>
          </div>

          {/* Flip back hint */}
          <motion.p
            style={{
              position: "absolute",
              bottom: 16,
              fontFamily: "'Dancing Script', cursive",
              fontSize: "0.8rem",
              color: "rgba(240,230,255,0.35)",
            }}
            animate={flipped ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 1.2 }}
          >
            tap to flip back
          </motion.p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function FriendshipCards() {
  const [allFlipped, setAllFlipped] = useState(false);

  return (
    <section
      id="friendship-cards"
      className="relative py-32 md:py-40"
    >
      {/* Ambient background glow */}
      <div
        style={{
          position: "absolute",
          top: "30%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "600px",
          height: "400px",
          background: "radial-gradient(ellipse, rgba(196,160,255,0.06) 0%, transparent 70%)",
          filter: "blur(40px)",
          pointerEvents: "none",
        }}
      />

      <div className="section-container">
        {/* Section header */}
        <motion.div
          style={{ textAlign: "center", marginBottom: "16px" }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
        >
          <p
            style={{
              fontFamily: "'Dancing Script', cursive",
              fontSize: "1.3rem",
              color: "var(--accent-secondary)",
              marginBottom: 8,
            }}
          >
            From My Heart
          </p>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontWeight: 800,
              background: "linear-gradient(135deg, #c4a0ff 0%, #ff8ec4 50%, #7eb8ff 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              marginBottom: 14,
            }}
          >
            Things I Need You To Know
          </h2>
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "1.1rem",
              fontStyle: "italic",
              color: "rgba(240,230,255,0.6)",
              maxWidth: 480,
              margin: "0 auto",
            }}
          >
            Tap each card to read what&apos;s inside — I mean every word.
          </p>

          {/* Decorative line */}
          <motion.div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
              marginTop: 24,
            }}
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.3 }}
          >
            <div style={{ height: 1, width: 60, background: "linear-gradient(to right, transparent, rgba(196,160,255,0.5))" }} />
            <motion.span
              style={{ fontSize: "1.1rem" }}
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              💌
            </motion.span>
            <div style={{ height: 1, width: 60, background: "linear-gradient(to left, transparent, rgba(196,160,255,0.5))" }} />
          </motion.div>
        </motion.div>

        {/* Cards grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "28px",
            marginTop: "52px",
            maxWidth: "960px",
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          {cards.map((card, i) => (
            <Card key={card.id} card={card} index={i} />
          ))}
        </div>

        {/* Bottom note */}
        <motion.div
          style={{ textAlign: "center", marginTop: "56px" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div
            style={{
              display: "inline-block",
              padding: "18px 36px",
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(196,160,255,0.2)",
              borderRadius: 16,
              backdropFilter: "blur(12px)",
            }}
          >
            <p
              style={{
                fontFamily: "'Dancing Script', cursive",
                fontSize: "1.25rem",
                color: "rgba(240,230,255,0.75)",
                marginBottom: 6,
              }}
            >
              &ldquo;I chose to be in your life, every single day.&rdquo;
            </p>
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "0.9rem",
                fontStyle: "italic",
                color: "rgba(196,160,255,0.5)",
              }}
            >
              — not because I have to, but because I want to
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
