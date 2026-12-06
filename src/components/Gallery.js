"use client";

import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";

/**
 * Thumbnails + full-screen viewer.
 * variant: "fan" (stacked pages), "single" (one big image), "button" (pill trigger only)
 */
export default function Gallery({ images, variant = "fan", label = "View", className = "" }) {
  const [index, setIndex] = useState(-1);
  const [mounted, setMounted] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setMounted(true), []);
  const open = index >= 0;
  const close = useCallback(() => setIndex(-1), []);
  const step = useCallback(
    (d) => setIndex((i) => (i + d + images.length) % images.length),
    [images.length]
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open, close, step]);

  return (
    <>
      {variant === "fan" && (
        <button
          type="button"
          onClick={() => setIndex(0)}
          className={`group relative block aspect-[3/4] w-full ${className}`}
          aria-label={`${label} (${images.length} pages)`}
        >
          {images.slice(0, 3).map((img, i) => (
            <span
              key={img.src}
              className="absolute inset-0 overflow-hidden rounded-2xl border-2 border-ink bg-paper shadow-[4px_4px_0_0_var(--color-ink)] transition-transform duration-500 ease-spring"
              style={{
                transform: `rotate(${[-6, 4, -1][i]}deg) translate(${[-10, 10, 0][i]}px, ${[6, -4, 0][i]}px)`,
                zIndex: 3 - i,
              }}
            >
              <Image src={img.src} alt="" fill sizes="(min-width: 1024px) 320px, 80vw" className="object-cover object-top" />
            </span>
          ))}
          <span className="absolute inset-0 z-10 flex items-end justify-center p-4">
            <span className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-paper transition-transform duration-300 group-hover:-translate-y-1">
              {label} · {images.length} pages ↗
            </span>
          </span>
        </button>
      )}

      {variant === "single" && (
        <button
          type="button"
          onClick={() => setIndex(0)}
          className={`group relative block w-full overflow-hidden rounded-[1.5rem] border-2 border-ink ${className}`}
          aria-label={label}
        >
          <Image
            src={images[0].src}
            alt={images[0].alt}
            width={853}
            height={1280}
            sizes="(min-width: 1024px) 420px, 90vw"
            className="h-auto w-full transition-transform duration-700 ease-out-quint group-hover:scale-[1.03]"
          />
          <span className="absolute bottom-3 right-3 rounded-full bg-paper/90 px-3 py-1.5 text-xs font-semibold backdrop-blur">
            Enlarge ↗
          </span>
        </button>
      )}

      {variant === "button" && (
        <button
          type="button"
          onClick={() => setIndex(0)}
          className={`inline-flex items-center gap-2 rounded-full border-2 border-ink bg-paper px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-butter ${className}`}
        >
          {label} ↗
        </button>
      )}

      {mounted && createPortal(
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={label}
            className="fixed inset-0 z-[80] flex flex-col bg-ink/95 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            data-lenis-prevent
          >
            <div className="flex items-center justify-between p-4 text-paper md:p-6" onClick={(e) => e.stopPropagation()}>
              <span className="font-display text-sm font-semibold">
                {index + 1} / {images.length}
              </span>
              <button
                type="button"
                onClick={close}
                autoFocus
                className="h-10 rounded-full bg-paper px-4 text-sm font-semibold text-ink"
              >
                Close ✕
              </button>
            </div>
            <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-6 md:px-20">
              <AnimatePresence mode="wait">
                <motion.img
                  key={images[index].src}
                  src={images[index].src}
                  alt={images[index].alt}
                  onClick={(e) => e.stopPropagation()}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.25 }}
                  className="max-h-full max-w-full rounded-xl object-contain shadow-2xl"
                />
              </AnimatePresence>
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      step(-1);
                    }}
                    className="absolute left-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-paper text-xl text-ink md:left-6"
                    aria-label="Previous page"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      step(1);
                    }}
                    className="absolute right-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-paper text-xl text-ink md:right-6"
                    aria-label="Next page"
                  >
                    →
                  </button>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>,
      document.body
      )}
    </>
  );
}
