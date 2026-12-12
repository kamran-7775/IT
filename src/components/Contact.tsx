"use client";

import { useState } from "react";
import { site } from "@/content/site";
import { motion } from "motion/react";
import { Magnetic, SplitWords } from "./motion";
import { Reveal } from "./Reveal";

const interests = ["Organic social", "Paid ads", "Digital marketing", "Graphic design", "Video editing", "Branding"];

export function Contact() {
  const [picked, setPicked] = useState<string[]>([]);
  const toggle = (s: string) => setPicked((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]));

  // No backend needed: opens WhatsApp with the enquiry already typed out.
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const text = `Hi ${site.firstName}! I'm ${f.get("name")}${f.get("brand") ? ` from ${f.get("brand")}` : ""}.\nInterested in: ${picked.join(", ") || "-"}\n\n${f.get("message") || ""}`;
    window.open(`${site.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };

  const field =
    "w-full rounded-2xl border border-line bg-white/[0.04] px-4 py-3.5 text-fg outline-none transition placeholder:text-muted/60 focus:border-violet focus:bg-white/[0.07]";

  return (
    <section id="contact" className="mx-auto max-w-[1240px] px-4 py-20 md:px-6 md:py-28">
      <div className="glass-strong relative overflow-hidden rounded-[28px] md:rounded-[40px]">
        <div className="absolute -top-40 -right-20 size-[480px] rounded-full bg-[#7c3aed] opacity-40 blur-[120px]" aria-hidden="true" />
        <div className="absolute -bottom-40 -left-20 size-[420px] rounded-full bg-[#3b4cff] opacity-40 blur-[120px]" aria-hidden="true" />
        <div className="relative grid gap-10 p-5 sm:p-8 md:gap-12 md:p-14 lg:grid-cols-2">
          <Reveal className="flex flex-col justify-between gap-10">
            <div>
              <span className="text-[13px] text-muted">{site.availability}</span>
              <h2 className="mt-4 font-serif text-6xl leading-[0.92] md:text-[96px]">
                <SplitWords text="Have a project in mind?" accent="in mind?" />
              </h2>
            </div>
            <div>
              <Magnetic strength={0.15}>
                <a href={site.whatsapp} target="_blank" rel="noreferrer" className="link-draw font-serif text-3xl md:text-5xl">{site.phone}</a>
              </Magnetic>
              <p className="mt-2 text-sm text-muted">Call or WhatsApp</p>
              <div className="mt-5 flex flex-wrap gap-2 text-sm">
                <a href={site.whatsapp} target="_blank" rel="noreferrer" className="glass rounded-full px-4 py-2 transition hover:bg-white/15">WhatsApp</a>
                <a href="tel:+923164656966" className="glass rounded-full px-4 py-2 transition hover:bg-white/15">Call</a>
                {site.socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="glass rounded-full px-4 py-2 transition hover:bg-white/15">{s.label}</a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <form onSubmit={submit} className="glass flex flex-col gap-5 rounded-[24px] p-5 sm:rounded-[28px] md:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="flex flex-col gap-2 text-sm text-muted">
                  Your name
                  <input name="name" required className={field} placeholder="Ali Khan" />
                </label>
                <label className="flex flex-col gap-2 text-sm text-muted">
                  Business / brand
                  <input name="brand" className={field} placeholder="Brand name (optional)" />
                </label>
              </div>
              <fieldset>
                <legend className="mb-3 text-sm text-muted">What do you need?</legend>
                <div className="flex flex-wrap gap-2">
                  {interests.map((s) => (
                    <motion.button
                      key={s}
                      type="button"
                      whileTap={{ scale: 0.9 }}
                      whileHover={{ y: -2 }}
                      aria-pressed={picked.includes(s)}
                      onClick={() => toggle(s)}
                      className={`min-h-11 rounded-full border px-4 text-sm transition ${
                        picked.includes(s) ? "border-transparent bg-gradient-to-r from-[#5b7cff] to-[#8b5cf6] text-white" : "border-line hover:bg-white/10"
                      }`}
                    >
                      {s}
                    </motion.button>
                  ))}
                </div>
              </fieldset>
              <label className="flex flex-col gap-2 text-sm text-muted">
                Tell me a little about it
                <textarea name="message" rows={4} className={`${field} resize-none`} placeholder="Brand, goals, budget, timeline" />
              </label>
              <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} className="btn-primary shine mt-1 rounded-full py-4 font-medium text-white">
                Send on WhatsApp →
              </motion.button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
