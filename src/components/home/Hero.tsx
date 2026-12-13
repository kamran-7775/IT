import Image from "next/image";
import { servicePages } from "@/content/services";
import { heroBadges, heroStats, marquee, site } from "@/content/site";
import { reels } from "@/content/images";
import { Reel } from "../Reel";
import { CountUp, Magnetic, PopIn, SplitWords, Tilt } from "../motion";
import { Reveal } from "../Reveal";
import { HomeDeck } from "./HomeDeck";
// Positions of the floating glass badges around the portrait.
// Outside the frame where there is room (tablet single column, wide desktop); tucked in on 1024px laptops.
const badgeSpots = [
  "-left-20 lg:-left-2 xl:-left-20 top-[2%]",
  "-right-16 lg:-right-2 xl:-right-16 top-[16%]",
  "-left-24 lg:-left-2 xl:-left-24 top-[60%]",
  "-right-20 lg:-right-2 xl:-right-20 top-[78%]",
];

export function Hero() {
  return (
    <section id="top" className="relative pt-32 md:pt-40">
      <div className="hero-grid pointer-events-none absolute inset-x-0 top-0 -z-[1] h-[900px]" aria-hidden="true" />
      <div className="mx-auto grid max-w-[1240px] items-center gap-16 px-4 md:px-6 lg:grid-cols-[1.15fr_1fr]">
        <div className="flex flex-col gap-8">
          <Reveal className="flex flex-wrap gap-2">
            <span className="glass inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-[13px] text-muted">
              <span className="pulse-dot size-2 rounded-full bg-emerald-400 text-emerald-400" aria-hidden="true" />
              {site.availability}
            </span>
            <span className="glow glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px]">
              <span className="text-gradient font-semibold">{site.currentRole}</span>
              <span className="text-muted">@ {site.company}</span>
            </span>
          </Reveal>
          <Reveal delay={60}>
            <p className="text-lg text-muted">Assalam-o-Alaikum, I&apos;m {site.name} —</p>
            <h1 className="mt-3 font-serif text-[15vw] leading-[0.9] tracking-[-0.02em] sm:text-7xl lg:text-[100px]">
              <SplitWords text="I make brands worth following." accent="worth" delay={150} />
            </h1>
          </Reveal>
          <Reveal delay={120}>
            <p className="max-w-[540px] text-lg leading-relaxed text-muted">
              {site.currentRole} at <span className="text-fg">{site.company}</span> with{" "}
              <span className="text-fg">{site.years} years</span> of experience — and a social media marketer (organic +
              paid), graphic designer and video editor. Strategy, creative and the systems behind them, from one person.
            </p>
          </Reveal>
          <Reveal delay={180} className="flex flex-wrap gap-3">
            <Magnetic>
              <a href="#portfolio" className="btn-primary shine inline-block rounded-full px-7 py-4 font-medium text-white">
                Explore my work ↓
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#contact" className="glass inline-block rounded-full px-7 py-4 font-medium transition hover:bg-white/15">
                Start a project
              </a>
            </Magnetic>
          </Reveal>
          <Reveal delay={240} className="grid max-w-[540px] grid-cols-3 gap-3">
            {heroStats.map((s) => (
              <div key={s.label} className="glow glass shine rounded-2xl px-4 py-4">
                <CountUp value={s.value} className="text-gradient block font-serif text-4xl leading-none" />
                <div className="mt-1.5 text-xs text-muted">{s.label}</div>
              </div>
            ))}
          </Reveal>
        </div>

        {/* Portrait in a glass frame */}
        <Reveal delay={120} className="relative mx-auto w-full max-w-[440px] px-6">
          <div className="absolute inset-6 -z-10 rounded-[48px] bg-gradient-to-br from-[#4f6bff] via-[#7c3aed] to-[#c084fc] opacity-60 blur-3xl" aria-hidden="true" />
          <Tilt max={8}>
          <div className="glow glass-strong rounded-[40px] p-3">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[30px] bg-[radial-gradient(circle_at_30%_20%,#3b3fae,#16154a_55%,#0b0a26)]">
              {site.portrait ? (
                <Image src={site.portrait} alt={`Portrait of ${site.name}`} fill sizes="(min-width: 1024px) 420px, 90vw" placeholder="blur" loading="eager" className="object-cover" />
              ) : (
                // Space kept for Amna's photo — add it in src/content/site.ts
                <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
                  <div className="absolute size-72 rounded-full border border-white/10" />
                  <div className="absolute size-52 rounded-full border border-dashed border-white/15" />
                  <svg viewBox="0 0 24 24" className="relative size-28 text-white/25" fill="currentColor">
                    <path d="M12 2.5c-3 0-5.4 2.5-5.4 5.6 0 1.3.4 2.5 1.1 3.5-.6.5-1 1.3-1 2.1v.3c-2.4 1.1-4.2 3.6-4.2 6.5v1h19v-1c0-2.9-1.8-5.4-4.2-6.5v-.3c0-.8-.4-1.6-1-2.1.7-1 1.1-2.2 1.1-3.5 0-3.1-2.4-5.6-5.4-5.6z" />
                  </svg>
                </div>
              )}
              <div className="glass absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl px-4 py-3">
                <span>
                  <span className="block font-serif text-2xl leading-none">{site.name}</span>
                  <span className="text-xs text-muted">
                    {site.currentRole} · {site.company}
                  </span>
                </span>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs whitespace-nowrap">{site.years}+ yrs</span>
              </div>
            </div>
          </div>
          </Tilt>

          <div className="glow glass-strong float absolute -right-12 -bottom-14 hidden w-36 rounded-[22px] p-1.5 sm:block" style={{ animationDelay: "-3s" }}>
            <div className="relative aspect-[3/4] overflow-hidden rounded-[16px]">
              <Reel src={reels.latteArt.src} poster={reels.latteArt.poster} label="Sample café brand reel" />
              <span className="absolute top-2 left-2 rounded-full bg-black/60 px-2 py-0.5 text-[10px]">▶ Latest reel</span>
            </div>
          </div>

          {heroBadges.map((b, i) => (
            <PopIn key={b} delay={500 + i * 140} className={`absolute z-10 hidden sm:block ${badgeSpots[i]}`}>
              <span className="glass-strong float block rounded-full px-4 py-2 text-sm whitespace-nowrap" style={{ animationDelay: `${i * -1.4}s` }}>
                {b}
              </span>
            </PopIn>
          ))}
        </Reveal>
      </div>

      {/* Skills ribbon */}
      <div className="marquee-wrap mt-28 overflow-hidden border-y border-line bg-white/[0.02] py-5" aria-label="Skills">
        <ul className="marquee">
          {[...marquee, ...marquee].map((m, i) => (
            <li key={i} className="flex items-center gap-8 pr-8 font-serif text-3xl whitespace-nowrap text-fg/80 md:text-4xl" aria-hidden={i >= marquee.length}>
              {m}
              <span className="text-gradient text-2xl">✦</span>
            </li>
          ))}
        </ul>
      </div>

      <HomeDeck />

      {/* Quick jump to each chapter of the portfolio below */}
      <div className="mx-auto mt-12 flex max-w-[1240px] flex-wrap justify-center gap-2 px-4">
        {servicePages.map((s, i) => (
          <PopIn key={s.slug} delay={i * 90}>
            <Magnetic strength={0.25}>
              <a href={`#${s.slug}`} className="glass block rounded-full px-5 py-2.5 text-sm transition hover:bg-white/15">
                <span className="mr-2 text-violet tabular-nums">0{i + 1}</span>
                {s.label}
              </a>
            </Magnetic>
          </PopIn>
        ))}
      </div>
    </section>
  );
}
