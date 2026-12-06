"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { profile, sections } from "@/content/profile";

const primary = ["summary", "cv", "skills", "work-based-learning", "development-plan"];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 });

  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <motion.div
        className="no-print fixed inset-x-0 top-0 z-50 h-1 origin-left bg-gradient-to-r from-bubble via-lilac to-mint"
        style={{ scaleX: progress }}
        aria-hidden="true"
      />

      <header className="no-print fixed inset-x-0 top-4 z-40 flex justify-center px-4">
        <nav
          aria-label="Main"
          className="flex w-full max-w-5xl items-center justify-between gap-2 rounded-full border border-ink/10 bg-paper/85 py-2 pl-3 pr-2 shadow-[0_8px_30px_-12px_rgba(43,22,51,0.25)] backdrop-blur-xl"
        >
          <a href="#top" className="group flex items-center gap-2 rounded-full pr-2" aria-label="Back to top">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-bubble ring-2 ring-gold/60 ring-offset-2 ring-offset-paper transition-transform duration-700 ease-out-quint group-hover:rotate-[360deg]">
              <span className="font-serif text-lg italic leading-none text-ink">jg</span>
            </span>
            <span className="font-display text-lg font-semibold tracking-tight">
              Joanna Geara
            </span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {primary.map((id) => {
              const s = sections.find((x) => x.id === id);
              const isActive = active === id || (id === "work-based-learning" && active === "reflection");
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      isActive ? "text-ink" : "text-ink-soft hover:text-ink"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-blush"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      />
                    )}
                    {s.short}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="hidden rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition-transform duration-300 hover:-rotate-2 hover:scale-105 sm:inline-block"
            >
              Contact
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="flex h-10 items-center gap-2 rounded-full border border-ink/15 bg-paper px-4 text-sm font-semibold transition-colors hover:bg-butter"
              aria-expanded={open}
              aria-controls="menu"
            >
              <span className="flex flex-col gap-[3px]" aria-hidden="true">
                <span className="block h-[2px] w-4 rounded bg-ink" />
                <span className="block h-[2px] w-3 rounded bg-ink" />
              </span>
              Contents
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu"
            role="dialog"
            aria-modal="true"
            aria-label="Table of contents"
            className="fixed inset-0 z-[70] overflow-y-auto bg-ink text-paper"
            initial={{ clipPath: "circle(0% at calc(100% - 4rem) 2.5rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 4rem) 2.5rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 4rem) 2.5rem)" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            data-lenis-prevent
          >
            <div className="mx-auto flex min-h-full max-w-6xl flex-col px-6 py-6 md:px-10">
              <div className="flex items-center justify-between">
                <span className="font-display text-sm uppercase tracking-[0.25em] text-paper/60">
                  Table of contents
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="h-11 rounded-full bg-paper px-5 text-sm font-semibold text-ink transition-transform hover:rotate-3"
                  autoFocus
                >
                  Close ✕
                </button>
              </div>
              <ol className="mt-10 grid flex-1 content-center gap-x-12 md:grid-cols-2">
                {sections.map((s, i) => (
                  <motion.li
                    key={s.id}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + i * 0.04, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <a
                      href={`#${s.id}`}
                      onClick={() => setOpen(false)}
                      className="group flex items-baseline gap-4 border-b border-paper/10 py-4"
                    >
                      <span className="font-serif text-xl italic text-bubble">{s.num}</span>
                      <span className="font-display text-[clamp(1.5rem,3.4vw,2.4rem)] font-bold leading-tight tracking-tight transition-all duration-300 group-hover:translate-x-2 group-hover:text-butter">
                        {s.label}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ol>
              <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-paper/70">
                <a href={`mailto:${profile.email}`} className="hover:text-butter">{profile.email}</a>
                <a href={profile.phoneHref} className="hover:text-butter">{profile.phone}</a>
                <a href={profile.linkedinHref} target="_blank" rel="noreferrer" className="hover:text-butter">LinkedIn ↗</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
