"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { servicePages } from "@/content/services";
import { site } from "@/content/site";

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menu) return;
    const onDown = (e: MouseEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setMenu(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [menu]);

  return (
    <motion.header
      className="fixed inset-x-0 top-4 z-50 px-4"
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 120, damping: 18, delay: 0.1 }}
    >
      <nav className="nav-bar nav-shrink mx-auto flex max-w-[1240px] items-center justify-between gap-4 rounded-full py-2 pr-2 pl-2">
        <Link href="/" className="flex items-center gap-3" aria-label={`${site.name} — home`}>
          <span className="flex size-11 items-center justify-center rounded-full bg-gradient-to-br from-[#5b7cff] via-[#8b5cf6] to-[#c084fc] font-serif text-xl text-white italic shadow-[0_6px_20px_-6px_#8b5cf6]">
            AN
          </span>
          <span className="leading-tight">
            <span className="block font-serif text-[22px] leading-none">{site.name}</span>
            <span className="hidden text-[11px] tracking-wide text-muted sm:block">
              {site.currentRole} · Marketing &amp; creative
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-0.5 text-[15px] md:flex">
          <div ref={menuRef} className="relative">
            <button
              type="button"
              aria-expanded={menu}
              onClick={() => setMenu((m) => !m)}
              className="flex items-center gap-1.5 rounded-full px-4 py-2.5 text-fg/85 transition hover:bg-white/10 hover:text-fg"
            >
              Services
              <span className={`text-xs transition ${menu ? "rotate-180" : ""}`} aria-hidden="true">▾</span>
            </button>
            <AnimatePresence>
            {menu && (
              <motion.div
                className="nav-bar absolute top-[calc(100%+14px)] -left-4 w-[360px] origin-top-left rounded-3xl p-2"
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              >
                {servicePages.map((s, i) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    onClick={() => setMenu(false)}
                    className={`flex items-baseline gap-4 rounded-2xl px-4 py-3 transition hover:bg-white/10 ${pathname === `/services/${s.slug}` ? "bg-white/10" : ""}`}
                  >
                    <span className="text-xs tabular-nums text-violet">0{i + 1}</span>
                    <span>
                      <span className="block font-serif text-2xl leading-none">{s.label}</span>
                      <span className="mt-1 block text-xs text-muted">{s.short}</span>
                    </span>
                  </Link>
                ))}
              </motion.div>
            )}
            </AnimatePresence>
          </div>
          <Link href="/#portfolio" className="rounded-full px-4 py-2.5 text-fg/85 transition hover:bg-white/10 hover:text-fg">Portfolio</Link>
          <Link href="/#experience" className="rounded-full px-4 py-2.5 text-fg/85 transition hover:bg-white/10 hover:text-fg">Experience</Link>
          <Link href="/#about" className="rounded-full px-4 py-2.5 text-fg/85 transition hover:bg-white/10 hover:text-fg">About</Link>
          <a href="#contact" className="btn-primary ml-2 rounded-full px-5 py-2.5 font-medium text-white">
            Let&apos;s talk
          </a>
        </div>

        <button
          type="button"
          className="glass flex size-11 items-center justify-center rounded-full md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span className="relative block h-3 w-5" aria-hidden="true">
            <span className={`absolute left-0 h-0.5 w-5 rounded bg-fg transition ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute top-1.5 left-0 h-0.5 w-5 rounded bg-fg transition ${open ? "opacity-0" : ""}`} />
            <span className={`absolute left-0 h-0.5 w-5 rounded bg-fg transition ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </button>
      </nav>

      <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -16, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -16, scale: 0.97 }}
          transition={{ type: "spring", stiffness: 320, damping: 28 }}
          className="nav-bar mx-auto mt-3 max-h-[calc(100vh-110px)] max-w-[1240px] overflow-y-auto rounded-3xl p-3 md:hidden">
          {servicePages.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 font-serif text-3xl hover:bg-white/10">
              {s.label}
            </Link>
          ))}
          <Link href="/#portfolio" onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 font-serif text-3xl hover:bg-white/10">Portfolio</Link>
          <Link href="/#experience" onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 font-serif text-3xl hover:bg-white/10">Experience</Link>
          <Link href="/#about" onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 font-serif text-3xl hover:bg-white/10">About</Link>
          <a href="#contact" onClick={() => setOpen(false)} className="btn-primary mt-3 block rounded-2xl py-4 text-center font-medium text-white">
            Let&apos;s talk
          </a>
        </motion.div>
      )}
      </AnimatePresence>
    </motion.header>
  );
}
