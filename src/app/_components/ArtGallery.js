"use client";

import { motion } from "framer-motion";

// ==========================================
// CUSTOMIZATION: Replace these placeholders with her actual artwork
// Add images to /public/artwork/ directory and update the src paths below
// ==========================================
const artworks = [
  {
    title: "Her First Masterpiece",
    description: "A piece that speaks to the soul",
    color: "from-purple-600/30 to-pink-600/30",
    accent: "#c4a0ff",
    size: "large", // large, medium, small
  },
  {
    title: "Colors of Emotion",
    description: "Where feelings meet the canvas",
    color: "from-pink-600/30 to-rose-600/30",
    accent: "#ff8ec4",
    size: "medium",
  },
  {
    title: "Abstract Dreams",
    description: "The beauty of her imagination",
    color: "from-blue-600/30 to-cyan-600/30",
    accent: "#7eb8ff",
    size: "medium",
  },
  {
    title: "Nature's Whisper",
    description: "Inspired by the world around her",
    color: "from-green-600/30 to-emerald-600/30",
    accent: "#a0ffc8",
    size: "small",
  },
  {
    title: "Golden Horizons",
    description: "A study in light and warmth",
    color: "from-amber-600/30 to-yellow-600/30",
    accent: "#ffd700",
    size: "small",
  },
  {
    title: "Midnight Canvas",
    description: "Beauty found in the darkness",
    color: "from-indigo-600/30 to-purple-600/30",
    accent: "#a0a0ff",
    size: "large",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export default function ArtGallery() {
  return (
    <section id="gallery" className="relative py-32 md:py-40">
      <div className="section-container">
        <motion.p
          className="font-handwritten text-accent-secondary text-xl md:text-2xl mb-4 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          Your Exhibition
        </motion.p>

        <motion.h2
          className="font-heading text-3xl md:text-5xl font-bold mb-6 text-center text-gradient"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Artist Inspiration Gallery
        </motion.h2>

        <motion.p
          className="font-elegant text-text-secondary text-lg md:text-xl italic text-center max-w-xl mx-auto mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          A space dedicated to celebrating your art. Every piece tells a story
          that words cannot.
        </motion.p>

        {/* Masonry-style gallery grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {artworks.map((artwork, index) => (
            <motion.div
              key={artwork.title}
              variants={itemVariants}
              className={`group relative overflow-hidden rounded-2xl cursor-pointer ${
                artwork.size === "large"
                  ? "md:row-span-2 min-h-[300px] md:min-h-[500px]"
                  : artwork.size === "medium"
                  ? "min-h-[250px] md:min-h-[300px]"
                  : "min-h-[200px] md:min-h-[250px]"
              }`}
            >
              {/* Background gradient placeholder */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${artwork.color} transition-all duration-700 group-hover:scale-110`}
              />

              {/* Artistic pattern overlay */}
              <div className="absolute inset-0 opacity-10">
                <svg className="w-full h-full" viewBox="0 0 200 200">
                  <defs>
                    <pattern
                      id={`pattern-${index}`}
                      x="0"
                      y="0"
                      width="40"
                      height="40"
                      patternUnits="userSpaceOnUse"
                    >
                      <circle
                        cx="20"
                        cy="20"
                        r={8 + (index % 3) * 4}
                        fill="none"
                        stroke={artwork.accent}
                        strokeWidth="0.5"
                      />
                    </pattern>
                  </defs>
                  <rect
                    width="200"
                    height="200"
                    fill={`url(#pattern-${index})`}
                  />
                </svg>
              </div>

              {/* Placeholder indicator */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 transition-all duration-500">
                <motion.div
                  className="w-16 h-16 rounded-full border border-dashed flex items-center justify-center mb-4 opacity-40 group-hover:opacity-70 transition-opacity duration-500"
                  style={{ borderColor: artwork.accent }}
                >
                  <svg
                    className="w-7 h-7"
                    style={{ color: artwork.accent }}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                </motion.div>
                <p
                  className="font-handwritten text-sm opacity-40 group-hover:opacity-60"
                  style={{ color: artwork.accent }}
                >
                  Add artwork image
                </p>
              </div>

              {/* Hover overlay with info */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6">
                <motion.div
                  initial={false}
                  className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500"
                >
                  <h3
                    className="font-heading text-xl md:text-2xl font-semibold mb-2"
                    style={{ color: artwork.accent }}
                  >
                    {artwork.title}
                  </h3>
                  <p className="font-elegant text-white/80 text-base">
                    {artwork.description}
                  </p>
                </motion.div>
              </div>

              {/* Border glow on hover */}
              <div
                className="absolute inset-0 rounded-2xl border-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ borderColor: `${artwork.accent}40` }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
