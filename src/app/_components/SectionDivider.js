"use client";

import { motion } from "framer-motion";

export default function SectionDivider() {
  return (
    <motion.div
      className="flex items-center justify-center py-8"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
    >
      <div className="h-px w-12 bg-gradient-to-r from-transparent to-accent-primary/30" />
      <div className="mx-4 flex gap-2">
        <div
          className="w-1.5 h-1.5 rounded-full bg-accent-primary/40"
          style={{ animationDelay: "0s" }}
        />
        <div
          className="w-1.5 h-1.5 rounded-full bg-accent-secondary/40"
          style={{ animationDelay: "0.2s" }}
        />
        <div
          className="w-1.5 h-1.5 rounded-full bg-accent-tertiary/40"
          style={{ animationDelay: "0.4s" }}
        />
      </div>
      <div className="h-px w-12 bg-gradient-to-l from-transparent to-accent-primary/30" />
    </motion.div>
  );
}
