"use client";

import { motion } from "framer-motion";

// ==========================================
// CUSTOMIZATION: Edit these memories to add your own dates, titles, and descriptions
// Add or remove items as needed
// ==========================================
const memories = [
  {
    date: "The Beginning",
    title: "When Our Colors First Mixed",
    description:
      "The day our worlds collided and everything started to look different. The universe conspired to place us in the same frame, and life has been a masterpiece ever since.",
    side: "left",
  },
  {
    date: "A Special Moment",
    title: "The First Painting You Showed Me",
    description:
      "I remember being speechless. Not just because of the art — but because I realized I was looking at your soul on canvas. That was the moment I knew you were extraordinary.",
    side: "right",
  },
  {
    date: "An Unforgettable Day",
    title: "Our First Adventure Together",
    description:
      "We wandered through streets and stories, creating memories that no photograph could fully capture. Every moment felt like a scene painted in gold.",
    side: "left",
  },
  {
    date: "A Turning Point",
    title: "When You Said Those Words",
    description:
      "Some words change everything. Yours did. They painted my grey days in colors I didn't know existed. That day, my heart became your canvas.",
    side: "right",
  },
  {
    date: "Yesterday & Tomorrow",
    title: "Every Moment With You",
    description:
      "Every day is a new brushstroke in our story. And I can't wait to see what masterpiece we'll create together — one beautiful day at a time.",
    side: "left",
  },
];

const timelineVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: (side) => ({
    opacity: 0,
    x: side === "left" ? -50 : 50,
  }),
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

export default function MemoryTimeline() {
  return (
    <section id="memories" className="relative py-32 md:py-40">
      <div className="section-container">
        <motion.p
          className="font-handwritten text-accent-secondary text-xl md:text-2xl mb-4 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          Our Story in Frames
        </motion.p>

        <motion.h2
          className="font-heading text-3xl md:text-5xl font-bold mb-16 text-center text-gradient"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Memory Timeline
        </motion.h2>

        {/* Timeline container */}
        <motion.div
          className="relative max-w-3xl mx-auto"
          variants={timelineVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {/* Vertical line */}
          <div className="timeline-line" />

          {/* Memory items */}
          {memories.map((memory, index) => (
            <motion.div
              key={index}
              custom={memory.side}
              variants={itemVariants}
              className={`relative pl-16 md:pl-0 mb-16 last:mb-0 ${
                memory.side === "right"
                  ? "md:ml-[50%] md:pl-12"
                  : "md:mr-[50%] md:pr-12 md:text-right"
              }`}
            >
              {/* Timeline dot */}
              <motion.div
                className="timeline-dot"
                whileInView={{
                  scale: [1, 1.3, 1],
                  boxShadow: [
                    "0 0 20px rgba(196,160,255,0.3)",
                    "0 0 40px rgba(196,160,255,0.6)",
                    "0 0 20px rgba(196,160,255,0.3)",
                  ],
                }}
                viewport={{ once: true }}
                transition={{ duration: 1.5 }}
              />

              {/* Content card */}
              <div className="glass-card p-6 md:p-8">
                <span className="font-handwritten text-accent-primary text-sm md:text-base">
                  {memory.date}
                </span>
                <h3 className="font-heading text-xl md:text-2xl font-semibold mt-2 mb-3 text-foreground">
                  {memory.title}
                </h3>
                <p className="font-elegant text-text-secondary text-base md:text-lg leading-relaxed">
                  {memory.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
