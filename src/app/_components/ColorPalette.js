"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

// ==========================================
// CUSTOMIZATION: Edit these colors and descriptions to match her personality
// ==========================================
const colorTraits = [
  {
    color: "#c4a0ff",
    name: "Lavender Dreams",
    trait: "Your Imagination",
    description:
      "Like lavender fields stretching to the horizon, your imagination knows no bounds. You dream in colors most people can't even name.",
    glow: "rgba(196, 160, 255, 0.4)",
  },
  {
    color: "#ff8ec4",
    name: "Rose Quartz",
    trait: "Your Love",
    description:
      "Warm, unconditional, and healing — like the soft glow of rose quartz, your love has the power to make everything around you bloom.",
    glow: "rgba(255, 142, 196, 0.4)",
  },
  {
    color: "#7eb8ff",
    name: "Cerulean Sky",
    trait: "Your Calm",
    description:
      "Even in storms, you carry a sky within you. Your calm is a gentle blue that brings peace to every chaotic canvas life paints.",
    glow: "rgba(126, 184, 255, 0.4)",
  },
  {
    color: "#ffd700",
    name: "Golden Hour",
    trait: "Your Energy",
    description:
      "You're the golden hour — that magical moment when everything glows with warmth. Your energy lights up every room you walk into.",
    glow: "rgba(255, 215, 0, 0.4)",
  },
  {
    color: "#ff7b54",
    name: "Sunset Coral",
    trait: "Your Courage",
    description:
      "Bold and breathtaking, like a coral sunset before the stars appear. Your courage to create, to feel, to be yourself — it inspires me every day.",
    glow: "rgba(255, 123, 84, 0.4)",
  },
  {
    color: "#a0ffc8",
    name: "Mint Breeze",
    trait: "Your Freshness",
    description:
      "You bring fresh perspectives to everything. Like a mint breeze on a warm day, you make life feel new, exciting, and full of possibility.",
    glow: "rgba(160, 255, 200, 0.4)",
  },
];

export default function ColorPalette() {
  const [activeColor, setActiveColor] = useState(null);

  return (
    <section id="colors" className="relative py-32 md:py-40">
      <div className="section-container">
        <motion.p
          className="font-handwritten text-accent-secondary text-xl md:text-2xl mb-4 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          Your Spectrum
        </motion.p>

        <motion.h2
          className="font-heading text-3xl md:text-5xl font-bold mb-6 text-center text-gradient"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          The Color Palette of You
        </motion.h2>

        <motion.p
          className="font-elegant text-text-secondary text-lg md:text-xl italic text-center max-w-lg mx-auto mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Click each color to discover what it says about you.
        </motion.p>

        {/* Color swatches */}
        <motion.div
          className="flex flex-wrap justify-center gap-5 md:gap-8 mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {colorTraits.map((item, index) => (
            <motion.button
              key={item.name}
              className={`color-swatch ${
                activeColor === index ? "active" : ""
              }`}
              style={{
                backgroundColor: item.color,
                color: item.color,
              }}
              onClick={() =>
                setActiveColor(activeColor === index ? null : index)
              }
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: 0.1 * index,
                type: "spring",
                stiffness: 200,
              }}
              aria-label={`${item.name} - ${item.trait}`}
            />
          ))}
        </motion.div>

        {/* Description card */}
        <AnimatePresence mode="wait">
          {activeColor !== null && (
            <motion.div
              key={activeColor}
              className="glass-card max-w-xl mx-auto p-8 md:p-10 text-center"
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              style={{
                boxShadow: `0 0 60px ${colorTraits[activeColor].glow}`,
                borderColor: `${colorTraits[activeColor].color}30`,
              }}
            >
              <div
                className="w-6 h-6 rounded-full mx-auto mb-4"
                style={{ backgroundColor: colorTraits[activeColor].color }}
              />
              <h3
                className="font-heading text-2xl md:text-3xl font-semibold mb-2"
                style={{ color: colorTraits[activeColor].color }}
              >
                {colorTraits[activeColor].name}
              </h3>
              <p className="font-handwritten text-lg text-text-secondary mb-4">
                {colorTraits[activeColor].trait}
              </p>
              <p className="font-elegant text-text-secondary text-lg md:text-xl leading-relaxed">
                {colorTraits[activeColor].description}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
