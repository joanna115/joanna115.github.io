"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { profile } from "@/content/profile";
import Headshot from "./Headshot";
import RotatingBadge from "./RotatingBadge";
import { Flower, Heart, Star, Squiggle } from "./Shapes";

const ease = [0.22, 1, 0.36, 1];

function Letters({ word, delay = 0, className = "" }) {
  const reduce = useReducedMotion();
  return (
    <span className={`inline-flex overflow-hidden pb-[0.08em] ${className}`} aria-hidden="true">
      {word.split("").map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={reduce ? false : { y: "110%", rotate: 8 }}
          animate={{ y: "0%", rotate: 0 }}
          transition={{ duration: 0.9, delay: delay + i * 0.045, ease }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yShapes = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -160]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 90]);

  return (
    <section
      id="top"
      ref={ref}
      aria-label="Cover"
      className="relative isolate overflow-hidden px-5 pb-20 pt-32 md:px-10 md:pt-40"
    >
      {/* soft background blobs */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute -left-40 top-10 h-[34rem] w-[34rem] rounded-full bg-blush blur-3xl" />
        <div className="absolute -right-32 top-40 h-[30rem] w-[30rem] rounded-full bg-lilac/70 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-butter/70 blur-3xl" />
        <div className="dot-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
      </div>

      {/* floating shapes */}
      <motion.div style={{ y: yShapes }} className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <motion.div style={{ rotate }} className="absolute right-[8%] top-28 hidden md:block">
          <Flower className="h-20 w-20 animate-float text-bubble" />
        </motion.div>
        <Star className="absolute left-[6%] top-[52%] h-10 w-10 animate-wiggle text-cherry" />
        <Heart className="absolute bottom-24 right-[18%] h-9 w-9 animate-float text-peach [animation-delay:-2s]" />
        <Star className="absolute right-[30%] top-32 h-6 w-6 animate-float text-ink [animation-delay:-4s]" />
      </motion.div>

      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
          className="flex flex-wrap items-center gap-3"
        >
          <span className="sticker-sm rounded-full bg-butter px-3 py-1 font-display text-xs font-bold uppercase tracking-[0.18em]">
            Portfolio ’26
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-paper/70 px-3 py-1 text-xs font-medium backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {profile.status}
          </span>
        </motion.div>

        <h1 className="mt-8 font-display font-extrabold leading-[0.82] tracking-[-0.055em] text-[clamp(4.5rem,20vw,15rem)]">
          <span className="sr-only">
            {profile.firstName} {profile.middleName} {profile.lastName}, {profile.title}
          </span>
          <span className="block">
            <Letters word={profile.firstName} delay={0.1} />
          </span>
          <span className="mt-2 flex items-center gap-[0.12em] md:mt-0">
            <motion.span
              initial={reduce ? false : { scale: 0, rotate: -20 }}
              animate={{ scale: 1, rotate: -4 }}
              transition={{ duration: 1, delay: 0.55, ease: [0.34, 1.56, 0.64, 1] }}
              className="relative inline-block shrink-0"
            >
              <Headshot
                priority
                sizes="(min-width: 768px) 280px, 40vw"
                className="sticker h-[0.78em] w-[1.15em] rounded-[999px]"
              />
              <RotatingBadge
                text="marketing ✿ intern ✿ 2027 ✿ "
                className="absolute -bottom-[0.2em] -left-[0.18em] h-[0.5em] w-[0.5em] rounded-full bg-paper/90 backdrop-blur"
              >
                <Heart className="h-[0.16em] w-[0.16em] text-cherry" />
              </RotatingBadge>
            </motion.span>
            <span className="relative">
              <Letters word={profile.lastName} delay={0.35} className="text-ink" />
              <Squiggle className="absolute -bottom-[0.06em] left-0 h-[0.12em] w-full text-bubble" />
            </span>
          </span>
        </h1>

        <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-[1.25fr_1fr] md:items-end">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.9, ease }}
          >
            <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-cherry">
              {profile.title}
            </p>
            <p className="mt-4 max-w-xl text-[clamp(1.35rem,2.4vw,1.9rem)] leading-snug text-pretty">
              Hi, I&apos;m Joanna, a <em className="font-serif italic">people-first</em> marketing
              student at Notre Dame University. {profile.tagline}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#summary"
                className="sticker group inline-flex items-center gap-2 rounded-full bg-bubble px-6 py-3.5 font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_var(--color-ink)]"
              >
                Explore my portfolio
                <span className="transition-transform duration-300 group-hover:translate-y-0.5">↓</span>
              </a>
              <a
                href="#intro"
                className="group inline-flex items-center gap-2 rounded-full border-2 border-ink bg-paper px-6 py-3.5 font-semibold transition-colors hover:bg-lilac"
              >
                <span className="grid h-6 w-6 place-items-center rounded-full bg-ink text-[0.6rem] text-paper transition-transform group-hover:scale-110" aria-hidden="true">▶</span>
                Watch my intro
              </a>
              <a
                href={profile.cvHref}
                download
                className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-paper px-6 py-3.5 font-semibold transition-colors hover:bg-butter"
              >
                Download CV
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </motion.div>

          <motion.dl
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.05, ease }}
            className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2"
          >
            {[
              { k: "Program", v: "BBA – Marketing, NDU", c: "bg-lilac" },
              { k: "Based in", v: profile.location, c: "bg-mint" },
              { k: "Email", v: profile.email, href: `mailto:${profile.email}`, c: "bg-blush", wide: true },
              { k: "Phone", v: profile.phone, href: profile.phoneHref, c: "bg-butter" },
              { k: "LinkedIn", v: "joanna-geara ↗", href: profile.linkedinHref, c: "bg-sky", ext: true },
            ].map((d) => (
              <div
                key={d.k}
                className={`group rounded-2xl border border-ink/10 bg-paper/80 p-4 backdrop-blur transition-transform duration-300 hover:-rotate-1 ${
                  d.wide ? "sm:col-span-2" : ""
                }`}
              >
                <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-ink-soft">
                  <span className={`h-2.5 w-2.5 rounded-full ${d.c}`} />
                  {d.k}
                </dt>
                <dd className="mt-1.5 truncate font-display text-base font-semibold">
                  {d.href ? (
                    <a
                      href={d.href}
                      {...(d.ext ? { target: "_blank", rel: "noreferrer" } : {})}
                      className="underline decoration-bubble decoration-2 underline-offset-4 hover:decoration-cherry"
                    >
                      {d.v}
                    </a>
                  ) : (
                    d.v
                  )}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>
    </section>
  );
}
