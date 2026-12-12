"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { SplitWords } from "../motion";
import { designs, type DesignKey } from "../designs/Designs";

type Piece = { k: DesignKey; kind: string; title: string; brand: string; ratio: number; href: string };

// Just four pieces — one of each kind — cycling through a 3D spotlight deck.
const pieces: Piece[] = [
  { k: "logoHayaa", kind: "Logo", title: "Brand identity", brand: "Hayaa", ratio: 1, href: "/services/graphic-design#gallery" },
  { k: "flyerCafe", kind: "Flyer", title: "Grand opening flyer", brand: "Saffron & Sage", ratio: 3 / 4, href: "/services/graphic-design#gallery" },
  { k: "postNoorah", kind: "Post", title: "Product launch post", brand: "Noorah", ratio: 1, href: "/services/social-media-marketing#gallery" },
  { k: "captionsReel", kind: "Video", title: "Reel with animated captions", brand: "Bakery", ratio: 9 / 16, href: "/services/video-editing#gallery" },
];

const STEP = 3600;

// Set while the front card is being swiped, so the swipe doesn't also open the link.
let dragged = false;

// Where each card sits, by how far it is behind the front card (0 = front, 3 = just left).
const spots = [
  "translate3d(0,0,0) rotateY(0deg) rotateZ(0deg) scale(1)",
  "translate3d(calc(var(--h)*0.3),calc(var(--h)*-0.06),-120px) rotateY(-12deg) rotateZ(5deg) scale(.88)",
  "translate3d(calc(var(--h)*0.52),calc(var(--h)*-0.12),-240px) rotateY(-16deg) rotateZ(9deg) scale(.76)",
  "translate3d(calc(var(--h)*-0.6),calc(var(--h)*0.02),-120px) rotateY(20deg) rotateZ(-10deg) scale(.8)",
];
const looks = [
  { opacity: 1, filter: "none", zIndex: 40 },
  { opacity: 0.75, filter: "saturate(.8) brightness(.75)", zIndex: 30 },
  { opacity: 0.4, filter: "saturate(.6) brightness(.6)", zIndex: 20 },
  { opacity: 0, filter: "blur(6px)", zIndex: 10 },
];

export function WorkReel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      setActive((a) => (a + 1) % pieces.length);
    }, STEP);
    return () => window.clearInterval(id);
  }, [paused, active]);

  const current = pieces[active];

  return (
    <section
      className="mx-auto max-w-[1240px] px-4 pt-24 md:px-6"
      aria-labelledby="expertise-title"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        {/* Copy + switcher */}
        <div>
          <span className="eyebrow">A taste of the work</span>
          <h2 id="expertise-title" className="mt-3 font-serif text-5xl leading-[0.95] md:text-6xl">
            <SplitWords text="One logo. One flyer. One post. One reel." accent="One post. One reel." />
          </h2>
          <p className="mt-5 max-w-md text-muted">
            Four pieces, four crafts — the same care goes into every brand. Swipe the cards, or tap one to see the full gallery.
          </p>

          <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2" role="tablist" aria-label="Featured pieces">
            {pieces.map((p, i) => {
              const on = i === active;
              return (
                <button
                  key={p.k}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setActive(i)}
                  className={`glass relative overflow-hidden rounded-2xl px-4 pt-3 pb-4 text-left transition duration-500 ${on ? "" : "opacity-70 hover:opacity-100"}`}
                >
                  {on && (
                    <motion.span
                      layoutId="deck-tab"
                      className="absolute inset-0 -z-0 rounded-2xl bg-gradient-to-br from-[#5b7cff]/30 via-[#8b5cf6]/20 to-transparent ring-1 ring-white/25"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative text-xs tabular-nums text-violet">0{i + 1}</span>
                  <span className="relative mt-1 block font-serif text-2xl leading-none">{p.kind}</span>
                  <span className="relative mt-1 block truncate text-xs text-muted">{p.brand}</span>
                  <span className="absolute inset-x-0 bottom-0 h-[3px] bg-white/10">
                    {on && (
                      <span
                        key={`${active}-${paused}`}
                        className="deck-progress block h-full bg-gradient-to-r from-[#5b7cff] via-[#8b5cf6] to-[#c084fc]"
                        style={{ animationDuration: `${STEP}ms`, animationPlayState: paused ? "paused" : "running" }}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D deck */}
        <div
          className="relative mx-auto flex w-full items-start justify-center overflow-x-clip [--h:clamp(210px,58vw,470px)]"
          style={{ height: "calc(var(--h) + 90px)", perspective: "1600px", perspectiveOrigin: "40% 40%" }}
        >
          <div className="relative" style={{ height: "var(--h)", width: "var(--h)", marginRight: "calc(var(--h) * 0.35)", transformStyle: "preserve-3d" }}>
            <div className="deck-halo pointer-events-none absolute inset-[10%] rounded-full opacity-30 blur-[90px]" aria-hidden="true" />
            {pieces.map((p, i) => {
              const off = (i - active + pieces.length) % pieces.length;
              const D = designs[p.k];
              return (
                <Link
                  key={p.k}
                  href={p.href}
                  tabIndex={off === 0 ? undefined : -1}
                  aria-hidden={off !== 0}
                  aria-label={`${p.kind} — ${p.title}, ${p.brand}. Open gallery`}
                  draggable={false}
                  onClick={(e) => {
                    if (dragged) e.preventDefault();
                    dragged = false;
                  }}
                  className="glow glass-strong absolute top-1/2 left-1/2 block rounded-[26px] p-2 will-change-transform"
                  style={{
                    position: "absolute",
                    height: "var(--h)",
                    aspectRatio: String(p.ratio),
                    marginTop: "calc(var(--h) / -2)",
                    marginLeft: `calc(var(--h) * ${p.ratio} / -2)`,
                    transform: spots[off],
                    transition: "transform 900ms cubic-bezier(.2,.8,.2,1), opacity 700ms ease, filter 700ms ease",
                    pointerEvents: off === 0 ? "auto" : "none",
                    ...looks[off],
                  }}
                >
                  <motion.div
                    className="relative h-full w-full cursor-grab overflow-hidden rounded-[19px] active:cursor-grabbing"
                    drag={off === 0 ? "x" : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.6}
                    onDragStart={() => {
                      dragged = true;
                    }}
                    onDragEnd={(_, info) => {
                      if (info.offset.x < -60) setActive((a) => (a + 1) % pieces.length);
                      else if (info.offset.x > 60) setActive((a) => (a - 1 + pieces.length) % pieces.length);
                    }}
                    whileHover={off === 0 ? { scale: 1.02 } : undefined}
                    transition={{ type: "spring", stiffness: 260, damping: 22 }}
                  >
                    <D />
                  </motion.div>
                </Link>
              );
            })}

            {/* Caption for the front card */}
            <div className="glass-strong absolute top-[calc(100%+28px)] left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-full py-2 pr-5 pl-2 whitespace-nowrap" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={current.k}
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="rounded-full bg-gradient-to-r from-[#5b7cff] to-[#8b5cf6] px-3 py-1 text-xs font-medium text-white">{current.kind}</span>
                  <span className="text-sm">
                    {current.title} <span className="text-muted">· {current.brand}</span>
                  </span>
                </motion.span>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
