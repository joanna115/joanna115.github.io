"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export default function Accordion({ items }) {
  const [open, setOpen] = useState(0);
  const base = useId();
  return (
    <ul className="divide-y-2 divide-ink/10 rounded-[2rem] border-2 border-ink bg-paper">
      {items.map((it, i) => {
        const isOpen = open === i;
        const panelId = `${base}-panel-${i}`;
        return (
          <li key={it.q}>
            <h4>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? -1 : i)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-display text-lg font-bold tracking-tight transition-colors hover:text-cherry md:px-8"
              >
                {it.q}
                <span
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 border-ink text-lg transition-all duration-500 ease-spring ${
                    isOpen ? "rotate-45 bg-bubble" : "bg-paper"
                  }`}
                  aria-hidden="true"
                >
                  +
                </span>
              </button>
            </h4>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-6 font-serif text-xl italic leading-relaxed text-ink-soft md:px-8">
                    “{it.a}”
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
