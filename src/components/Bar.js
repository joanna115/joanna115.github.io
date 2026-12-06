"use client";

import { motion, useReducedMotion } from "motion/react";

export default function Bar({ pct, className = "bg-bubble", delay = 0 }) {
  const reduce = useReducedMotion();
  return (
    <div className="h-3 overflow-hidden rounded-full border-[1.5px] border-ink bg-paper">
      <motion.div
        className={`h-full rounded-full ${className}`}
        initial={reduce ? false : { width: 0 }}
        whileInView={{ width: `${pct}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }}
        style={reduce ? { width: `${pct}%` } : undefined}
      />
    </div>
  );
}
