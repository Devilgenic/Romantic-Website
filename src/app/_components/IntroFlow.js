"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Cute teddy bear SVG component
function TeddyBear({ expression = "happy", wiggle = false }) {
  return (
    <motion.div
      style={{ display: "inline-block", userSelect: "none" }}
      animate={wiggle ? { rotate: [-5, 5, -5, 5, 0] } : {}}
      transition={{ duration: 0.5, repeat: wiggle ? Infinity : 0 }}
    >
      <svg
        width="160"
        height="170"
        viewBox="0 0 160 170"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Body */}
        <ellipse cx="80" cy="115" rx="42" ry="45" fill="#d4a574" />
        {/* Tummy */}
        <ellipse cx="80" cy="118" rx="24" ry="28" fill="#e8c49a" />

        {/* Left arm */}
        <ellipse
          cx="38"
          cy="112"
          rx="14"
          ry="22"
          fill="#d4a574"
          transform="rotate(-20 38 112)"
        />
        {/* Right arm */}
        <ellipse
          cx="122"
          cy="112"
          rx="14"
          ry="22"
          fill="#d4a574"
          transform="rotate(20 122 112)"
        />

        {/* Left leg */}
        <ellipse
          cx="60"
          cy="152"
          rx="13"
          ry="18"
          fill="#d4a574"
          transform="rotate(-10 60 152)"
        />
        {/* Right leg */}
        <ellipse
          cx="100"
          cy="152"
          rx="13"
          ry="18"
          fill="#d4a574"
          transform="rotate(10 100 152)"
        />

        {/* Head */}
        <circle cx="80" cy="66" r="42" fill="#d4a574" />
        {/* Face area */}
        <ellipse cx="80" cy="72" rx="26" ry="22" fill="#e8c49a" />

        {/* Ears */}
        <circle cx="43" cy="34" r="16" fill="#d4a574" />
        <circle cx="117" cy="34" r="16" fill="#d4a574" />
        <circle cx="43" cy="34" r="9" fill="#c48a8a" />
        <circle cx="117" cy="34" r="9" fill="#c48a8a" />

        {/* Eyes */}
        <circle cx="67" cy="62" r="6" fill="#3d2c1e" />
        <circle cx="93" cy="62" r="6" fill="#3d2c1e" />
        {/* Eye shine */}
        <circle cx="69" cy="60" r="2" fill="white" />
        <circle cx="95" cy="60" r="2" fill="white" />

        {/* Nose */}
        <ellipse cx="80" cy="73" rx="5" ry="4" fill="#3d2c1e" />

        {/* Mouth - changes per expression */}
        {expression === "happy" && (
          <path
            d="M70 80 Q80 90 90 80"
            stroke="#3d2c1e"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
        )}
        {expression === "pleading" && (
          <>
            <path
              d="M68 80 Q80 88 92 80"
              stroke="#3d2c1e"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />
            {/* Teardrop */}
            <ellipse cx="63" cy="68" rx="3" ry="4" fill="#7eb8ff" opacity="0.8" />
          </>
        )}
        {expression === "excited" && (
          <path
            d="M68 78 Q80 92 92 78"
            stroke="#3d2c1e"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
        )}

        {/* Bow tie */}
        <path d="M68 126 L58 120 L68 114 Z" fill="#c4a0ff" />
        <path d="M92 126 L102 120 L92 114 Z" fill="#c4a0ff" />
        <circle cx="80" cy="120" r="5" fill="#ff8ec4" />

        {/* Small heart on tummy */}
        <path
          d="M76 110 C76 107 72 107 72 110 C72 113 76 117 76 117 C76 117 80 113 80 110 C80 107 76 107 76 110 Z"
          fill="#ff8ec4"
          opacity="0.7"
        />
      </svg>
    </motion.div>
  );
}

// Floating hearts
function FloatingHearts() {
  const hearts = ["❤️", "💜", "💕", "✨", "🌸"];
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          style={{
            position: "absolute",
            left: `${8 + (i * 8) % 90}%`,
            fontSize: `${14 + (i % 3) * 6}px`,
            opacity: 0.4,
          }}
          initial={{ y: "110vh" }}
          animate={{ y: "-10vh" }}
          transition={{
            duration: 6 + (i % 4) * 2,
            repeat: Infinity,
            delay: (i * 0.8) % 5,
            ease: "linear",
          }}
        >
          {hearts[i % hearts.length]}
        </motion.div>
      ))}
    </div>
  );
}

// Retro button style matching the TikTok aesthetic
function RetroButton({ onClick, children, variant = "primary" }) {
  const baseStyle = {
    padding: "10px 28px",
    borderRadius: "6px",
    fontFamily: "'Dancing Script', cursive",
    fontSize: "1.3rem",
    fontWeight: "600",
    cursor: "pointer",
    border: "2px solid",
    transition: "all 0.2s ease",
    letterSpacing: "0.5px",
    position: "relative",
    overflow: "hidden",
  };

  const styles = {
    primary: {
      ...baseStyle,
      background: "linear-gradient(135deg, rgba(196,160,255,0.25), rgba(255,142,196,0.25))",
      borderColor: "rgba(196,160,255,0.6)",
      color: "var(--foreground)",
      boxShadow: "0 0 20px rgba(196,160,255,0.2), 2px 2px 0 rgba(196,160,255,0.3)",
    },
    secondary: {
      ...baseStyle,
      background: "rgba(255,255,255,0.05)",
      borderColor: "rgba(255,255,255,0.25)",
      color: "rgba(240,230,255,0.7)",
      boxShadow: "2px 2px 0 rgba(255,255,255,0.1)",
    },
    yes: {
      ...baseStyle,
      background: "linear-gradient(135deg, rgba(196,160,255,0.3), rgba(255,142,196,0.3))",
      borderColor: "rgba(255,142,196,0.7)",
      color: "var(--foreground)",
      boxShadow: "0 0 20px rgba(255,142,196,0.25), 2px 2px 0 rgba(255,142,196,0.3)",
    },
    no: {
      ...baseStyle,
      background: "rgba(255,255,255,0.05)",
      borderColor: "rgba(255,255,255,0.2)",
      color: "rgba(240,230,255,0.6)",
      boxShadow: "2px 2px 0 rgba(255,255,255,0.08)",
    },
  };

  return (
    <motion.button
      onClick={onClick}
      style={styles[variant]}
      whileHover={{ scale: 1.06, y: -2 }}
      whileTap={{ scale: 0.97 }}
    >
      {children}
    </motion.button>
  );
}

export default function IntroFlow({ onComplete }) {
  const [step, setStep] = useState(0); // 0 = what?, 1 = yes/no, 2 = please say, done = -1
  const [noCount, setNoCount] = useState(0);

  const handleNo = () => {
    setNoCount((c) => c + 1);
    setStep(2);
  };

  const handleYes = () => {
    setStep(3);
    setTimeout(() => {
      onComplete();
    }, 1200);
  };

  const handleFine = () => {
    setStep(3);
    setTimeout(() => {
      onComplete();
    }, 1200);
  };

  const containerStyle = {
    position: "fixed",
    inset: 0,
    zIndex: 9999,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "var(--background)",
    overflow: "hidden",
  };

  // Plaid-like soft background texture
  const bgStyle = {
    position: "absolute",
    inset: 0,
    backgroundImage: `
      repeating-linear-gradient(0deg, transparent, transparent 38px, rgba(196,160,255,0.04) 38px, rgba(196,160,255,0.04) 40px),
      repeating-linear-gradient(90deg, transparent, transparent 38px, rgba(255,142,196,0.04) 38px, rgba(255,142,196,0.04) 40px)
    `,
  };

  const cardStyle = {
    position: "relative",
    maxWidth: "380px",
    width: "90%",
    background: "rgba(255,255,255,0.04)",
    backdropFilter: "blur(20px)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "28px",
    padding: "40px 32px 36px",
    textAlign: "center",
    boxShadow: "0 0 60px rgba(196,160,255,0.12), 0 20px 60px rgba(0,0,0,0.4)",
  };

  // Flower decoration SVG
  const FlowerDecor = () => (
    <div style={{ position: "absolute", top: -16, right: -10, opacity: 0.85 }}>
      <svg width="70" height="70" viewBox="0 0 70 70">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
          <ellipse
            key={i}
            cx="35" cy="35" rx="8" ry="18"
            fill={i % 2 === 0 ? "#ffb3d1" : "#e8a0c0"}
            transform={`rotate(${deg} 35 35)`}
            opacity="0.8"
          />
        ))}
        <circle cx="35" cy="35" r="10" fill="#ffd700" />
        <circle cx="35" cy="35" r="6" fill="#ffec80" />
      </svg>
    </div>
  );

  return (
    <AnimatePresence>
      {step !== -1 && (
        <motion.div
          style={containerStyle}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div style={bgStyle} />
          <FloatingHearts />

          <AnimatePresence mode="wait">
            {/* STEP 0: I made something for you */}
            {step === 0 && (
              <motion.div
                key="step0"
                style={cardStyle}
                initial={{ opacity: 0, scale: 0.85, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -20 }}
                transition={{ duration: 0.6, type: "spring", stiffness: 120 }}
              >
                <FlowerDecor />

                {/* Corner dots like the TikTok style */}
                <div style={{ position: "absolute", top: 12, left: 16, display: "flex", gap: 5 }}>
                  {["#ff5f57","#febc2e","#28c840"].map((c, i) => (
                    <div key={i} style={{ width: 10, height: 10, borderRadius: "50%", background: c, opacity: 0.7 }} />
                  ))}
                </div>

                <motion.p
                  style={{
                    fontFamily: "'Dancing Script', cursive",
                    fontSize: "1.9rem",
                    color: "var(--accent-secondary)",
                    marginBottom: "6px",
                    lineHeight: 1.3,
                  }}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                >
                  I have something
                  <br />for you
                </motion.p>

                <motion.div
                  style={{ margin: "18px 0 22px" }}
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5, duration: 0.5, type: "spring" }}
                >
                  <TeddyBear expression="happy" wiggle={true} />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                >
                  <RetroButton onClick={() => setStep(1)} variant="primary">
                    what? 🎀
                  </RetroButton>
                </motion.div>
              </motion.div>
            )}

            {/* STEP 1: Will you see it? */}
            {step === 1 && (
              <motion.div
                key="step1"
                style={cardStyle}
                initial={{ opacity: 0, scale: 0.85, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -20 }}
                transition={{ duration: 0.6, type: "spring", stiffness: 120 }}
              >
                <FlowerDecor />

                <div style={{ position: "absolute", top: 12, left: 16, display: "flex", gap: 5 }}>
                  {["#ff5f57","#febc2e","#28c840"].map((c, i) => (
                    <div key={i} style={{ width: 10, height: 10, borderRadius: "50%", background: c, opacity: 0.7 }} />
                  ))}
                </div>

                <motion.p
                  style={{
                    fontFamily: "'Dancing Script', cursive",
                    fontSize: "2rem",
                    color: "var(--accent-secondary)",
                    marginBottom: "6px",
                    lineHeight: 1.3,
                  }}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                >
                  Will you see it?
                </motion.p>

                <motion.div
                  style={{ margin: "14px 0 24px" }}
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4, duration: 0.5, type: "spring" }}
                >
                  <TeddyBear expression="pleading" />
                </motion.div>

                <motion.div
                  style={{ display: "flex", gap: "16px", justifyContent: "center" }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                >
                  <RetroButton onClick={handleYes} variant="yes">
                    yes ✨
                  </RetroButton>
                  <RetroButton onClick={handleNo} variant="no">
                    no
                  </RetroButton>
                </motion.div>
              </motion.div>
            )}

            {/* STEP 2: Please say yes */}
            {step === 2 && (
              <motion.div
                key="step2"
                style={cardStyle}
                initial={{ opacity: 0, scale: 0.85, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -20 }}
                transition={{ duration: 0.6, type: "spring", stiffness: 120 }}
              >
                <FlowerDecor />

                <div style={{ position: "absolute", top: 12, left: 16, display: "flex", gap: 5 }}>
                  {["#ff5f57","#febc2e","#28c840"].map((c, i) => (
                    <div key={i} style={{ width: 10, height: 10, borderRadius: "50%", background: c, opacity: 0.7 }} />
                  ))}
                </div>

                <motion.p
                  style={{
                    fontFamily: "'Dancing Script', cursive",
                    fontSize: "2rem",
                    color: "var(--accent-secondary)",
                    marginBottom: "4px",
                    lineHeight: 1.3,
                  }}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                >
                  please say
                </motion.p>

                <motion.p
                  style={{
                    fontFamily: "'Dancing Script', cursive",
                    fontSize: "3rem",
                    color: "var(--accent-primary)",
                    marginBottom: "8px",
                    lineHeight: 1,
                  }}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4, duration: 0.5, type: "spring" }}
                >
                  yes! 🥺
                </motion.p>

                <motion.div
                  style={{ margin: "8px 0 20px" }}
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5, duration: 0.5, type: "spring" }}
                >
                  <TeddyBear expression="pleading" wiggle={true} />
                </motion.div>

                {noCount < 3 ? (
                  <motion.div
                    style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7, duration: 0.5 }}
                  >
                    <RetroButton onClick={handleYes} variant="yes">
                      yes! ✨
                    </RetroButton>
                    <RetroButton onClick={handleFine} variant="no">
                      fine 🙄
                    </RetroButton>
                  </motion.div>
                ) : (
                  <motion.div
                    style={{ display: "flex", gap: "14px", justifyContent: "center" }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7, duration: 0.5 }}
                  >
                    <RetroButton onClick={handleYes} variant="yes">
                      okay okay yes ✨
                    </RetroButton>
                  </motion.div>
                )}

                {noCount > 1 && (
                  <motion.p
                    style={{
                      fontFamily: "'Dancing Script', cursive",
                      fontSize: "0.9rem",
                      color: "rgba(240,230,255,0.5)",
                      marginTop: "14px",
                    }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.9 }}
                  >
                    i made this just for you 🥺
                  </motion.p>
                )}
              </motion.div>
            )}

            {/* STEP 3: Transition */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, scale: 1.2 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                style={{ textAlign: "center" }}
              >
                <motion.div
                  animate={{ scale: [1, 1.3, 1], rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 0.8, repeat: 1 }}
                  style={{ fontSize: "5rem", marginBottom: "16px" }}
                >
                  🎀
                </motion.div>
                <motion.p
                  style={{
                    fontFamily: "'Dancing Script', cursive",
                    fontSize: "2rem",
                    color: "var(--accent-secondary)",
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  Here you go! ✨
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
