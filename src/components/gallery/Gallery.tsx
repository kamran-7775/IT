"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useId, useRef, useState } from "react";
import { GalleryMedia as Media } from "./GalleryMedia";
import { ratioValue, type GalleryItem } from "@/content/gallery";

export type GalleryGroup = { label: string; items: GalleryItem[]; href?: string };

const kindLabel = { design: "Design", image: "Photo", photo: "Photo", video: "Video" } as const;

export function Gallery({ groups, initial = 12 }: { groups: GalleryGroup[]; initial?: number }) {
  const [tab, setTab] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const tabsId = useId();

  const group = groups[tab];
  const items = group.items;
  const shown = expanded ? items : items.slice(0, initial);
  const current = active === null ? null : items[active];

  const open = (i: number) => {
    setActive(i);
    dialog.current?.showModal();
  };
  const step = (dir: number) => setActive((a) => (a === null ? a : (a + dir + items.length) % items.length));

  return (
    <div>
      {/* Tabs */}
      <div className="-mx-4 overflow-x-auto px-4 pb-2 md:mx-0 md:px-0" role="tablist" aria-label="Filter the gallery">
        <div className="glass inline-flex gap-1 rounded-full p-1.5">
          {groups.map((g, i) => (
            <button
              key={g.label}
              role="tab"
              aria-selected={i === tab}
              onClick={() => {
                setTab(i);
                setExpanded(false);
              }}
              className={`relative rounded-full px-4 py-2 text-sm whitespace-nowrap transition-colors ${i === tab ? "text-white" : "text-fg/80 hover:bg-white/10"}`}
            >
              {i === tab && (
                <motion.span layoutId={`tab-${tabsId}`} className="btn-primary absolute inset-0 rounded-full" transition={{ type: "spring", stiffness: 400, damping: 34 }} aria-hidden="true" />
              )}
              <span className="relative">
                {g.label}
                <span className={`ml-1.5 text-xs tabular-nums ${i === tab ? "text-white/75" : "text-muted"}`}>{g.items.length}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Masonry grid */}
      <div key={tab} className="mt-6 columns-2 gap-2.5 sm:mt-8 sm:gap-4 lg:columns-3">
        {shown.map((item, i) => (
          <motion.button
            key={`${item.title}-${i}`}
            onClick={() => open(i)}
            initial={{ opacity: 0, y: 40, scale: 0.94 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ type: "spring", stiffness: 200, damping: 24, delay: (i % 3) * 0.08 }}
            whileHover={{ y: -8 }}
            whileTap={{ scale: 0.97 }}
            className="group glass shine glow mb-2.5 block w-full break-inside-avoid rounded-[18px] p-1.5 text-left sm:mb-4 sm:rounded-[24px] sm:p-2"
          >
            <div className="relative">
              <Media item={item} />
              <span className="glass-dark absolute top-3 right-3 flex size-9 items-center justify-center rounded-full text-sm opacity-0 transition group-hover:opacity-100" aria-hidden="true">
                ⤢
              </span>
              {item.media.type === "video" && (
                <span className="glass-dark absolute top-2 left-2 rounded-full px-2 py-0.5 text-[10px] sm:top-3 sm:left-3 sm:px-3 sm:py-1 sm:text-[11px]" aria-hidden="true">
                  ▶ {item.category}
                </span>
              )}
            </div>
            <div className="flex items-baseline justify-between gap-3 px-1.5 pt-2 pb-1 sm:px-2 sm:pt-3 sm:pb-1.5">
              <span className="text-[13px] leading-snug sm:text-[15px]">{item.title}</span>
              <span className="hidden shrink-0 text-xs text-muted sm:inline">{item.brand ?? kindLabel[item.media.type]}</span>
            </div>
            <span className="block px-1.5 pb-1 text-[11px] text-violet sm:px-2 sm:text-xs">{item.category}</span>
          </motion.button>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        {items.length > initial && (
          <button onClick={() => setExpanded((e) => !e)} className="glass rounded-full px-6 py-3 text-sm transition hover:bg-white/15">
            {expanded ? "Show less" : `Show all ${items.length} pieces`}
          </button>
        )}
        {group.href && (
          <Link href={group.href} className="btn-primary rounded-full px-6 py-3 text-sm text-white">
            Open full {group.label} gallery →
          </Link>
        )}
      </div>

      {/* Lightbox */}
      <dialog
        ref={dialog}
        onClose={() => setActive(null)}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="m-auto max-h-none max-w-none bg-transparent p-0 text-fg backdrop:bg-[#05051a]/85 backdrop:backdrop-blur-md"
        aria-label={current?.title ?? "Gallery item"}
      >
        {current && (
          <motion.div
            className="flex w-[min(94vw,1100px)] flex-col items-center gap-4 p-2"
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
          >
            <div className="w-full" style={{ maxWidth: `calc(76vh * ${ratioValue[current.ratio]})` }}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={active} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.25 }}>
                  <Media item={current} large />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="glass-strong flex w-full max-w-[720px] items-center gap-3 rounded-full py-2 pr-2 pl-5">
              <span className="min-w-0 flex-1 truncate text-sm">
                <b className="font-medium">{current.title}</b>
                <span className="text-muted">
                  {" "}
                  · {current.category}
                  {current.brand ? ` · ${current.brand}` : ""}
                </span>
              </span>
              <span className="hidden text-xs text-muted tabular-nums sm:block">
                {(active ?? 0) + 1} / {items.length}
              </span>
              <button onClick={() => step(-1)} className="glass size-10 rounded-full" aria-label="Previous">
                ←
              </button>
              <button onClick={() => step(1)} className="glass size-10 rounded-full" aria-label="Next">
                →
              </button>
              <button onClick={() => dialog.current?.close()} className="btn-primary size-10 rounded-full text-white" aria-label="Close">
                ✕
              </button>
            </div>
          </motion.div>
        )}
      </dialog>
    </div>
  );
}
