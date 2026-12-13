"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { SplitWords } from "../motion";
import { ratioValue } from "@/content/gallery";
import type { DeckCard } from "@/lib/deck";
import { GalleryMedia } from "../gallery/GalleryMedia";

// The four cards are chosen in /admin → Home page (defaults live in lib/deck.ts).
type Piece = DeckCard & { ratio: number };

const STEP = 3600;

// Set while the front card is being swiped, so the swipe doesn't also open the link.
let dragged = false;

// Where each card sits, by how far it is behind the front card (0 = front, 3 = the one that just left).
// --h is the height of the frame every card fits inside; back cards peek out neatly to the right.
const spots = [
  "translate3d(0,0,0) rotateZ(0deg) scale(1)",
  "translate3d(calc(var(--h)*0.15),calc(var(--h)*-0.035),-80px) rotateZ(4deg) scale(.92)",
  "translate3d(calc(var(--h)*0.29),calc(var(--h)*-0.07),-160px) rotateZ(8deg) scale(.84)",
  "translate3d(calc(var(--h)*-0.42),calc(var(--h)*0.04),-80px) rotateZ(-9deg) scale(.9)",
];
// Back cards stay solid (no see-through ghosting) and simply get darker with depth.
const looks = [
  { opacity: 1, filter: "none", zIndex: 40 },
  { opacity: 1, filter: "brightness(.55) saturate(.85)", zIndex: 30 },
  { opacity: 1, filter: "brightness(.35) saturate(.7)", zIndex: 20 },
  { opacity: 0, filter: "brightness(.5)", zIndex: 10 },
];

// Every piece fits a 4:5 frame: wide pieces fill its width, tall ones fill its height.
const FRAME = 0.8;
const cardSize = (ratio: number) =>
  ratio >= FRAME
    ? { width: `calc(var(--h) * ${FRAME})`, height: `calc(var(--h) * ${FRAME / ratio})` }
    : { width: `calc(var(--h) * ${ratio})`, height: "var(--h)" };

export function WorkReel({ cards }: { cards: DeckCard[] }) {
  const pieces: Piece[] = cards.map((c) => ({ ...c, ratio: ratioValue[c.item.ratio] }));
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      setActive((a) => (a + 1) % pieces.length);
    }, STEP);
    return () => window.clearInterval(id);
  }, [paused, active, pieces.length]);

  const current = pieces[active] ?? pieces[0];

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
                  key={i}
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
                  <span className="relative mt-1 block truncate text-xs text-muted">{p.brand || p.title}</span>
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

        {/* 3D deck — sized from its own column width, so it never spills or gets cut off */}
        <div className="@container w-full">
          <div
            className="relative flex justify-center [--h:min(470px,80cqw)]"
            style={{ height: "calc(var(--h) * 1.08 + 92px)", paddingTop: "calc(var(--h) * 0.08)", perspective: "1600px" }}
          >
            {/* The fan is a little wider on the right, so nudge it left to sit visually centred */}
            <div className="relative" style={{ height: "var(--h)", width: `calc(var(--h) * ${FRAME})`, transform: "translateX(calc(var(--h) * -0.12))", transformStyle: "preserve-3d" }}>
              <div className="deck-halo pointer-events-none absolute inset-[5%] rounded-full opacity-30 blur-[90px]" aria-hidden="true" />
              {pieces.map((p, i) => {
                const off = (i - active + pieces.length) % pieces.length;
                return (
                  <Link
                    key={i}
                    href={p.href}
                    tabIndex={off === 0 ? undefined : -1}
                    aria-hidden={off !== 0}
                    aria-label={`${p.kind} — ${p.title}${p.brand ? `, ${p.brand}` : ""}. Open gallery`}
                    draggable={false}
                    onClick={(e) => {
                      if (dragged) e.preventDefault();
                      dragged = false;
                    }}
                    className={`absolute top-1/2 left-1/2 block rounded-[24px] border border-white/15 bg-[#0d0d2a] p-1.5 will-change-transform ${off === 0 ? "glow shadow-[0_40px_80px_-30px_rgb(20_10_60/0.9)]" : "shadow-[0_20px_50px_-25px_rgb(0_0_0/0.8)]"}`}
                    style={{
                      ...cardSize(p.ratio),
                      transform: `translate(-50%, -50%) ${spots[off]}`,
                      transition: "transform 900ms cubic-bezier(.2,.8,.2,1), opacity 600ms ease, filter 700ms ease",
                      pointerEvents: off === 0 ? "auto" : "none",
                      ...looks[off],
                    }}
                  >
                    <motion.div
                      className="relative h-full w-full cursor-grab overflow-hidden rounded-[18px] active:cursor-grabbing"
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
                      <div className="pointer-events-none absolute inset-0 flex items-center">
                        <GalleryMedia item={p.item} sizes="(min-width: 1024px) 480px, 80vw" />
                      </div>
                    </motion.div>
                  </Link>
                );
              })}

            </div>
            {/* Caption for the front card, centred under the whole deck */}
            <div className="glass-strong absolute bottom-2 left-1/2 z-50 flex max-w-[calc(100vw-32px)] -translate-x-1/2 items-center gap-3 rounded-full py-2 pr-5 pl-2 whitespace-nowrap" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={active}
                  className="flex min-w-0 items-center gap-3"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="shrink-0 rounded-full bg-gradient-to-r from-[#5b7cff] to-[#8b5cf6] px-3 py-1 text-xs font-medium text-white">{current.kind}</span>
                  <span className="truncate text-sm">
                    {current.title} {current.brand && <span className="text-muted">· {current.brand}</span>}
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
