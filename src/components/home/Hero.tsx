import Image from "next/image";
import { servicePages } from "@/content/services";
import { heroStats, marquee, site } from "@/content/site";
import { CountUp, Magnetic, PopIn, Tilt } from "../motion";
import { Reveal } from "../Reveal";
import { HomeDeck } from "./HomeDeck";

export function Hero() {
  return (
    <section id="top" className="relative pt-32 md:pt-40">
      <div className="hero-glow pointer-events-none absolute inset-x-0 top-0 -z-[1] h-[1000px]" aria-hidden="true" />
      <div className="hero-grid pointer-events-none absolute inset-x-0 top-0 -z-[1] h-[900px]" aria-hidden="true" />
      <div className="mx-auto grid max-w-[1240px] items-center gap-16 px-4 md:px-6 lg:grid-cols-[1.15fr_1fr]">
        <div className="flex flex-col gap-8">
          {/* Greeting with name and role; on phones and tablets the round picture sits on the right */}
          <Reveal className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-muted lg:text-lg">Assalam-o-Alaikum</p>
              <h1 className="mt-1 font-serif text-[clamp(26px,7.5vw,40px)] leading-[1.05] tracking-[-0.01em] lg:mt-2 lg:text-7xl lg:leading-[0.95]">
                This is <span className="text-gradient italic">{site.name}</span>
              </h1>
              <span className="glow glass mt-3 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] lg:mt-5 lg:px-4 lg:py-2">
                <span className="text-gradient font-semibold">{site.currentRole}</span>
                <span className="text-muted">@ {site.company}</span>
              </span>
            </div>
            {site.portraitFace ? (
              <div className="size-28 shrink-0 rounded-full bg-gradient-to-br from-[#4f6bff] via-[#7c3aed] to-[#c084fc] p-[3px] shadow-[0_20px_60px_-15px_rgb(124_58_237/0.7)] sm:size-36 lg:hidden">
                <div className="size-full overflow-hidden rounded-full bg-[radial-gradient(circle_at_30%_20%,#3b3fae,#16154a_70%)]">
                  <Image src={site.portraitFace} alt={`Portrait of ${site.name}`} sizes="144px" loading="eager" className="size-full object-cover" />
                </div>
              </div>
            ) : null}
          </Reveal>
          <Reveal delay={120}>
            {/* Justified so both edges of the paragraph line up; the last line stays left */}
            <p className="max-w-[560px] text-justify text-[15.5px] leading-[1.75] sm:text-lg sm:leading-relaxed text-muted hyphens-auto [text-align-last:left]">
              For <span className="text-fg">{site.years} years</span> I&apos;ve worked at <span className="text-fg">{site.company}</span>, first as
              a Team Lead and, for the last two years, as <span className="text-fg">{site.currentRole}</span>, leading the graphic design,
              web development and SEO teams. Alongside that, I help brands grow online through social media marketing (organic and
              paid), digital marketing, graphic design and video editing. You get the strategy, the creative work and the systems
              behind them from one person who understands how they fit together.
            </p>
          </Reveal>
          {/* Phones: the two buttons side by side, one left and one right */}
          <Reveal delay={180} className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
            <Magnetic className="w-full sm:w-auto">
              <a href="#portfolio" className="btn-primary shine block rounded-full px-4 py-3.5 text-center text-[15px] font-medium whitespace-nowrap text-white sm:inline-block sm:px-7 sm:py-4 sm:text-base">
                Explore my work ↓
              </a>
            </Magnetic>
            <Magnetic className="w-full sm:w-auto">
              <a href="#contact" className="glass block rounded-full px-4 py-3.5 text-center text-[15px] font-medium whitespace-nowrap transition hover:bg-white/15 sm:inline-block sm:px-7 sm:py-4 sm:text-base">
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

        {/* Portrait — the full picture shows on desktop; phones and tablets get the round picture above */}
        <Reveal delay={120} className={`relative mx-auto w-full max-w-[440px] px-6 ${site.portrait ? "hidden lg:block" : ""}`}>
          <div className="absolute inset-6 -z-10 rounded-[48px] bg-gradient-to-br from-[#4f6bff] via-[#7c3aed] to-[#c084fc] opacity-60 blur-3xl" aria-hidden="true" />
          {site.portrait ? (
            // Amna's cut-out photo, standing straight on the hero background — no frame, nothing on top
            <Image
              src={site.portrait}
              alt={`Portrait of ${site.name}`}
              sizes="(min-width: 1024px) 392px, 90vw"
              loading="eager"
              className="mx-auto block h-auto w-full max-w-[360px] drop-shadow-[0_30px_50px_rgb(10_5_40/0.7)]"
            />
          ) : (
            <Tilt max={8}>
              <div className="glow glass-strong rounded-[40px] p-3">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[30px] bg-[radial-gradient(circle_at_30%_20%,#3b3fae,#16154a_55%,#0b0a26)]">
                  {/* Space kept for Amna's photo — add it in src/content/site.ts */}
                  <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
                    <div className="absolute size-72 rounded-full border border-white/10" />
                    <div className="absolute size-52 rounded-full border border-dashed border-white/15" />
                    <svg viewBox="0 0 24 24" className="relative size-28 text-white/25" fill="currentColor">
                      <path d="M12 2.5c-3 0-5.4 2.5-5.4 5.6 0 1.3.4 2.5 1.1 3.5-.6.5-1 1.3-1 2.1v.3c-2.4 1.1-4.2 3.6-4.2 6.5v1h19v-1c0-2.9-1.8-5.4-4.2-6.5v-.3c0-.8-.4-1.6-1-2.1.7-1 1.1-2.2 1.1-3.5 0-3.1-2.4-5.6-5.4-5.6z" />
                    </svg>
                  </div>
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
          )}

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
