import { clients, intro, quote, toolkit } from "@/content/site";
import { Label } from "../Label";
import { Item, Stagger } from "../motion";
import { Reveal } from "../Reveal";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-[1240px] px-4 py-20 md:px-6 md:py-28">
      <Label n="07">About</Label>
      <div className="mt-12 grid gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <p className="font-serif text-4xl leading-[1.08] md:text-[56px]">{intro.lead}</p>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted">{intro.body}</p>
        </Reveal>
        <div className="flex flex-col gap-4 lg:col-span-5">
          <Reveal delay={80} x={40} y={0} className="glow glass-strong rounded-[28px] p-7">
            <p className="font-serif text-2xl leading-snug italic">“{quote.text}”</p>
            <p className="mt-4 text-sm text-muted">— {quote.by}</p>
          </Reveal>
          <Reveal delay={160} x={40} y={0} className="glass rounded-[28px] p-7 text-[15px]">
            <h3 className="mb-2 text-xs tracking-widest text-muted uppercase">Worked with</h3>
            <p className="leading-relaxed">{clients.join(" · ")}</p>
            <h3 className="mt-6 mb-2 text-xs tracking-widest text-muted uppercase">Toolkit</h3>
            <Stagger gap={0.04} className="flex flex-wrap gap-2">
              {toolkit.map((t) => (
                <Item as="span" key={t} className="rounded-full border border-line px-3 py-1 text-xs">{t}</Item>
              ))}
            </Stagger>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
