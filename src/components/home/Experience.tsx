import Link from "next/link";
import { experience, site } from "@/content/site";
import { Label } from "../Label";
import { Reveal } from "../Reveal";

const focus = ["Networks & firewalls", "Microsoft 365 / Workspace", "Backups & recovery", "Cyber security", "Helpdesk & users", "Devices & vendors"];

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-[1240px] scroll-mt-28 px-4 py-20 md:px-6 md:py-28">
      <Label n="06">Experience</Label>
      <div className="mt-12 grid gap-6 lg:grid-cols-12">
        {/* Big number card */}
        <Reveal className="glow glass-strong relative flex flex-col justify-between gap-10 overflow-hidden rounded-[32px] p-8 lg:col-span-5">
          <div className="absolute -top-24 -right-24 size-72 rounded-full bg-[#7c3aed] opacity-40 blur-3xl" aria-hidden="true" />
          <span className="text-xs tracking-widest text-muted uppercase">Currently</span>
          <div>
            <div className="text-gradient font-serif text-[150px] leading-[0.8] md:text-[190px]">{site.years}+</div>
            <p className="mt-4 font-serif text-3xl leading-tight">years making technology and teams work together.</p>
          </div>
          <div className="flex items-center gap-4 rounded-2xl border border-line bg-white/[0.04] p-4">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#5b7cff] to-[#8b5cf6] font-serif text-xl">IT</span>
            <span>
              <span className="block font-medium">
                {site.currentRole}, {site.company}
              </span>
              <span className="text-sm text-muted">Present · full-time</span>
            </span>
          </div>
        </Reveal>

        {/* Timeline */}
        <div className="flex flex-col gap-6 lg:col-span-7">
          <Reveal delay={80} className="glass rounded-[32px] p-6 md:p-8">
            <ol className="flex flex-col">
              {experience.map((e, i) => (
                <li key={e.role + e.when} className="grid grid-cols-[24px_1fr] gap-5">
                  <span className="flex flex-col items-center" aria-hidden="true">
                    <span className={`mt-2 size-3 rounded-full ${e.current ? "bg-emerald-400 shadow-[0_0_14px_#34d399]" : "bg-violet/70"}`} />
                    {i < experience.length - 1 && <span className="w-px flex-1 bg-gradient-to-b from-white/30 to-white/5" />}
                  </span>
                  <div className={i < experience.length - 1 ? "pb-8" : ""}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-serif text-3xl leading-tight">{e.role}</h3>
                      <span className={`rounded-full px-3 py-1 text-xs ${e.current ? "bg-emerald-400/15 text-emerald-300" : "bg-white/10 text-muted"}`}>{e.when}</span>
                    </div>
                    <p className="mt-1 text-sm text-violet">{e.org}</p>
                    <p className="mt-3 leading-relaxed text-muted">{e.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal delay={140} className="glass rounded-[32px] p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h3 className="text-xs tracking-widest text-muted uppercase">What I look after day to day</h3>
              <Link href="/services/it-management" className="link-draw text-sm">
                IT Management →
              </Link>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-2 md:grid-cols-3">
              {focus.map((f) => (
                <span key={f} className="shine rounded-2xl border border-line bg-white/[0.03] px-4 py-3 text-sm">
                  {f}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
