"use client";

import { useState } from "react";
import { site } from "@/content/site";
import { sendEnquiry } from "@/app/contact-actions";
import { motion } from "motion/react";
import { GmailIcon, LinkedInIcon, PhoneIcon, WhatsAppIcon } from "./ContactIcons";
import { Magnetic, SplitWords } from "./motion";
import { Reveal } from "./Reveal";

const interests = ["Organic social", "Paid ads", "Digital marketing", "Graphic design", "Video editing", "Branding"];

export function Contact() {
  const [picked, setPicked] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const toggle = (s: string) => setPicked((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]));

  // Opens WhatsApp with the enquiry already typed out, and emails the same enquiry to Amna's Gmail.
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const get = (k: string) => String(f.get(k) ?? "");
    const text = `Hi ${site.firstName}! I'm ${get("name")}${get("brand") ? ` from ${get("brand")}` : ""}.\nInterested in: ${picked.join(", ") || "-"}\n\n${get("message")}`;
    // Opened straight away, inside the click, so the browser doesn't block it
    window.open(`${site.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    setStatus("sending");
    try {
      const res = await sendEnquiry({ name: get("name"), contact: get("contact"), brand: get("brand"), interests: picked, message: get("message"), website: get("website") });
      setStatus(res.ok ? "sent" : "failed");
      if (res.ok) {
        form.reset();
        setPicked([]);
      }
    } catch {
      setStatus("failed");
    }
  };

  const field =
    "w-full rounded-2xl border border-line bg-white/[0.04] px-4 py-3.5 text-fg outline-none transition placeholder:text-muted/60 focus:border-violet focus:bg-white/[0.07]";

  return (
    <section id="contact" className="mx-auto max-w-[1240px] scroll-mt-28 px-4 py-10 md:px-6 md:py-12">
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
              <a href={`mailto:${site.email}`} className="link-draw mt-4 inline-flex items-center gap-2.5 text-lg break-all md:text-xl">
                <GmailIcon className="size-5 shrink-0" />
                {site.email}
              </a>
              <div className="mt-5 flex flex-wrap gap-2 text-sm">
                <a href={site.whatsapp} target="_blank" rel="noreferrer" className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 transition hover:bg-white/15">
                  <WhatsAppIcon className="size-4" />
                  WhatsApp
                </a>
                <a href="tel:+923164656966" className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 transition hover:bg-white/15">
                  <PhoneIcon className="size-3.5" />
                  Call
                </a>
                <a href={`mailto:${site.email}`} className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 transition hover:bg-white/15">
                  <GmailIcon className="size-4" />
                  Gmail
                </a>
                {site.socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 transition hover:bg-white/15">
                    {s.label === "LinkedIn" && <LinkedInIcon className="size-4" />}
                    {s.label}
                  </a>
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
                  Your email or phone
                  <input name="contact" required className={field} placeholder="So I can reply to you" />
                </label>
                <label className="flex flex-col gap-2 text-sm text-muted sm:col-span-2">
                  Business / brand
                  <input name="brand" className={field} placeholder="Brand name (optional)" />
                </label>
                {/* Left empty by people; bots fill it in and get ignored */}
                <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] size-px opacity-0" />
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
                Send message →
              </motion.button>
              <p className="min-h-5 text-center text-sm" role="status" aria-live="polite">
                {status === "sending" && <span className="text-muted">Sending to {site.firstName}&apos;s email too…</span>}
                {status === "sent" && <span className="text-emerald-300">Thank you! Your message has also been emailed to {site.firstName}.</span>}
                {status === "failed" && (
                  <span className="text-amber-300">
                    The email didn&apos;t go through, but your WhatsApp message is ready. You can also write to{" "}
                    <a href={`mailto:${site.email}`} className="underline">{site.email}</a>.
                  </span>
                )}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
