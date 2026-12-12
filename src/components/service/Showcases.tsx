import Image, { type StaticImageData } from "next/image";
import type { ShowcaseKind } from "@/content/services";
import { img, reels } from "@/content/images";
import { Reel } from "../Reel";
import { designs, type DesignKey } from "../designs/Designs";
import { Reveal } from "../Reveal";

function Photo({
  src,
  alt,
  ratio,
  caption,
  sizes = "(min-width: 768px) 50vw, 100vw",
  children,
}: {
  src: StaticImageData;
  alt: string;
  ratio: string;
  caption?: string;
  sizes?: string;
  children?: React.ReactNode;
}) {
  return (
    <figure>
      <div className={`group relative overflow-hidden rounded-[24px] bg-white/[0.04] ${ratio}`}>
        <Image src={src} alt={alt} fill sizes={sizes} placeholder="blur" className="object-cover transition duration-[1.2s] ease-out group-hover:scale-[1.03]" />
        {children}
      </div>
      {caption && <figcaption className="mt-2 text-xs text-muted">{caption}</figcaption>}
    </figure>
  );
}

function Table({ head, rows, highlight }: { head: string[]; rows: string[][]; highlight?: number }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[520px] text-[15px]">
        <thead>
          <tr className="border-b border-white/25 text-left text-xs tracking-widest text-muted uppercase">
            {head.map((h, i) => (
              <th key={h} className={`pb-3 font-normal ${i > 0 ? "text-right" : ""}`}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]} className="border-b border-line">
              {r.map((c, i) => (
                <td key={i} className={`py-4 ${i > 0 ? "text-right tabular-nums" : ""} ${i === highlight ? "font-serif text-xl text-accent" : ""}`}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Sub({ children, note }: { children: React.ReactNode; note?: string }) {
  return (
    <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
      <h3 className="font-serif text-3xl md:text-4xl">{children}</h3>
      {note && <span className="text-sm text-muted">{note}</span>}
    </div>
  );
}

function Social() {
  return (
    <div className="flex flex-col gap-24">
      <div id="organic" className="grid gap-6 md:grid-cols-12">
        <Reveal className="md:col-span-4">
          <Sub>Organic — content for the feed</Sub>
          <p className="max-w-sm leading-relaxed text-muted">
            Reels, carousels and stories planned around a few clear content pillars, shot simply and edited to stop the
            scroll. Consistency beats virality — the calendar below is how it stays consistent.
          </p>
        </Reveal>
        <Reveal delay={80} className="md:col-span-4">
          <Photo src={img.latteMarble} alt="Cappuccino with latte art on a marble table" ratio="aspect-[4/5]" caption="Saffron & Sage — product shots for the feed" sizes="(min-width: 768px) 33vw, 100vw" />
        </Reveal>
        <Reveal delay={160} className="md:col-span-4 md:mt-24">
          <Photo src={img.scarves} alt="Scarves in soft colours hanging on a rack" ratio="aspect-[4/5]" caption="Hayaa — Eid collection content" sizes="(min-width: 768px) 33vw, 100vw" />
        </Reveal>
      </div>

      <Reveal>
        <Sub note="Two weeks · sample">Content calendar</Sub>
        <Table
          head={["Week", "Mon", "Wed", "Fri", "Sun"]}
          rows={[
            ["Week 1", "Reel — behind the scenes", "Carousel — tips", "Reel — product", "Story poll"],
            ["Week 2", "UGC ad test", "Reel — trend", "Carousel — reviews", "Live Q&A"],
          ]}
        />
      </Reveal>

      <Reveal id="paid">
        <Sub note="Meta Ads · last 30 days · sample">Paid — campaign results</Sub>
        <Table
          head={["Campaign", "Objective", "Spend", "ROAS"]}
          rows={[
            ["Prospecting — broad", "Sales", "Rs [XX]K", "[X.X]×"],
            ["Retargeting — 30 days", "Sales", "Rs [XX]K", "[X.X]×"],
            ["Lookalike 1%", "Leads", "Rs [XX]K", "[X.X]×"],
          ]}
          highlight={3}
        />
      </Reveal>
    </div>
  );
}

function Digital() {
  return (
    <div className="grid gap-12 md:grid-cols-12">
      <Reveal className="md:col-span-5">
        <Photo src={img.coffeeTable} alt="Coffee cups and cake on a café table" ratio="aspect-[4/5]" caption="Case: neighbourhood café, local SEO" sizes="(min-width: 768px) 40vw, 100vw" />
      </Reveal>
      <div className="flex flex-col gap-14 md:col-span-6 md:col-start-7">
        <Reveal>
          <Sub>From page three to the map pack</Sub>
          <p className="leading-relaxed text-muted">
            The café had great reviews but no presence on Google. I rebuilt the Business Profile, fixed the website&apos;s
            basics, wrote location pages and set up a simple routine for collecting reviews.
          </p>
        </Reveal>
        <Reveal delay={80}>
          <Table
            head={["Keyword", "Before", "After"]}
            rows={[
              ["café in [area]", "#[XX]", "#[X]"],
              ["best coffee [city]", "#[XX]", "#[X]"],
              ["breakfast near me", "—", "#[X]"],
            ]}
            highlight={2}
          />
        </Reveal>
        <Reveal delay={140} className="grid grid-cols-3 gap-4 border-t border-white/25 pt-6">
          {[
            ["+[XX]%", "calls from Google"],
            ["+[XX]%", "direction requests"],
            ["[XX]%", "email open rate"],
          ].map(([v, l]) => (
            <div key={l}>
              <div className="font-serif text-4xl md:text-5xl">{v}</div>
              <div className="mt-1 text-sm text-muted">{l}</div>
            </div>
          ))}
        </Reveal>
      </div>
    </div>
  );
}

function Design() {
  return (
    <div className="grid gap-6 md:grid-cols-12">
      <Reveal className="md:col-span-7">
        <Photo src={img.skincare} alt="Skincare products on a tray" ratio="aspect-square" caption="Skincare line — packaging & launch posts" />
      </Reveal>
      {/* A real type & colour sheet, the kind delivered with every brand kit */}
      <Reveal delay={80} className="flex flex-col justify-between gap-8 glass-strong rounded-[24px] p-8 md:col-span-5">
        <span className="text-xs tracking-widest text-muted uppercase">Brand sheet — sample</span>
        <div>
          <div className="font-serif text-8xl leading-none">Aa</div>
          <div className="mt-3 text-sm text-muted">Instrument Serif / Inter Tight — sample</div>
        </div>
        <div className="grid grid-cols-4 gap-2 text-[11px]">
          {[
            ["#0C0C26", "Night", "text-white"],
            ["#5B7CFF", "Blue", "text-white"],
            ["#8B5CF6", "Violet", "text-white"],
            ["#EEF0FF", "Mist", "text-[#06061a]"],
          ].map(([c, n, t]) => (
            <div key={c} className={`flex aspect-[3/4] flex-col justify-end border border-white/20 p-2 ${t}`} style={{ background: c }}>
              <b>{n}</b>
              {c}
            </div>
          ))}
        </div>
      </Reveal>
      <Reveal className="md:col-span-4">
        <Photo src={img.espresso} alt="Espresso machine in a café lit with red light" ratio="aspect-[3/4]" caption="Café — menu & signage" sizes="(min-width: 768px) 33vw, 100vw" />
      </Reveal>
      <Reveal delay={80} className="md:col-span-8">
        <Photo src={img.serumBlank} alt="Serum bottle with a blank label ready for branding" ratio="aspect-[4/3] md:aspect-[16/11]" caption="Label mockup — Noorah serum" sizes="(min-width: 768px) 66vw, 100vw" />
      </Reveal>
    </div>
  );
}

function ToolCard({ k, tool, note, ratio }: { k: DesignKey; tool: string; note: string; ratio: string }) {
  const D = designs[k];
  return (
    <figure className="glow glass flex h-full flex-col rounded-[28px] p-2">
      <div className={`relative overflow-hidden rounded-[20px] ${ratio}`} role="img" aria-label={`${tool} editing workspace`}>
        <D />
      </div>
      <figcaption className="flex items-baseline justify-between gap-3 px-3 pt-3 pb-1.5">
        <span className="font-serif text-2xl">{tool}</span>
        <span className="text-right text-xs text-muted">{note}</span>
      </figcaption>
    </figure>
  );
}

function Video() {
  const screens = [
    { ...reels.editCursor, cap: "Trimming on the timeline" },
    { ...reels.editMonitor, cap: "Checking colour scopes" },
    { ...reels.editScreen, cap: "Grading a food ad" },
  ];
  return (
    <div className="flex flex-col gap-6">
      <Reveal>
        <ToolCard k="toolPremiere" tool="Adobe Premiere Pro" note="YouTube, long-form & ads · colour & sound" ratio="aspect-video" />
      </Reveal>
      <div className="grid gap-6 md:grid-cols-[1.75fr_1fr]">
        <Reveal>
          <ToolCard k="toolCanva" tool="Canva" note="Quick branded reels & templates" ratio="aspect-video" />
        </Reveal>
        <Reveal delay={80}>
          <ToolCard k="toolCapcut" tool="CapCut" note="Fast social edits & captions" ratio="aspect-[9/16] md:aspect-auto md:flex-1" />
        </Reveal>
      </div>
      <Reveal className="mt-10">
        <Sub note="Real screen recordings · sample clips">On the edit</Sub>
      </Reveal>
      <div className="grid gap-6 md:grid-cols-3">
        {screens.map((c, i) => (
          <Reveal key={c.cap} delay={i * 80}>
            <figure>
              <div className="relative aspect-video overflow-hidden rounded-[24px]">
                <Reel src={c.src} poster={c.poster} label={c.cap} />
              </div>
              <figcaption className="mt-2 text-xs text-muted">{c.cap}</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-4 flex flex-wrap gap-2 text-sm">
        {["Adobe Premiere Pro", "After Effects", "Canva", "CapCut", "DaVinci Resolve (colour)", "Audition (sound)"].map((t) => (
          <span key={t} className="glass rounded-full px-4 py-2">
            {t}
          </span>
        ))}
      </Reveal>
    </div>
  );
}

function IT() {
  const cases = [
    { t: "Office network rebuild", p: "Wi-Fi dropping across [X] floors.", a: "New firewall, managed switches, mesh access points, separate guest network.", r: "Downtime down [XX]%" },
    { t: "Email & files to the cloud", p: "Ageing local server, no remote access.", a: "[XX] users moved to Microsoft 365 over a weekend.", r: "Zero data lost" },
    { t: "Backup & security", p: "No backups, shared passwords.", a: "Daily automated backups, MFA on every account, staff training.", r: "Restore in under [X] hours" },
  ];
  return (
    <div className="flex flex-col gap-20">
      <div className="grid gap-12 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <Photo src={img.switchBlue} alt="Ethernet cables neatly connected to a network switch" ratio="aspect-[4/3]" caption="Core switch — re-cabled and labelled" sizes="(min-width: 768px) 40vw, 100vw" />
        </Reveal>
        {/* Simple network map */}
        <Reveal delay={80} className="md:col-span-6 md:col-start-7">
          <Sub note="Typical small office">Network map</Sub>
          <ol className="flex flex-col text-lg">
            {[
              ["Internet", "Fibre + backup line"],
              ["Firewall", "VPN for remote staff"],
              ["Core switch", "Separate staff & guest networks"],
              ["Access points · PCs · printers · CCTV", "[XX] devices, all inventoried"],
              ["Cloud", "Microsoft 365 / Google Workspace, daily backup"],
            ].map(([a, b], i, arr) => (
              <li key={a} className="grid grid-cols-[28px_1fr] gap-4">
                <span className="flex flex-col items-center" aria-hidden="true">
                  <span className="mt-2 size-2.5 rounded-full bg-violet shadow-[0_0_10px_#a78bfa]" />
                  {i < arr.length - 1 && <span className="w-px flex-1 bg-white/20" />}
                </span>
                <span className="pb-6">
                  {a}
                  <span className="block text-sm text-muted">{b}</span>
                </span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
      <div className="grid gap-10 border-t border-white/25 pt-10 md:grid-cols-3">
        {cases.map((c, i) => (
          <Reveal key={c.t} delay={i * 80} className="flex flex-col gap-4">
            <span className="text-xs tabular-nums text-muted">Case 0{i + 1}</span>
            <h3 className="font-serif text-3xl leading-tight">{c.t}</h3>
            <p className="text-[15px] leading-relaxed"><span className="text-muted">Problem — </span>{c.p}</p>
            <p className="text-[15px] leading-relaxed"><span className="text-muted">What I did — </span>{c.a}</p>
            <p className="mt-auto font-serif text-2xl text-accent italic">{c.r}</p>
          </Reveal>
        ))}
      </div>
      <Reveal className="text-[15px]">
        <span className="mr-3 text-xs tracking-widest text-muted uppercase">Certifications</span>
        [CCNA] · [Microsoft 365 Administrator] · [CompTIA A+]
      </Reveal>
    </div>
  );
}

export const showcases: Record<ShowcaseKind, () => React.ReactNode> = {
  social: Social,
  digital: Digital,
  design: Design,
  video: Video,
  it: IT,
};
