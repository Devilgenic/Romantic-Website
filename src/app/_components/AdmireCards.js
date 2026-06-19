"use client";

import { motion } from "framer-motion";

// ==========================================
// CUSTOMIZATION: Edit these cards to describe what you admire about her
// Each card has: icon (emoji), title, description, and gradient colors
// ==========================================
const admireCards = [
  {
    icon: "🎨",
    title: "Creativity",
    description:
      "The way you see the world through colors and shapes that others miss. Your imagination paints reality in the most extraordinary shades.",
    gradient: "from-purple-500/20 to-pink-500/20",
    borderGlow: "rgba(168, 85, 247, 0.4)",
    iconBg: "rgba(168, 85, 247, 0.15)",
  },
  {
    icon: "🔥",
    title: "Passion",
    description:
      "The fire in your eyes when you create. The way your whole soul pours into every brushstroke, every detail, every masterpiece.",
    gradient: "from-orange-500/20 to-red-500/20",
    borderGlow: "rgba(249, 115, 22, 0.4)",
    iconBg: "rgba(249, 115, 22, 0.15)",
  },
  {
    icon: "💕",
    title: "Kindness",
    description:
      "Your heart is the most beautiful canvas I have ever known. The gentle way you care for everyone around you is art in itself.",
    gradient: "from-pink-500/20 to-rose-500/20",
    borderGlow: "rgba(236, 72, 153, 0.4)",
    iconBg: "rgba(236, 72, 153, 0.15)",
  },
  {
    icon: "✨",
    title: "Smile",
    description:
      "No painting, no sunset, no masterpiece in any museum could ever compare to the radiance of your smile. It lights up my universe.",
    gradient: "from-yellow-500/20 to-amber-500/20",
    borderGlow: "rgba(234, 179, 8, 0.4)",
    iconBg: "rgba(234, 179, 8, 0.15)",
  },
  {
    icon: "💎",
    title: "Determination",
    description:
      "The way you never give up, the way you push through every challenge with grace. Your strength is the most inspiring art form.",
    gradient: "from-blue-500/20 to-cyan-500/20",
    borderGlow: "rgba(59, 130, 246, 0.4)",
    iconBg: "rgba(59, 130, 246, 0.15)",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

export default function AdmireCards() {
  return (
    <section id="admire" className="relative py-32 md:py-40">
      <div className="section-container">
        <motion.p
          className="font-handwritten text-accent-secondary text-xl md:text-2xl mb-4 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          Gallery of Admiration
        </motion.p>

        <motion.h2
          className="font-heading text-3xl md:text-5xl font-bold mb-6 text-center text-gradient"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Why You&apos;re My Favorite Artwork
        </motion.h2>

        <motion.p
          className="font-elegant text-text-secondary text-lg md:text-xl italic text-center max-w-xl mx-auto mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Every great artist is a masterpiece themselves. Here&apos;s what makes
          you extraordinary.
        </motion.p>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {admireCards.map((card, index) => (
            <motion.div
              key={card.title}
              variants={cardVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`glass-card p-8 relative group cursor-default ${
                index === admireCards.length - 1 && admireCards.length % 3 === 2
                  ? "md:col-span-2 lg:col-span-1"
                  : ""
              } ${
                admireCards.length % 2 === 1 &&
                index === admireCards.length - 1
                  ? "md:col-span-2 lg:col-span-1 md:max-w-md md:mx-auto lg:max-w-none"
                  : ""
              }`}
            >
              {/* Hover glow */}
              <div
                className="absolute -inset-1 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl pointer-events-none"
                style={{ background: card.borderGlow }}
              />

              <div className="relative z-10">
                {/* Icon */}
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-6"
                  style={{ background: card.iconBg }}
                >
                  {card.icon}
                </div>

                {/* Title */}
                <h3 className="font-heading text-2xl font-semibold mb-4 text-foreground">
                  {card.title}
                </h3>

                {/* Description */}
                <p className="font-elegant text-text-secondary text-lg leading-relaxed">
                  {card.description}
                </p>
              </div>

              {/* Decorative corner accent */}
              <div className="absolute top-4 right-4 w-12 h-12 opacity-10">
                <svg viewBox="0 0 48 48" fill="none">
                  <path
                    d="M48 0 L48 48"
                    stroke="currentColor"
                    strokeWidth="0.5"
                    className="text-accent-primary"
                  />
                  <path
                    d="M0 48 L48 48"
                    stroke="currentColor"
                    strokeWidth="0.5"
                    className="text-accent-primary"
                  />
                </svg>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
