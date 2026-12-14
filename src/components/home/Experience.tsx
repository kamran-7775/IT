import { experience, site } from "@/content/site";
import { Label } from "../Label";
import { CountUp, Item, Stagger } from "../motion";
import { Reveal } from "../Reveal";

// The teams Amna leads as IT Manager at DEPLLC, plus her place in management
const focus = ["Graphic design team", "Web development team", "SEO team (on-page & off-page)", "Management"];

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-[1240px] scroll-mt-28 px-4 pt-20 pb-10 md:px-6 md:pt-24 md:pb-12">
      <Label n="06">Experience</Label>
      <div className="mt-10 grid gap-5 md:mt-12 md:gap-6 lg:grid-cols-12">
        {/* Left: the big number, then the teams she looks after */}
        <div className="flex flex-col gap-5 md:gap-6 lg:col-span-5">
          <Reveal className="glow glass-strong relative flex flex-col gap-6 overflow-hidden rounded-[28px] p-6 md:rounded-[32px] md:p-8">
            <div className="absolute -top-24 -right-24 size-72 rounded-full bg-[#7c3aed] opacity-40 blur-3xl" aria-hidden="true" />
            <span className="text-xs tracking-widest text-muted uppercase">Currently</span>
            <div className="flex items-end gap-5">
              <CountUp value={`${site.years}+`} duration={2} className="text-gradient block shrink-0 pt-2 pr-1 font-serif text-[110px] leading-[0.9] md:text-[140px]" />
              <p className="pb-1 font-serif text-2xl leading-tight md:text-3xl">years making technology and teams work together.</p>
            </div>
            <div className="flex items-center gap-4 rounded-2xl border border-line bg-white/[0.04] p-4">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#5b7cff] to-[#8b5cf6] font-serif text-xl">IT</span>
              <span>
                <span className="block font-medium">
                  {site.currentRole}, {site.company}
                </span>
                <span className="text-sm text-muted">Since 2024 · Team Lead before that</span>
              </span>
            </div>
          </Reveal>
          <Reveal delay={140} className="glass rounded-[28px] p-6 md:rounded-[32px] md:p-8">
            <h3 className="text-xs tracking-widest text-muted uppercase">What I look after day to day</h3>
            <Stagger gap={0.06} className="mt-5 grid gap-2 sm:grid-cols-2">
              {focus.map((f) => (
                <Item key={f} className="shine rounded-2xl border border-line bg-white/[0.03] px-4 py-3 text-sm">
                  {f}
                </Item>
              ))}
            </Stagger>
          </Reveal>
        </div>

        {/* Right: the timeline */}
        <Reveal delay={80} className="glass rounded-[28px] p-6 md:rounded-[32px] md:p-8 lg:col-span-7">
          <Stagger as="ol" gap={0.18} className="flex flex-col">
            {experience.map((e, i) => (
              <Item as="li" key={e.role + e.when} className="grid grid-cols-[24px_1fr] gap-5">
                <span className="flex flex-col items-center" aria-hidden="true">
                  <span className={`mt-2 size-3 rounded-full ${e.current ? "bg-emerald-400 shadow-[0_0_14px_#34d399]" : "bg-violet/70"}`} />
                  {i < experience.length - 1 && <span className="w-px flex-1 bg-gradient-to-b from-white/30 to-white/5" />}
                </span>
                <div className={i < experience.length - 1 ? "pb-8 md:pb-10" : ""}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-serif text-3xl leading-tight">{e.role}</h3>
                    <span className={`rounded-full px-3 py-1 text-xs ${e.current ? "bg-emerald-400/15 text-emerald-300" : "bg-white/10 text-muted"}`}>{e.when}</span>
                  </div>
                  <p className="mt-1 text-sm text-violet">{e.org}</p>
                  <p className="mt-3 leading-relaxed text-muted">{e.body}</p>
                </div>
              </Item>
            ))}
          </Stagger>
        </Reveal>
      </div>
    </section>
  );
}
