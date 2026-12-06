"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { videoIntro } from "@/content/profile";
import RotatingBadge from "./RotatingBadge";
import { Star } from "./Shapes";

export default function VideoIntro() {
  const ref = useRef(null);
  const [started, setStarted] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);

  const play = () => {
    setStarted(true);
    ref.current?.play();
  };

  return (
    <div id="intro" className="relative mx-auto w-full max-w-[22rem] scroll-mt-28">
      <Star className="absolute -left-4 top-16 md:-left-8 z-10 h-10 w-10 animate-wiggle text-cherry" />
      <RotatingBadge
        text="watch ✿ my ✿ intro ✿ "
        id="circle-path-intro"
        className="absolute -right-3 -top-8 z-20 h-24 w-24 md:-right-8 md:h-28 md:w-28 rounded-full bg-butter sticker"
      >
        <span className="font-display text-lg font-extrabold">{videoIntro.duration}</span>
      </RotatingBadge>

      <div className="relative">
      {/* back card */}
      <div className="absolute inset-0 translate-x-3 translate-y-3 rotate-3 rounded-[2.5rem] border-2 border-ink bg-lilac" aria-hidden="true" />

      <figure className="relative overflow-hidden rounded-[2.5rem] border-2 border-ink bg-ink p-2">
        <div className="relative aspect-[9/16] overflow-hidden rounded-[2rem] bg-ink">
          <video
            ref={ref}
            src={videoIntro.src}
            poster={videoIntro.poster}
            playsInline
            preload="metadata"
            controls={started}
            onPlay={() => setStarted(true)}
            className="h-full w-full object-cover"
            aria-label={videoIntro.title}
          />
          <AnimatePresence>
            {!started && (
              <motion.button
                type="button"
                onClick={play}
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="group absolute inset-0 flex flex-col items-center justify-end gap-4 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent p-6 text-paper"
                aria-label={`Play ${videoIntro.title}`}
              >
                <span className="relative grid h-20 w-20 place-items-center rounded-full bg-bubble text-ink shadow-[4px_4px_0_0_var(--color-ink)] transition-transform duration-500 ease-spring group-hover:scale-110 group-hover:-rotate-6">
                  <span className="absolute inset-0 animate-ping rounded-full bg-bubble/50" aria-hidden="true" />
                  <svg viewBox="0 0 24 24" className="relative ml-1 h-8 w-8" aria-hidden="true">
                    <path d="M7 4.5v15a1 1 0 0 0 1.52.85l12-7.5a1 1 0 0 0 0-1.7l-12-7.5A1 1 0 0 0 7 4.5Z" fill="currentColor" />
                  </svg>
                </span>
                <span className="font-display text-lg font-bold">Hello, I&apos;m Joanna Geara</span>
                <span className="text-sm text-paper/75">Tap to watch with sound</span>
              </motion.button>
            )}
          </AnimatePresence>
        </div>
        <figcaption className="flex items-center justify-between gap-3 px-4 pb-2 pt-4 text-paper">
          <span className="font-display text-sm font-bold">{videoIntro.title}</span>
          <button
            type="button"
            onClick={() => setShowTranscript((v) => !v)}
            aria-expanded={showTranscript}
            aria-controls="intro-transcript"
            className="rounded-full border border-paper/25 px-3 py-1.5 text-xs font-semibold transition-colors hover:bg-paper hover:text-ink"
          >
            {showTranscript ? "Hide transcript" : "Read transcript"}
          </button>
        </figcaption>
      </figure>
      </div>

      <AnimatePresence initial={false}>
        {showTranscript && (
          <motion.div
            id="intro-transcript"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden"
          >
            <div className="mt-6 rounded-[1.75rem] border-2 border-ink bg-paper p-6">
              <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-ink-soft">Transcript</p>
              {videoIntro.transcript.map((line) => (
                <p key={line} className="mt-3 font-serif text-lg italic leading-snug">
                  {line}
                </p>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <ul className="relative mt-8 flex flex-wrap justify-center gap-2">
        {videoIntro.tags.map((t) => (
          <li key={t} className="rounded-full border border-ink/15 bg-paper px-3 py-1 text-xs font-semibold">
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}
