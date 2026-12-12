/**
 * Sample design work, built in code so it stays sharp at any size.
 * Every brand here is a made-up sample brand (Saffron & Sage, Hayaa, Noorah, Brightpath, Qalam).
 * Replace with real client work when available.
 *
 * Each design fills its parent box (the gallery card sets the aspect ratio).
 * Sizes use container units (cqw) so the design scales like an image.
 */
import Image, { type StaticImageData } from "next/image";
import { img, reels } from "@/content/images";

function Frame({ className = "", style, children }: { className?: string; style?: React.CSSProperties; children: React.ReactNode }) {
  return (
    <div className="@container absolute inset-0 overflow-hidden">
      <div className={`absolute inset-0 ${className}`} style={style}>
        {children}
      </div>
    </div>
  );
}

function Pic({ src, className = "", sizes = "400px" }: { src: StaticImageData; className?: string; sizes?: string }) {
  return (
    <div className={`overflow-hidden ${className.includes("absolute") ? "" : "relative"} ${className}`}>
      <Image src={src} alt="" fill sizes={sizes} className="object-cover" />
    </div>
  );
}

const Stars = ({ className = "" }: { className?: string }) => <span className={`tracking-[0.1em] text-[#f5b400] ${className}`}>★★★★★</span>;

/* ───────────────────────── Graphic design ───────────────────────── */

function FlyerCafe() {
  return (
    <Frame className="flex flex-col justify-between p-[7cqw] text-[#3b1d0f]" style={{ background: "#f6e7d3" }}>
      <div className="absolute -top-[22cqw] -right-[22cqw] size-[78cqw] rounded-full bg-[#e8833a]" />
      <div className="absolute bottom-[20cqw] -left-[16cqw] size-[42cqw] rounded-full border-[2.4cqw] border-[#7a8f5a]" />
      <div className="relative text-[3.2cqw] font-semibold tracking-[0.3em] uppercase">Saffron &amp; Sage · Café</div>
      <div className="relative">
        <p className="font-luxe text-[6cqw] italic">You&apos;re invited to our</p>
        <p className="font-alt text-[19cqw] leading-[0.85] font-extrabold tracking-tight uppercase">
          Grand
          <br />
          Opening
        </p>
        <span className="mt-[4cqw] inline-block rounded-full bg-[#3b1d0f] px-[4cqw] py-[1.6cqw] text-[4cqw] font-bold text-[#f6e7d3]">20% off all week</span>
      </div>
      <div className="relative flex items-end justify-between text-[3.2cqw] leading-snug">
        <div>
          <b className="block text-[4.6cqw]">Sat · 14 March</b>10 am onwards
        </div>
        <div className="text-right">
          Free chai for the
          <br />
          first 50 guests
        </div>
      </div>
    </Frame>
  );
}

function FlyerAcademy() {
  return (
    <Frame className="flex flex-col p-[7cqw] text-white" style={{ background: "#0f2257" }}>
      <div className="absolute right-0 bottom-0 h-[55%] w-[60%] rounded-tl-[30cqw] bg-[#ffc93c]" />
      <div className="relative flex items-center gap-[2cqw] text-[3.6cqw] font-bold">
        <span className="flex size-[7cqw] items-center justify-center rounded-[2cqw] bg-[#ffc93c] text-[#0f2257]">B</span>
        Brightpath Academy
      </div>
      <p className="font-alt relative mt-[9cqw] text-[15cqw] leading-[0.88] font-extrabold">
        Admissions
        <br />
        <span className="text-[#ffc93c]">open</span> 2027
      </p>
      <ul className="relative mt-[6cqw] space-y-[1.8cqw] text-[3.8cqw]">
        {["Playgroup to Grade 8", "Qualified, caring teachers", "Smart classrooms", "Transport available"].map((t) => (
          <li key={t} className="flex items-center gap-[2cqw]">
            <span className="size-[2cqw] rounded-full bg-[#ffc93c]" />
            {t}
          </li>
        ))}
      </ul>
      <div className="relative mt-auto w-fit rounded-[3cqw] bg-[#0f2257] px-[5cqw] py-[3cqw] text-[3.6cqw]">
        Apply now
        <b className="block text-[5cqw] text-[#ffc93c]">0300 000 0000</b>
      </div>
    </Frame>
  );
}

function FlyerEid() {
  return (
    <Frame className="flex flex-col items-center p-[7cqw] text-center text-[#f6dfd7]" style={{ background: "radial-gradient(circle at 50% 30%, #8a2846, #4a0f22 70%)" }}>
      <div className="relative mt-[4cqw] size-[22cqw]">
        <div className="absolute inset-0 rounded-full bg-[#e9c08a]" />
        <div className="absolute top-[-2cqw] left-[6cqw] size-[22cqw] rounded-full" style={{ background: "#7a2240" }} />
      </div>
      <p className="mt-[4cqw] text-[3.2cqw] tracking-[0.4em] uppercase">Hayaa · Modest wear</p>
      <p className="font-luxe mt-[5cqw] text-[15cqw] leading-[0.9] italic">Eid</p>
      <p className="font-luxe text-[9cqw] leading-none">Collection</p>
      <div className="mt-[7cqw] rounded-full border border-[#e9c08a] px-[6cqw] py-[2.4cqw] text-[5cqw] text-[#e9c08a]">
        Up to <b>40% off</b>
      </div>
      <p className="mt-auto text-[3.2cqw] opacity-80">Free delivery across Pakistan · Shop online &amp; in store</p>
      <div className="absolute inset-[3cqw] rounded-[3cqw] border border-[#e9c08a]/40" />
    </Frame>
  );
}

function CardsHayaa() {
  return (
    <Frame style={{ background: "linear-gradient(135deg,#efe3dc,#d9c4bb)" }}>
      <div className="absolute top-[14%] left-[8%] flex aspect-[1.75] w-[52%] -rotate-6 flex-col items-center justify-center rounded-[1.5cqw] bg-[#6e1f39] text-[#f3d9cf] shadow-[0_3cqw_6cqw_-2cqw_rgb(0_0_0/0.45)]">
        <span className="font-luxe text-[7.5cqw] italic">hayaa</span>
        <span className="text-[1.6cqw] tracking-[0.4em] uppercase">modest wear</span>
      </div>
      <div className="absolute right-[7%] bottom-[12%] flex aspect-[1.75] w-[52%] rotate-3 flex-col justify-between rounded-[1.5cqw] bg-[#fbf6f2] p-[3.5cqw] text-[#4a1426] shadow-[0_3cqw_6cqw_-2cqw_rgb(0_0_0/0.4)]">
        <div>
          <b className="font-luxe block text-[3.8cqw]">Sana Malik</b>
          <span className="text-[1.8cqw] tracking-[0.2em] uppercase opacity-70">Founder &amp; designer</span>
        </div>
        <div className="flex items-end justify-between text-[1.8cqw] leading-relaxed">
          <span>
            0300 000 0000
            <br />
            @hayaa.wear
            <br />
            Lahore, Pakistan
          </span>
          <span className="font-luxe text-[4cqw] text-[#6e1f39] italic">h</span>
        </div>
      </div>
    </Frame>
  );
}

function CardsQalam() {
  return (
    <Frame style={{ background: "radial-gradient(circle at 30% 20%, #2a2a2a, #0b0b0b)" }}>
      <div className="absolute top-[12%] right-[8%] flex aspect-[1.75] w-[50%] rotate-[5deg] items-center justify-center rounded-[1.2cqw] bg-[#111] shadow-[0_3cqw_6cqw_-2cqw_#000] ring-1 ring-[#c9a45c]/40">
        <span className="font-luxe text-[12cqw] text-[#c9a45c]">Q</span>
      </div>
      <div className="absolute bottom-[12%] left-[8%] flex aspect-[1.75] w-[50%] -rotate-[4deg] flex-col justify-between rounded-[1.2cqw] bg-[#f4f1ea] p-[3.5cqw] text-[#111] shadow-[0_3cqw_6cqw_-2cqw_#000]">
        <div className="flex items-start justify-between">
          <span className="text-[2cqw] font-semibold tracking-[0.35em] uppercase">Qalam Studio</span>
          <span className="font-luxe text-[4cqw] text-[#a8843f]">Q</span>
        </div>
        <div className="text-[1.8cqw] leading-relaxed">
          <b className="block text-[3cqw]">Bilal Ahmed</b>
          Architecture &amp; interiors
          <br />
          0300 000 0000 · @qalam.studio
        </div>
      </div>
    </Frame>
  );
}

function CardsNoorah() {
  return (
    <Frame style={{ background: "#dfe7d8" }}>
      <div className="absolute -top-[10cqw] -left-[10cqw] size-[40cqw] rounded-full bg-[#c5d3b9]" />
      <div className="absolute top-[16%] left-[10%] flex aspect-[1.75] w-[48%] flex-col items-center justify-center gap-[1cqw] rounded-[1.5cqw] bg-[#3f5a3a] text-[#f2efe4] shadow-[0_3cqw_6cqw_-2cqw_rgb(0_0_0/0.35)]">
        <span className="h-[3cqw] w-[6cqw] rounded-t-full border-[0.5cqw] border-b-0 border-[#e7c98c]" />
        <span className="font-luxe text-[6cqw] tracking-wide">Noorah</span>
        <span className="text-[1.5cqw] tracking-[0.4em] uppercase">clean skincare</span>
      </div>
      <div className="absolute right-[9%] bottom-[14%] flex aspect-[1.75] w-[48%] flex-col justify-end rounded-[1.5cqw] bg-[#f7f4ec] p-[3.5cqw] text-[1.9cqw] leading-relaxed text-[#2f4430] shadow-[0_3cqw_6cqw_-2cqw_rgb(0_0_0/0.3)]">
        <b className="font-luxe text-[3.6cqw]">Ayesha Khan</b>
        Brand manager
        <br />
        0300 000 0000 · @noorah.skin
      </div>
    </Frame>
  );
}

function PostNoorah() {
  return (
    <Frame className="flex items-center justify-between p-[8cqw] text-[#2f4430]" style={{ background: "linear-gradient(160deg,#eef1e6,#cfdcc4)" }}>
      <div className="relative z-10 w-[55%]">
        <p className="text-[3.2cqw] tracking-[0.3em] uppercase">New · Vitamin C serum</p>
        <p className="font-luxe mt-[3cqw] text-[12cqw] leading-[0.95]">
          Glow,
          <br />
          <i>naturally.</i>
        </p>
        <span className="mt-[5cqw] inline-block rounded-full bg-[#3f5a3a] px-[4cqw] py-[1.8cqw] text-[3.4cqw] text-white">Shop now · Rs 2,450</span>
      </div>
      <div className="relative flex h-full w-[40%] items-center justify-center">
        <div className="absolute size-[38cqw] rounded-full bg-[#f6e3b4]" />
        <div className="relative flex flex-col items-center">
          <div className="h-[6cqw] w-[6cqw] rounded-t-[1cqw] bg-[#2f4430]" />
          <div className="h-[4cqw] w-[9cqw] bg-[#c99a4b]" />
          <div className="flex h-[30cqw] w-[18cqw] flex-col items-center justify-center rounded-[3cqw] bg-[#e9a23b]/90 text-white shadow-[inset_-2cqw_0_3cqw_rgb(0_0_0/0.15)]">
            <span className="font-luxe text-[3.4cqw]">Noorah</span>
            <span className="text-[1.8cqw] tracking-widest">VIT C · 30ml</span>
          </div>
        </div>
      </div>
    </Frame>
  );
}

function PostCafeQuote() {
  return (
    <Frame className="flex flex-col justify-between p-[8cqw] text-[#fff4e6]" style={{ background: "#d9672a" }}>
      <span className="text-[3.2cqw] tracking-[0.3em] uppercase">Saffron &amp; Sage</span>
      <div className="relative">
        <p className="font-luxe text-[16cqw] leading-[0.9] italic">But first,</p>
        <p className="font-alt text-[22cqw] leading-[0.85] font-extrabold uppercase">chai.</p>
      </div>
      <div className="flex items-end justify-between">
        <span className="text-[3.2cqw]">Open daily · 8 am – 11 pm</span>
        <div className="relative h-[14cqw] w-[16cqw]">
          <div className="absolute bottom-0 left-0 h-[11cqw] w-[12cqw] rounded-b-[5cqw] border-[1cqw] border-[#fff4e6]" />
          <div className="absolute right-0 bottom-[3cqw] size-[5cqw] rounded-full border-[1cqw] border-[#fff4e6]" />
        </div>
      </div>
    </Frame>
  );
}

function BlogBanner() {
  return (
    <Frame className="flex items-center p-[6cqw] text-white" style={{ background: "linear-gradient(120deg,#1b1f5c,#5b2a86 60%,#b14f9a)" }}>
      <div className="absolute top-[-10cqw] right-[-6cqw] size-[46cqw] rounded-full border-[0.6cqw] border-white/20" />
      <div className="absolute right-[8cqw] bottom-[-14cqw] size-[34cqw] rounded-full bg-white/10" />
      <div className="relative w-[70%]">
        <span className="rounded-full bg-white/15 px-[2.4cqw] py-[0.8cqw] text-[1.8cqw] tracking-widest uppercase">Blog · Social media</span>
        <p className="font-alt mt-[3cqw] text-[6.4cqw] leading-[0.98] font-extrabold">How to grow on Instagram in 2026 — without paying for followers</p>
        <p className="mt-[3cqw] text-[2cqw] opacity-80">By Amna Naveed · 6 min read</p>
      </div>
      <div className="absolute top-[18%] right-[8%] flex w-[18%] flex-col gap-[1cqw] rounded-[2cqw] bg-white p-[1.4cqw] shadow-2xl">
        <div className="aspect-square rounded-[1.2cqw] bg-gradient-to-br from-[#ffb36b] to-[#e8508a]" />
        <div className="h-[1cqw] w-3/4 rounded bg-gray-200" />
        <div className="flex items-end gap-[0.6cqw]">
          {[30, 45, 40, 60, 75, 90].map((h) => (
            <span key={h} className="w-full rounded-t bg-[#7c3aed]" style={{ height: `${h / 12}cqw` }} />
          ))}
        </div>
      </div>
    </Frame>
  );
}

function BlogPin() {
  return (
    <Frame className="flex flex-col p-[8cqw] text-[#1d1b3a]" style={{ background: "#fdf3e7" }}>
      <span className="w-fit rounded-full bg-[#1d1b3a] px-[3cqw] py-[1cqw] text-[3cqw] text-white">Design tips</span>
      <p className="font-alt mt-[5cqw] text-[13cqw] leading-[0.9] font-extrabold">
        10 Canva tricks
        <span className="block text-[#e2557a]">that look pro</span>
      </p>
      <div className="mt-[6cqw] grid grid-cols-2 gap-[3cqw]">
        {["Brand colours", "Font pairing", "Grids", "White space"].map((t, i) => (
          <div key={t} className="rounded-[3cqw] bg-white p-[3cqw] shadow-sm">
            <span className="font-alt text-[8cqw] font-extrabold text-[#e2557a]">0{i + 1}</span>
            <p className="text-[3.6cqw]">{t}</p>
          </div>
        ))}
      </div>
      <p className="mt-auto text-[3.4cqw]">Read on the blog →</p>
    </Frame>
  );
}

function LogoSheet() {
  return (
    <Frame className="grid grid-cols-2 gap-[1px] bg-black/10">
      <div className="flex flex-col items-center justify-center gap-[2cqw] bg-[#f6e7d3] text-[#3b1d0f]">
        <div className="relative size-[12cqw] rounded-full bg-[#e8833a]">
          <span className="absolute top-[2cqw] left-[5cqw] h-[8cqw] w-[4cqw] rounded-[50%] bg-[#7a8f5a]" />
        </div>
        <span className="font-luxe text-[4.6cqw]">Saffron &amp; Sage</span>
      </div>
      <div className="flex flex-col items-center justify-center bg-[#6e1f39] text-[#f3d9cf]">
        <span className="font-luxe text-[10cqw] italic">hayaa</span>
        <span className="text-[1.8cqw] tracking-[0.4em] uppercase">modest wear</span>
      </div>
      <div className="flex flex-col items-center justify-center gap-[1cqw] bg-[#3f5a3a] text-[#f2efe4]">
        <span className="h-[5cqw] w-[10cqw] rounded-t-full border-[0.8cqw] border-b-0 border-[#e7c98c]" />
        <span className="font-luxe text-[7cqw]">Noorah</span>
      </div>
      <div className="flex items-center justify-center gap-[2cqw] bg-[#0f2257] text-white">
        <span className="font-alt flex size-[10cqw] items-center justify-center rounded-[2.5cqw] bg-[#ffc93c] text-[6cqw] font-extrabold text-[#0f2257]">B</span>
        <span className="font-alt text-[5cqw] leading-none font-bold">
          Bright
          <br />
          path
        </span>
      </div>
    </Frame>
  );
}

function MenuCafe() {
  const sections = [
    { h: "Chai", items: [["Karak chai", "250"], ["Kashmiri chai", "350"], ["Saffron latte", "450"]] },
    { h: "Coffee", items: [["Espresso", "300"], ["Cappuccino", "480"], ["Spanish latte", "550"]] },
    { h: "Bakes", items: [["Cardamom bun", "320"], ["Date & walnut cake", "390"], ["Butter croissant", "350"]] },
  ];
  return (
    <Frame className="flex flex-col p-[8cqw] text-[#3b1d0f]" style={{ background: "#f6ead8" }}>
      <div className="text-center">
        <span className="text-[3cqw] tracking-[0.35em] uppercase">Saffron &amp; Sage</span>
        <p className="font-luxe text-[14cqw] leading-none italic">Menu</p>
      </div>
      <div className="mt-[5cqw] flex flex-col gap-[5cqw]">
        {sections.map((s) => (
          <div key={s.h}>
            <p className="border-b border-[#3b1d0f]/30 pb-[1cqw] text-[3.4cqw] font-bold tracking-[0.25em] text-[#d9672a] uppercase">{s.h}</p>
            {s.items.map(([n, p]) => (
              <div key={n} className="mt-[1.8cqw] flex items-baseline gap-[2cqw] text-[3.8cqw]">
                <span>{n}</span>
                <span className="flex-1 border-b border-dotted border-[#3b1d0f]/40" />
                <span className="tabular-nums">Rs {p}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </Frame>
  );
}

function PosterEvent() {
  return (
    <Frame className="flex flex-col p-[7cqw] text-white" style={{ background: "#120c2e" }}>
      <div className="absolute top-[18%] left-1/2 size-[70cqw] -translate-x-1/2 rounded-full bg-[conic-gradient(from_180deg,#5b7cff,#c084fc,#ff7eb3,#5b7cff)] opacity-90 blur-[0.3cqw]" />
      <div className="absolute top-[18%] left-1/2 size-[70cqw] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,#120c2e_45%,transparent_46%)]" />
      <div className="relative flex justify-between text-[3cqw] tracking-[0.25em] uppercase">
        <span>Lahore</span>
        <span>2027</span>
      </div>
      <p className="font-alt relative mt-auto text-[16cqw] leading-[0.85] font-extrabold uppercase">
        Digital
        <br />
        Growth
        <br />
        <span className="text-transparent [-webkit-text-stroke:0.4cqw_white]">Summit</span>
      </p>
      <p className="relative mt-[4cqw] text-[3.6cqw] opacity-80">Workshops · Talks · Networking — one day for founders &amp; marketers</p>
    </Frame>
  );
}

/* ───────────────────────── Social media ───────────────────────── */

function IgProfile() {
  const tiles: (StaticImageData | { t: string; bg: string; fg: string })[] = [
    { t: "EID EDIT", bg: "#6e1f39", fg: "#f3d9cf" },
    img.scarves,
    { t: "-40%", bg: "#f3d9cf", fg: "#6e1f39" },
    img.foldedFabric,
    { t: "NEW IN", bg: "#e9c08a", fg: "#4a0f22" },
    img.silk,
    { t: "★ 4.9", bg: "#4a0f22", fg: "#e9c08a" },
    { t: "SILK", bg: "#efe3dc", fg: "#6e1f39" },
    img.scarves,
  ];
  return (
    <Frame className="flex flex-col bg-white text-[#111]">
      <div className="flex items-center gap-[4cqw] px-[5cqw] pt-[6cqw]">
        <div className="rounded-full bg-gradient-to-tr from-[#f9a03f] via-[#e1306c] to-[#833ab4] p-[0.8cqw]">
          <div className="font-luxe flex size-[17cqw] items-center justify-center rounded-full border-[0.8cqw] border-white bg-[#6e1f39] text-[7cqw] text-[#f3d9cf] italic">h</div>
        </div>
        <div className="grid flex-1 grid-cols-3 text-center text-[3cqw] leading-tight">
          {[["248", "posts"], ["18.4K", "followers"], ["312", "following"]].map(([a, b]) => (
            <span key={b}>
              <b className="block text-[4.4cqw]">{a}</b>
              {b}
            </span>
          ))}
        </div>
      </div>
      <div className="px-[5cqw] pt-[3cqw] text-[3.2cqw] leading-snug">
        <b>Hayaa · Modest wear</b>
        <br />
        Everyday abayas &amp; hijabs, made in Lahore.
        <br />
        <span className="text-[#00376b]">Shop the Eid edit ↓</span>
      </div>
      <div className="flex gap-[4cqw] px-[5cqw] py-[4cqw]">
        {["New", "Eid", "Abayas", "Reviews"].map((h) => (
          <span key={h} className="flex flex-col items-center gap-[1cqw] text-[2.6cqw]">
            <span className="size-[12cqw] rounded-full border border-gray-300 bg-[#f3e6e1]" />
            {h}
          </span>
        ))}
      </div>
      <div className="grid flex-1 grid-cols-3 gap-[0.5cqw]">
        {tiles.map((t, i) =>
          "src" in t ? (
            <Pic key={i} src={t} sizes="120px" />
          ) : (
            <div key={i} className="font-alt flex items-center justify-center text-[6cqw] font-extrabold" style={{ background: t.bg, color: t.fg }}>
              {t.t}
            </div>
          ),
        )}
      </div>
    </Frame>
  );
}

function AdFeed() {
  return (
    <Frame className="flex flex-col bg-white text-[#111]">
      <div className="flex items-center gap-[2.5cqw] px-[4cqw] py-[3cqw]">
        <span className="font-luxe flex size-[8cqw] items-center justify-center rounded-full bg-[#6e1f39] text-[4cqw] text-[#f3d9cf] italic">h</span>
        <span className="text-[3.2cqw] leading-tight">
          <b className="block">hayaa.wear</b>
          <span className="text-gray-500">Sponsored</span>
        </span>
        <span className="ml-auto text-[4cqw] text-gray-500">•••</span>
      </div>
      <div className="relative flex-1">
        <Pic src={img.scarves} className="absolute inset-0" sizes="500px" />
        <div className="absolute top-[5cqw] left-[5cqw] rounded-[2cqw] bg-[#6e1f39] px-[4cqw] py-[2.5cqw] text-[#f3d9cf]">
          <span className="font-luxe block text-[7cqw] leading-none italic">Eid edit</span>
          <span className="text-[3.4cqw]">Up to 40% off</span>
        </div>
      </div>
      <div className="flex items-center justify-between bg-[#3c5bff] px-[4cqw] py-[3cqw] text-[3.4cqw] font-semibold text-white">
        Shop now <span>›</span>
      </div>
      <div className="px-[4cqw] py-[3cqw] text-[3cqw] leading-snug">
        <b>hayaa.wear</b> Our Eid edit is live — soft fabrics, everyday fits. Free delivery across Pakistan.
      </div>
    </Frame>
  );
}

function AdResults() {
  const bars = [28, 35, 31, 44, 52, 49, 61, 70, 66, 78, 84, 80, 92, 100];
  return (
    <Frame className="flex flex-col gap-[3cqw] p-[5cqw] text-[#e9ecff]" style={{ background: "linear-gradient(160deg,#141842,#0b0d26)" }}>
      <div className="flex items-baseline justify-between">
        <span className="text-[3.4cqw] font-semibold">Eid campaign · 14 days</span>
        <span className="rounded-full bg-white/10 px-[2cqw] py-[0.6cqw] text-[2.2cqw] text-[#a6aad0]">Sample data</span>
      </div>
      <div className="grid grid-cols-4 gap-[2cqw]">
        {[["Spend", "Rs 250K"], ["Revenue", "Rs 1.05M"], ["ROAS", "4.2×"], ["Cost / sale", "Rs 410"]].map(([a, b]) => (
          <div key={a} className="rounded-[2cqw] bg-white/[0.06] p-[2.4cqw]">
            <span className="text-[2.2cqw] text-[#a6aad0]">{a}</span>
            <b className="block text-[4.2cqw] leading-tight">{b}</b>
          </div>
        ))}
      </div>
      <div className="flex flex-1 items-end gap-[1.2cqw] border-b border-white/15 pb-[1cqw]">
        {bars.map((h, i) => (
          <span key={i} className="flex-1 rounded-t-[0.8cqw] bg-gradient-to-t from-[#5b7cff] to-[#c084fc]" style={{ height: `${h}%` }} />
        ))}
      </div>
      <div className="flex justify-between text-[2.2cqw] text-[#a6aad0]">
        <span>Day 1</span>
        <span>Purchases per day</span>
        <span>Day 14</span>
      </div>
    </Frame>
  );
}

function StoryDrop() {
  return (
    <Frame className="text-white">
      <Pic src={img.foldedFabric} className="absolute inset-0" sizes="400px" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/70" />
      <div className="absolute inset-x-[4cqw] top-[4cqw] flex gap-[1cqw]">
        {[1, 1, 0.4, 0].map((o, i) => (
          <span key={i} className="h-[0.8cqw] flex-1 rounded-full bg-white/30">
            <span className="block h-full rounded-full bg-white" style={{ width: `${o * 100}%` }} />
          </span>
        ))}
      </div>
      <div className="absolute top-[8cqw] left-[4cqw] flex items-center gap-[2cqw] text-[3.6cqw]">
        <span className="font-luxe flex size-[8cqw] items-center justify-center rounded-full bg-[#6e1f39] text-[4cqw] italic">h</span>
        <b>hayaa.wear</b> <span className="opacity-70">2h</span>
      </div>
      <div className="absolute inset-x-[7cqw] bottom-[24cqw]">
        <p className="font-alt text-[17cqw] leading-[0.85] font-extrabold uppercase">
          New
          <br />
          drop
        </p>
        <p className="mt-[2cqw] text-[4.4cqw]">Street-ready hijabs in 6 new shades</p>
      </div>
      <div className="absolute bottom-[8cqw] left-1/2 -translate-x-1/2 rounded-full bg-white px-[6cqw] py-[2.6cqw] text-[4cqw] font-semibold whitespace-nowrap text-[#6e1f39]">🔗 Shop the look</div>
    </Frame>
  );
}

function StoryPoll() {
  return (
    <Frame className="flex flex-col items-center justify-center p-[8cqw] text-center text-white" style={{ background: "linear-gradient(170deg,#f3a9b8,#b04a7a 55%,#5a1f4f)" }}>
      <div className="absolute inset-x-[4cqw] top-[4cqw] flex gap-[1cqw]">
        {[1, 0.6, 0].map((o, i) => (
          <span key={i} className="h-[0.8cqw] flex-1 rounded-full bg-white/30">
            <span className="block h-full rounded-full bg-white" style={{ width: `${o * 100}%` }} />
          </span>
        ))}
      </div>
      <p className="font-luxe text-[10cqw] leading-[1] italic">Which shade should we restock?</p>
      <div className="mt-[8cqw] w-full rounded-[4cqw] bg-white p-[4cqw] text-[#5a1f4f] shadow-xl">
        {[["Dusty rose", 64], ["Sage", 36]].map(([n, v]) => (
          <div key={n} className="relative mt-[2cqw] overflow-hidden rounded-full border border-[#5a1f4f]/20 first:mt-0">
            <span className="absolute inset-y-0 left-0 bg-[#f3a9b8]/60" style={{ width: `${v}%` }} />
            <span className="relative flex justify-between px-[4cqw] py-[2.6cqw] text-[4.4cqw] font-semibold">
              {n}
              <span>{v}%</span>
            </span>
          </div>
        ))}
      </div>
      <p className="mt-[5cqw] text-[3.6cqw] opacity-90">2,314 votes · Hayaa</p>
      <div className="absolute inset-x-[5cqw] bottom-[5cqw] rounded-full border border-white/60 px-[4cqw] py-[2.4cqw] text-left text-[3.4cqw]">Send message</div>
    </Frame>
  );
}

function CarouselHayaa() {
  return (
    <Frame className="flex items-center gap-[2cqw] px-[3cqw]" style={{ background: "#efe3dc" }}>
      <div className="flex aspect-square flex-1 flex-col justify-between bg-[#6e1f39] p-[2.6cqw] text-[#f3d9cf]">
        <span className="text-[1.3cqw] tracking-[0.3em] uppercase">Hayaa · style notes</span>
        <p className="font-luxe text-[4.4cqw] leading-[1]">
          5 ways to style <i>one</i> abaya
        </p>
        <span className="text-[1.4cqw]">Swipe →</span>
      </div>
      {[
        { n: "01", t: "Pick a soft, breathable fabric", src: img.silk },
        { n: "02", t: "Layer neutral scarves", src: img.scarves },
      ].map((s) => (
        <div key={s.n} className="flex aspect-square flex-1 flex-col bg-[#fbf6f2] text-[#4a1426]">
          <Pic src={s.src} className="flex-1" sizes="300px" />
          <div className="flex items-baseline gap-[1.4cqw] p-[1.8cqw]">
            <span className="font-luxe text-[3cqw] text-[#6e1f39] italic">{s.n}</span>
            <span className="text-[1.6cqw]">{s.t}</span>
          </div>
        </div>
      ))}
      <div className="absolute bottom-[2.4cqw] left-1/2 flex -translate-x-1/2 gap-[0.8cqw]">
        {[1, 0, 0, 0, 0].map((a, i) => (
          <span key={i} className={`size-[1cqw] rounded-full ${a ? "bg-[#6e1f39]" : "bg-[#6e1f39]/30"}`} />
        ))}
      </div>
    </Frame>
  );
}

function ContentCalendar() {
  const kinds = { R: ["Reel", "#c084fc"], C: ["Carousel", "#5b7cff"], S: ["Story", "#34d399"], A: ["Ad", "#ff7eb3"] } as const;
  const weeks: (keyof typeof kinds | "")[][] = [
    ["R", "", "C", "S", "R", "A", ""],
    ["C", "S", "R", "", "A", "R", "S"],
  ];
  return (
    <Frame className="flex flex-col gap-[2.4cqw] p-[5cqw] text-[#1d1b3a]" style={{ background: "#f6f5ff" }}>
      <div className="flex items-baseline justify-between">
        <span className="font-alt text-[5cqw] font-extrabold">March content plan</span>
        <span className="text-[2.4cqw] text-gray-500">Hayaa · 2 weeks</span>
      </div>
      <div className="grid grid-cols-7 gap-[1.4cqw] text-center text-[2.2cqw] text-gray-500">
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>
      {weeks.map((w, wi) => (
        <div key={wi} className="grid flex-1 grid-cols-7 gap-[1.4cqw]">
          {w.map((k, i) => (
            <div key={i} className="flex flex-col justify-between rounded-[1.6cqw] bg-white p-[1.4cqw] shadow-sm">
              <span className="text-[2cqw] text-gray-400">{wi * 7 + i + 1}</span>
              {k && (
                <span className="rounded-[1cqw] px-[1cqw] py-[0.6cqw] text-[1.9cqw] font-semibold text-white" style={{ background: kinds[k][1] }}>
                  {kinds[k][0]}
                </span>
              )}
            </div>
          ))}
        </div>
      ))}
    </Frame>
  );
}

/* ───────────────────────── Digital marketing ───────────────────────── */

function SerpRank() {
  return (
    <Frame className="flex flex-col gap-[3cqw] bg-white p-[5cqw] text-[#202124]">
      <div className="flex items-center gap-[2cqw] rounded-full border border-gray-200 px-[3.5cqw] py-[2cqw] text-[3cqw] shadow-sm">
        <span className="text-gray-400">⌕</span> best café in lahore
      </div>
      <div className="relative rounded-[2.4cqw] border-2 border-[#7c3aed] bg-[#7c3aed]/[0.04] p-[3cqw]">
        <span className="absolute -top-[2.4cqw] right-[3cqw] rounded-full bg-[#7c3aed] px-[2.4cqw] py-[0.6cqw] text-[2.2cqw] font-semibold text-white">#1 — up from #18</span>
        <span className="text-[2.2cqw] text-gray-500">saffron-and-sage · Lahore</span>
        <b className="block text-[3.8cqw] text-[#1a0dab]">Saffron &amp; Sage Café — Chai, Coffee &amp; Bakes in Lahore</b>
        <span className="text-[2.4cqw]">
          <Stars /> 4.9 (312) · Open until 11 pm · Cosy café with karak chai, fresh bakes and…
        </span>
      </div>
      {[0, 1, 2].map((i) => (
        <div key={i} className="space-y-[1.2cqw] px-[3cqw] opacity-60">
          <div className="h-[1.6cqw] w-[30%] rounded bg-gray-200" />
          <div className="h-[2.4cqw] w-[75%] rounded bg-[#c6c9f5]" />
          <div className="h-[1.6cqw] w-[90%] rounded bg-gray-200" />
        </div>
      ))}
    </Frame>
  );
}

function SearchAd() {
  return (
    <Frame className="flex flex-col justify-center gap-[2.4cqw] bg-white p-[6cqw] text-[#202124]">
      <div className="flex items-center gap-[2cqw] rounded-full border border-gray-200 px-[3cqw] py-[1.6cqw] text-[2.4cqw] text-gray-600 shadow-sm">
        <span className="text-gray-400">⌕</span> school admissions lahore 2027
      </div>
      <div className="mt-[2cqw]">
        <span className="text-[2.2cqw]">
          <b>Sponsored</b> · brightpath-academy
        </span>
        <p className="mt-[0.6cqw] text-[4cqw] leading-tight text-[#1a0dab]">Admissions Open 2027 — Brightpath Academy | Apply Online Today</p>
        <p className="mt-[1cqw] text-[2.4cqw] leading-snug text-gray-600">Playgroup to Grade 8. Small classes, qualified teachers and smart classrooms. Book a campus visit this week.</p>
        <div className="mt-[2cqw] flex flex-wrap gap-[1.4cqw] text-[2.4cqw] text-[#1a0dab]">
          {["Fee structure", "Book a visit", "Transport", "Apply online"].map((t) => (
            <span key={t} className="rounded-full border border-gray-200 px-[2cqw] py-[0.6cqw]">
              {t}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-[2cqw] flex gap-[4cqw] border-t border-gray-100 pt-[2.4cqw] text-[2.2cqw] text-gray-500">
        <span>
          CTR <b className="text-[#202124]">8.6%</b>
        </span>
        <span>
          Cost / lead <b className="text-[#202124]">Rs 320</b>
        </span>
        <span>
          Leads <b className="text-[#202124]">214</b>
        </span>
        <span className="ml-auto">Sample data</span>
      </div>
    </Frame>
  );
}

function Browser({ url, children, className = "" }: { url: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`absolute inset-[4cqw] flex flex-col overflow-hidden rounded-[2cqw] bg-white shadow-[0_3cqw_8cqw_-3cqw_rgb(0_0_0/0.5)] ${className}`}>
      <div className="flex items-center gap-[1cqw] bg-[#eceef3] px-[2.4cqw] py-[1.6cqw]">
        {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
          <span key={c} className="size-[1.6cqw] rounded-full" style={{ background: c }} />
        ))}
        <span className="ml-[2cqw] flex-1 rounded-full bg-white px-[2cqw] py-[0.5cqw] text-[1.9cqw] text-gray-500">{url}</span>
      </div>
      {children}
    </div>
  );
}

function BlogArticle() {
  return (
    <Frame style={{ background: "linear-gradient(160deg,#dfe4ff,#efe4ff)" }}>
      <Browser url="brightpath-academy / blog">
        <div className="flex flex-1 flex-col gap-[2.4cqw] p-[5cqw] text-[#1d1b3a]">
          <span className="text-[2.6cqw] font-semibold tracking-widest text-[#7c3aed] uppercase">SEO · Guide</span>
          <p className="font-alt text-[7.4cqw] leading-[1] font-extrabold">10 SEO mistakes small businesses make</p>
          <span className="text-[2.6cqw] text-gray-500">By Amna Naveed · 8 min read</span>
          <Pic src={img.coffeeTable} className="aspect-[16/9] rounded-[2cqw]" sizes="400px" />
          {[92, 100, 84, 96].map((w, i) => (
            <span key={i} className="h-[1.6cqw] rounded bg-gray-200" style={{ width: `${w}%` }} />
          ))}
          <p className="font-alt mt-[1cqw] text-[4cqw] font-bold">1. No Google Business Profile</p>
          {[100, 88, 70].map((w, i) => (
            <span key={i} className="h-[1.6cqw] rounded bg-gray-200" style={{ width: `${w}%` }} />
          ))}
        </div>
      </Browser>
    </Frame>
  );
}

function EmailNewsletter() {
  return (
    <Frame style={{ background: "#e9ece4" }}>
      <div className="absolute inset-x-[8cqw] inset-y-[5cqw] flex flex-col overflow-hidden rounded-[2cqw] bg-white text-center text-[#2f4430] shadow-[0_3cqw_8cqw_-3cqw_rgb(0_0_0/0.35)]">
        <div className="border-b border-gray-100 py-[3cqw]">
          <span className="font-luxe text-[5cqw]">Noorah</span>
        </div>
        <div className="flex flex-col items-center gap-[2cqw] bg-[#dfe7d8] px-[6cqw] py-[6cqw]">
          <span className="text-[2.6cqw] tracking-[0.3em] uppercase">Welcome</span>
          <p className="font-luxe text-[8.4cqw] leading-[1]">
            You&apos;re in the <i>glow club</i>
          </p>
          <p className="text-[3cqw]">Here&apos;s 10% off your first order</p>
          <span className="rounded-[1.4cqw] border-2 border-dashed border-[#3f5a3a] px-[4cqw] py-[1.4cqw] text-[4.4cqw] font-bold tracking-[0.2em]">GLOW10</span>
          <span className="rounded-full bg-[#3f5a3a] px-[5cqw] py-[2cqw] text-[3cqw] text-white">Shop bestsellers</span>
        </div>
        <div className="grid flex-1 grid-cols-3 gap-[3cqw] p-[5cqw] text-[2.6cqw]">
          {[["Serum", "#e9a23b"], ["Cleanser", "#c5d3b9"], ["SPF 50", "#f6e3b4"]].map(([n, c]) => (
            <div key={n} className="flex flex-col items-center gap-[1.4cqw]">
              <span className="aspect-square w-full rounded-full" style={{ background: c }} />
              {n}
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

function AnalyticsDash() {
  const pts = [8, 10, 9, 14, 13, 19, 22, 21, 28, 33, 38, 46];
  const max = 50;
  const d = pts.map((p, i) => `${(i / (pts.length - 1)) * 100},${100 - (p / max) * 100}`).join(" ");
  return (
    <Frame className="flex flex-col gap-[3cqw] bg-white p-[5cqw] text-[#1d1b3a]">
      <div className="flex items-baseline justify-between">
        <span className="font-alt text-[4.2cqw] font-bold">Organic traffic · 12 months</span>
        <span className="text-[2.2cqw] text-gray-400">Sample data</span>
      </div>
      <div className="grid grid-cols-3 gap-[2cqw]">
        {[["Users", "46.2K", "+182%"], ["Leads", "1,284", "+96%"], ["Avg. position", "4.3", "↑ from 21"]].map(([a, b, c]) => (
          <div key={a} className="rounded-[2cqw] border border-gray-100 p-[2.4cqw]">
            <span className="text-[2.2cqw] text-gray-500">{a}</span>
            <b className="block text-[4.6cqw] leading-tight">{b}</b>
            <span className="text-[2.2cqw] font-semibold text-emerald-600">{c}</span>
          </div>
        ))}
      </div>
      <div className="relative flex-1">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
          <defs>
            <linearGradient id="ga" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#7c3aed" stopOpacity="0.35" />
              <stop offset="1" stopColor="#7c3aed" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[25, 50, 75].map((y) => (
            <line key={y} x1="0" x2="100" y1={y} y2={y} stroke="#eee" strokeWidth="0.5" vectorEffect="non-scaling-stroke" />
          ))}
          <polygon points={`0,100 ${d} 100,100`} fill="url(#ga)" />
          <polyline points={d} fill="none" stroke="#7c3aed" strokeWidth="2.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="flex justify-between text-[2.2cqw] text-gray-400">
        <span>Jan</span>
        <span>Jun</span>
        <span>Dec</span>
      </div>
    </Frame>
  );
}

function KeywordTable() {
  const rows = [
    ["best café in lahore", 18, 1],
    ["karak chai near me", 34, 2],
    ["café with wifi lahore", 27, 3],
    ["birthday cake order lahore", 51, 5],
    ["breakfast places gulberg", 40, 6],
  ] as const;
  return (
    <Frame className="flex flex-col p-[5cqw] text-[#e9ecff]" style={{ background: "linear-gradient(160deg,#141842,#0b0d26)" }}>
      <div className="flex items-baseline justify-between">
        <span className="font-alt text-[4.2cqw] font-bold">Keyword rankings</span>
        <span className="text-[2.2cqw] text-[#a6aad0]">Saffron &amp; Sage · 6 months · sample</span>
      </div>
      <div className="mt-[3cqw] grid grid-cols-[1fr_auto_auto] gap-x-[4cqw] border-b border-white/15 pb-[1.6cqw] text-[2.2cqw] text-[#a6aad0] uppercase">
        <span>Keyword</span>
        <span>Before</span>
        <span>Now</span>
      </div>
      {rows.map(([k, a, b]) => (
        <div key={k} className="grid flex-1 grid-cols-[1fr_auto_auto] items-center gap-x-[4cqw] border-b border-white/10 text-[3cqw]">
          <span>{k}</span>
          <span className="w-[8cqw] text-right text-[#a6aad0] tabular-nums">#{a}</span>
          <span className="w-[12cqw] text-right font-bold text-emerald-300 tabular-nums">↑ #{b}</span>
        </div>
      ))}
    </Frame>
  );
}

function LocalProfile() {
  return (
    <Frame className="flex flex-col bg-white text-[#202124]">
      <div className="relative h-[34%] bg-[#e8eef3]" style={{ backgroundImage: "linear-gradient(#d5dee6 1px,transparent 1px),linear-gradient(90deg,#d5dee6 1px,transparent 1px)", backgroundSize: "6cqw 6cqw" }}>
        <span className="absolute top-[30%] left-[20%] h-[2cqw] w-[60%] -rotate-12 bg-[#f9d77e]" />
        <span className="absolute top-[42%] left-1/2 flex size-[8cqw] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full rounded-br-none bg-[#e8833a] text-[3.4cqw] text-white rotate-45">
          <span className="-rotate-45">☕</span>
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-[2cqw] p-[5cqw]">
        <b className="text-[5cqw] leading-tight">Saffron &amp; Sage Café</b>
        <span className="text-[3cqw]">
          4.9 <Stars /> <span className="text-gray-500">(312 reviews)</span>
        </span>
        <span className="text-[2.8cqw] text-gray-600">Café · Gulberg, Lahore · Open until 11 pm</span>
        <div className="flex gap-[2cqw]">
          {["Directions", "Call", "Website"].map((t) => (
            <span key={t} className="rounded-full border border-[#1a73e8]/40 px-[3cqw] py-[1.2cqw] text-[2.6cqw] text-[#1a73e8]">
              {t}
            </span>
          ))}
        </div>
        <p className="mt-auto rounded-[2cqw] bg-gray-50 p-[3cqw] text-[2.7cqw] leading-snug text-gray-700">“Best karak chai in Gulberg and the staff are so welcoming.” — sample review</p>
      </div>
    </Frame>
  );
}

function LandingPage() {
  return (
    <Frame style={{ background: "linear-gradient(140deg,#cfdcc4,#eef1e6)" }}>
      <Browser url="noorah-skin / vitamin-c">
        <div className="flex items-center justify-between px-[4cqw] py-[2cqw] text-[1.8cqw] text-[#2f4430]">
          <span className="font-luxe text-[3cqw]">Noorah</span>
          <span className="flex gap-[3cqw]">
            <span>Shop</span>
            <span>Ingredients</span>
            <span>Reviews</span>
          </span>
        </div>
        <div className="grid flex-1 grid-cols-2 items-center gap-[4cqw] bg-[#f7f4ec] px-[5cqw]">
          <div className="text-[#2f4430]">
            <p className="font-luxe text-[5.4cqw] leading-[1]">
              Brighter skin in <i>28 days</i>
            </p>
            <p className="mt-[1.6cqw] text-[1.8cqw] leading-snug opacity-80">Vitamin C serum with niacinamide — gentle enough for every day.</p>
            <div className="mt-[2.4cqw] flex items-center gap-[2cqw]">
              <span className="rounded-full bg-[#3f5a3a] px-[3cqw] py-[1.2cqw] text-[1.8cqw] text-white">Add to cart · Rs 2,450</span>
              <span className="text-[1.6cqw]">
                <Stars /> 1,200+
              </span>
            </div>
          </div>
          <Pic src={img.skincare} className="aspect-square rounded-[2cqw]" sizes="300px" />
        </div>
      </Browser>
    </Frame>
  );
}

/* ───────────────────────── Video editing ───────────────────────── */

function Thumb({ src, children, time, tone = "from-black/70" }: { src: StaticImageData; children: React.ReactNode; time: string; tone?: string }) {
  return (
    <Frame className="text-white">
      <Pic src={src} className="absolute inset-0" sizes="600px" />
      <div className={`absolute inset-0 bg-gradient-to-r ${tone} via-black/20 to-transparent`} />
      <div className="absolute inset-y-0 left-[5cqw] flex w-[60%] flex-col justify-center">{children}</div>
      <span className="absolute right-[2.4cqw] bottom-[2.4cqw] rounded-[0.8cqw] bg-black/80 px-[1.4cqw] py-[0.4cqw] text-[2.4cqw] font-semibold">{time}</span>
    </Frame>
  );
}

const ThumbRoutine = () => (
  <Thumb src={img.croissants} time="12:48">
    <span className="font-alt text-[10cqw] leading-[0.85] font-extrabold uppercase [text-shadow:0_0.6cqw_0_#000]">
      Every croissant
      <br />
      <span className="text-[#ffe14d]">in Lahore</span>
    </span>
    <span className="mt-[2cqw] w-fit -rotate-2 bg-[#ff3e6c] px-[2cqw] py-[0.6cqw] text-[3.4cqw] font-bold">ranked!</span>
  </Thumb>
);

const ThumbGrowth = () => (
  <Thumb src={img.latteDark} time="18:02" tone="from-[#1b0f4d]/90">
    <span className="font-alt text-[14cqw] leading-[0.85] font-extrabold">
      0 <span className="text-[#7cf5c4]">→</span> 10K
    </span>
    <span className="font-alt mt-[1cqw] text-[5cqw] font-bold uppercase">followers in 90 days</span>
    <span className="mt-[2cqw] w-fit rounded-full bg-white px-[2.4cqw] py-[0.6cqw] text-[2.6cqw] font-bold text-[#1b0f4d]">No paid ads</span>
  </Thumb>
);

const ThumbCafe = () => (
  <Thumb src={img.cafe} time="22:15">
    <span className="font-alt text-[10cqw] leading-[0.88] font-extrabold uppercase [text-shadow:0_0.6cqw_0_#000]">
      I opened
      <br />a café
    </span>
    <span className="font-luxe mt-[2cqw] text-[5cqw] text-[#ffd28a] italic">(week one was chaos)</span>
  </Thumb>
);

function TimelineEditor() {
  const tracks = [
    { n: "V2", c: "#c084fc", clips: [[18, 14], [52, 10], [74, 16]] },
    { n: "V1", c: "#5b7cff", clips: [[0, 30], [31, 22], [54, 28], [83, 17]] },
    { n: "A1", c: "#34d399", clips: [[0, 100]] },
    { n: "A2", c: "#fbbf24", clips: [[10, 20], [46, 14], [70, 22]] },
  ];
  return (
    <Frame className="flex flex-col gap-[1.6cqw] p-[3cqw] text-[#cfd3f5]" style={{ background: "#14151f" }}>
      <div className="grid flex-1 grid-cols-[1fr_1.6fr] gap-[2cqw]">
        <div className="flex flex-col gap-[1cqw] rounded-[1cqw] bg-[#1d1f2c] p-[1.6cqw] text-[1.8cqw]">
          <span className="text-[#8a8fb8]">Project · Café brand reel</span>
          {["intro_hook.mp4", "b-roll_chai.mp4", "interview_01.mp4", "logo_reveal.mov", "music_upbeat.wav"].map((f) => (
            <span key={f} className="truncate rounded-[0.6cqw] bg-white/5 px-[1cqw] py-[0.6cqw]">
              {f}
            </span>
          ))}
        </div>
        <div className="relative overflow-hidden rounded-[1cqw] bg-black">
          <Pic src={img.coffeeTable} className="absolute inset-0" sizes="400px" />
          <span className="absolute inset-x-[10%] bottom-[10%] text-center text-[3cqw] font-extrabold text-white [text-shadow:0_0.3cqw_0_#000]">
            karak chai, but <span className="bg-[#ffe14d] px-[0.6cqw] text-black">make it</span> iced
          </span>
          <span className="absolute top-[1cqw] right-[1.4cqw] text-[1.8cqw] text-white/80 tabular-nums">00:00:07:12</span>
        </div>
      </div>
      <div className="relative flex flex-col gap-[0.8cqw] rounded-[1cqw] bg-[#1d1f2c] p-[1.4cqw]">
        {tracks.map((t) => (
          <div key={t.n} className="flex items-center gap-[1cqw]">
            <span className="w-[3cqw] text-[1.6cqw] text-[#8a8fb8]">{t.n}</span>
            <div className="relative h-[3.2cqw] flex-1">
              {t.clips.map(([l, w], i) => (
                <span key={i} className="absolute inset-y-0 rounded-[0.5cqw] opacity-85" style={{ left: `${l}%`, width: `${w}%`, background: t.c }} />
              ))}
            </div>
          </div>
        ))}
        <span className="absolute inset-y-[0.6cqw] left-[38%] w-[0.3cqw] bg-[#ff4d6d]" />
      </div>
    </Frame>
  );
}

function GradeBeforeAfter() {
  return (
    <Frame>
      <Pic src={img.croissants} className="absolute inset-0" sizes="600px" />
      <div className="absolute inset-y-0 left-0 w-1/2 overflow-hidden">
        <div className="absolute inset-0 w-[200%] [filter:saturate(0.35)_contrast(0.8)_brightness(1.1)_sepia(0.15)]">
          <Pic src={img.croissants} className="absolute inset-0" sizes="600px" />
        </div>
      </div>
      <span className="absolute inset-y-0 left-1/2 w-[0.5cqw] -translate-x-1/2 bg-white" />
      <span className="absolute top-1/2 left-1/2 flex size-[7cqw] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[3cqw] text-black shadow-lg">⇆</span>
      <span className="absolute top-[3cqw] left-[3cqw] rounded-full bg-black/60 px-[2.4cqw] py-[0.8cqw] text-[2.4cqw] text-white">Before · raw footage</span>
      <span className="absolute top-[3cqw] right-[3cqw] rounded-full bg-black/60 px-[2.4cqw] py-[0.8cqw] text-[2.4cqw] text-white">After · colour graded</span>
    </Frame>
  );
}

function CaptionsReel() {
  return (
    <Frame>
      <video src={reels.dough.src} poster={reels.dough.poster} autoPlay muted loop playsInline preload="metadata" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60" />
      <p className="font-alt absolute inset-x-[8cqw] bottom-[26cqw] text-center text-[9cqw] leading-[1.05] font-extrabold text-white uppercase [text-shadow:0_0.8cqw_0_#000]">
        the dough that
        <br />
        <span className="rounded-[1.4cqw] bg-[#ffe14d] px-[2cqw] text-black">sells out</span> by 10 am
      </p>
      <span className="absolute top-[5cqw] left-[5cqw] rounded-full bg-black/50 px-[3cqw] py-[1cqw] text-[3.4cqw] text-white">Animated captions</span>
    </Frame>
  );
}

/* ───────────────────────── IT ───────────────────────── */

function StatusBoard() {
  const rows = [
    ["Internet · fibre", "Online", "99.98%"],
    ["Backup line", "Standby", "Ready"],
    ["Firewall & VPN", "Online", "12 users"],
    ["Wi-Fi access points", "Online", "6 / 6"],
    ["Nightly backup", "Completed", "02:00"],
    ["Microsoft 365", "Healthy", "MFA 100%"],
  ];
  return (
    <Frame className="flex flex-col p-[5cqw] text-[#e9ecff]" style={{ background: "linear-gradient(160deg,#0f1a2e,#0b0d1a)" }}>
      <div className="flex items-baseline justify-between">
        <span className="font-alt text-[4.4cqw] font-bold">Office status</span>
        <span className="text-[2.2cqw] text-[#8a9bb8]">Monitoring · sample</span>
      </div>
      <div className="mt-[3cqw] flex flex-1 flex-col justify-between">
        {rows.map(([a, b, c]) => (
          <div key={a} className="flex items-center gap-[2cqw] border-b border-white/10 py-[1.4cqw] text-[3cqw]">
            <span className={`size-[1.8cqw] rounded-full ${b === "Standby" ? "bg-amber-400" : "bg-emerald-400 shadow-[0_0_1.6cqw_#34d399]"}`} />
            <span className="flex-1">{a}</span>
            <span className="text-[#8a9bb8]">{b}</span>
            <span className="w-[16cqw] text-right font-semibold tabular-nums">{c}</span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

/* ───────────────────────── Editing tools (interface mockups) ───────────────────────── */

function Poster({ src, className = "" }: { src: string; className?: string }) {
  return <Image src={src} alt="" width={320} height={180} className={className} />;
}

function Clip({ src, poster, className = "" }: { src: string; poster: string; className?: string }) {
  return <video src={src} poster={poster} autoPlay muted loop playsInline preload="metadata" className={`h-full w-full object-cover ${className}`} />;
}

const wave = Array.from({ length: 48 }, (_, i) => 30 + Math.round(Math.abs(Math.sin(i * 1.7) * 55 + Math.cos(i * 0.6) * 15)));

/** Premiere Pro–style editing workspace */
function ToolPremiere() {
  const tracks = [
    { n: "V3", clips: [[44, 12, "#e879f9"]] },
    { n: "V2", clips: [[8, 14, "#a78bfa"], [58, 18, "#a78bfa"]] },
    { n: "V1", clips: [[0, 22, "#60a5fa"], [22, 20, "#60a5fa"], [42, 26, "#60a5fa"], [68, 32, "#60a5fa"]] },
    { n: "A1", clips: [[0, 68, "#34d399"]], wave: true },
    { n: "A2", clips: [[0, 100, "#22c55e"]], wave: true },
  ] as const;
  return (
    <Frame className="flex flex-col bg-[#1a1a1a] text-[1.35cqw] text-[#b8b8b8]">
      <div className="flex items-center gap-[1.6cqw] border-b border-black bg-[#232323] px-[1.4cqw] py-[0.6cqw]">
        {["File", "Edit", "Clip", "Sequence", "Markers", "Graphics", "View", "Window", "Help"].map((m) => (
          <span key={m}>{m}</span>
        ))}
        <span className="ml-auto flex gap-[1.6cqw]">
          {["Assembly", "Editing", "Color", "Effects", "Audio"].map((w) => (
            <span key={w} className={w === "Editing" ? "border-b border-[#4ea1ff] text-[#4ea1ff]" : ""}>
              {w}
            </span>
          ))}
        </span>
      </div>
      <div className="grid min-h-0 flex-[1.5] grid-cols-[1fr_1.5fr] gap-[0.4cqw] overflow-hidden p-[0.4cqw]">
        {/* Effect controls */}
        <div className="flex min-h-0 flex-col gap-[0.9cqw] overflow-hidden rounded-[0.4cqw] bg-[#232323] p-[1.2cqw]">
          <span className="text-white">Effect Controls · latte_pour.mp4</span>
          {[["Position", "960.0  540.0"], ["Scale", "112.0"], ["Rotation", "0.0°"], ["Opacity", "100.0 %"]].map(([a, b]) => (
            <div key={a} className="flex justify-between border-b border-white/5 pb-[0.5cqw]">
              <span>ƒx {a}</span>
              <span className="text-[#4ea1ff] tabular-nums">{b}</span>
            </div>
          ))}
          <span className="mt-[0.4cqw] text-white">Lumetri Color</span>
          <div className="flex justify-around">
            {["#f59e0b", "#a3a3a3", "#60a5fa"].map((c) => (
              <span key={c} className="size-[5cqw] rounded-full border border-white/20" style={{ background: `radial-gradient(circle at 60% 40%, ${c}55, #111 70%)` }} />
            ))}
          </div>
        </div>
        {/* Program monitor */}
        <div className="flex min-h-0 flex-col overflow-hidden rounded-[0.4cqw] bg-[#232323] p-[0.8cqw]">
          <span className="mb-[0.6cqw] text-white">Program: Café_brand_reel</span>
          <div className="relative min-h-0 flex-1 overflow-hidden bg-black">
            <Clip {...reels.latteArt} className="absolute inset-0" />
            <span className="font-alt absolute inset-x-0 bottom-[8%] text-center text-[2.6cqw] font-extrabold text-white [text-shadow:0_0.2cqw_0_#000]">SAFFRON &amp; SAGE</span>
          </div>
          <div className="mt-[0.6cqw] flex items-center justify-between">
            <span className="text-[#4ea1ff] tabular-nums">00:00:07:12</span>
            <span className="flex gap-[1.2cqw] text-white">
              <span>⏮</span>
              <span>◀</span>
              <span>▶</span>
              <span>⏭</span>
            </span>
            <span className="tabular-nums">00:00:30:00</span>
          </div>
        </div>
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-[0.6fr_2fr_0.12fr] gap-[0.4cqw] overflow-hidden px-[0.4cqw] pb-[0.4cqw]">
        {/* Project bin */}
        <div className="flex min-h-0 flex-col gap-[0.6cqw] overflow-hidden rounded-[0.4cqw] bg-[#232323] p-[1cqw]">
          <span className="text-white">Project: Saffron_&amp;_Sage</span>
          <div className="grid grid-cols-2 gap-[0.6cqw]">
            {[reels.latteArt, reels.coffeePour, reels.coffeeBeans, reels.dough].map((r) => (
              <Poster key={r.poster} src={r.poster} className="aspect-video w-full rounded-[0.3cqw] object-cover" />
            ))}
          </div>
        </div>
        {/* Timeline */}
        <div className="relative flex min-h-0 flex-col gap-[0.3cqw] rounded-[0.4cqw] bg-[#232323] p-[0.8cqw]">
          <div className="flex justify-between pl-[3.4cqw] text-[1.1cqw] tabular-nums">
            {["00:00", "00:05", "00:10", "00:15", "00:20", "00:25"].map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          {tracks.map((t) => (
            <div key={t.n} className="flex min-h-0 flex-1 items-stretch gap-[0.6cqw]">
              <span className="flex w-[2.8cqw] items-center rounded-[0.2cqw] bg-[#2d2d2d] px-[0.4cqw]">{t.n}</span>
              <div className="relative flex-1 rounded-[0.2cqw] bg-[#1d1d1d]">
                {t.clips.map(([l, w, c], i) => (
                  <span key={i} className="absolute inset-y-[8%] flex items-center overflow-hidden rounded-[0.3cqw] border border-black/40" style={{ left: `${l}%`, width: `${w}%`, background: `${c}cc` }}>
                    {"wave" in t &&
                      wave.map((h, j) => <span key={j} className="mx-[0.05cqw] flex-1 bg-black/35" style={{ height: `${h}%` }} />)}
                  </span>
                ))}
              </div>
            </div>
          ))}
          <span className="absolute top-[0.6cqw] bottom-[0.6cqw] left-[38%] w-[0.2cqw] bg-[#4ea1ff]" />
        </div>
        {/* Audio meters */}
        <div className="flex items-end justify-center gap-[0.4cqw] rounded-[0.4cqw] bg-[#232323] p-[0.6cqw]">
          {[72, 64].map((h) => (
            <span key={h} className="w-[0.8cqw] bg-gradient-to-t from-[#22c55e] via-[#eab308] to-[#ef4444]" style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
    </Frame>
  );
}

/** Canva-style video editor */
function ToolCanva() {
  return (
    <Frame className="flex flex-col bg-[#f2f3f5] text-[1.5cqw] text-[#0e1318]">
      <div className="flex items-center gap-[2cqw] bg-gradient-to-r from-[#3b82f6] via-[#7c3aed] to-[#a855f7] px-[2cqw] py-[1cqw] text-white">
        <b>Home</b>
        <span>File</span>
        <span>Resize</span>
        <span className="opacity-80">Café menu reel · 1080 × 1920</span>
        <span className="ml-auto rounded-[0.6cqw] bg-white px-[1.6cqw] py-[0.5cqw] font-semibold text-[#7c3aed]">Share</span>
      </div>
      <div className="flex flex-1 overflow-hidden">
        <div className="flex w-[6cqw] flex-col items-center gap-[2cqw] bg-[#18191b] py-[2cqw] text-[1.1cqw] text-white/70">
          {["Design", "Elements", "Text", "Brand", "Uploads", "Videos"].map((x, i) => (
            <span key={x} className={`flex flex-col items-center gap-[0.4cqw] ${i === 5 ? "text-white" : ""}`}>
              <span className={`size-[2.6cqw] rounded-[0.6cqw] ${i === 5 ? "bg-[#7c3aed]" : "bg-white/15"}`} />
              {x}
            </span>
          ))}
        </div>
        <div className="flex w-[24%] flex-col gap-[1.2cqw] bg-white p-[1.6cqw]">
          <span className="rounded-[0.8cqw] border border-gray-200 px-[1.2cqw] py-[0.8cqw] text-gray-400">⌕ Search videos</span>
          <div className="grid grid-cols-2 gap-[1cqw]">
            {[reels.coffeePour, reels.latteArt, reels.coffeeBeans, reels.dough, reels.phoneCoffee, reels.brushes].map((r) => (
              <Poster key={r.poster} src={r.poster} className="aspect-[3/4] w-full rounded-[0.8cqw] object-cover" />
            ))}
          </div>
        </div>
        <div className="flex flex-1 items-center justify-center bg-[#e8e9ec]">
          <div className="relative aspect-[9/16] h-[90%] overflow-hidden rounded-[0.6cqw] bg-black shadow-xl ring-[0.3cqw] ring-[#7c3aed]">
            <Clip {...reels.coffeePour} />
            <div className="absolute inset-x-[8%] top-[8%] rounded-[1cqw] bg-[#d9672a] px-[1.4cqw] py-[1cqw] text-center text-white">
              <span className="font-luxe block text-[2.6cqw] leading-none italic">New</span>
              <span className="font-alt text-[2.4cqw] font-extrabold uppercase">menu drop</span>
            </div>
            <span className="absolute inset-x-[10%] bottom-[8%] rounded-full bg-white py-[0.8cqw] text-center text-[1.6cqw] font-bold text-[#3b1d0f]">Saffron &amp; Sage · Gulberg</span>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-[1cqw] border-t border-gray-200 bg-white px-[2cqw] py-[1cqw]">
        <span className="flex size-[3cqw] items-center justify-center rounded-full bg-[#7c3aed] text-white">▶</span>
        <span className="tabular-nums">0:04 / 0:15</span>
        {[reels.coffeePour, reels.latteArt, reels.dough, reels.coffeeBeans].map((r, i) => (
          <Poster key={r.poster} src={r.poster} className={`h-[4.6cqw] flex-1 rounded-[0.6cqw] object-cover ${i === 0 ? "ring-[0.3cqw] ring-[#7c3aed]" : ""}`} />
        ))}
        <span className="flex h-[4.6cqw] w-[4cqw] items-center justify-center rounded-[0.6cqw] border border-dashed border-gray-300 text-gray-400">+</span>
      </div>
    </Frame>
  );
}

/** CapCut-style mobile editor */
function ToolCapcut() {
  return (
    <Frame className="flex flex-col bg-[#0d0d0d] text-[3cqw] text-white">
      <div className="flex items-center justify-between px-[5cqw] py-[4cqw]">
        <span>✕</span>
        <span className="text-[2.8cqw] text-white/60">1080P · 30fps</span>
        <span className="rounded-[1.6cqw] bg-[#22d3ee] px-[3cqw] py-[1cqw] text-[2.8cqw] font-semibold text-black">Export</span>
      </div>
      <div className="relative mx-[8cqw] flex-[1.4] overflow-hidden rounded-[2cqw] bg-black">
        <Clip {...reels.brushes} />
        <span className="font-alt absolute inset-x-0 bottom-[10%] text-center text-[5.4cqw] font-extrabold uppercase [text-shadow:0_0.4cqw_0_#000]">
          Glow kit <span className="bg-[#ffe14d] px-[1cqw] text-black">restocked</span>
        </span>
      </div>
      <div className="flex justify-between px-[5cqw] py-[3cqw] text-[2.6cqw] text-white/70 tabular-nums">
        <span>00:04 / 00:12</span>
        <span>▶</span>
        <span>↶ ↷ ⤢</span>
      </div>
      <div className="relative flex flex-1 flex-col justify-center gap-[1.6cqw] px-[3cqw]">
        <div className="flex h-[10cqw] overflow-hidden rounded-[1.4cqw] ring-[0.5cqw] ring-white">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <Poster key={i} src={i % 2 ? reels.brushes.poster : reels.denim.poster} className="h-full flex-1 object-cover" />
          ))}
        </div>
        <div className="flex gap-[1cqw]">
          <span className="h-[4.4cqw] w-[45%] rounded-[1cqw] bg-[#f472b6]/80 px-[1.4cqw] text-[2.4cqw] leading-[4.4cqw]">T Glow kit restocked</span>
          <span className="h-[4.4cqw] w-[30%] rounded-[1cqw] bg-[#facc15]/80 px-[1.4cqw] text-[2.4cqw] leading-[4.4cqw] text-black">✦ Sparkle</span>
        </div>
        <div className="flex h-[4.4cqw] items-center gap-[0.3cqw] rounded-[1cqw] bg-[#14532d] px-[1.4cqw]">
          {wave.slice(0, 40).map((h, j) => (
            <span key={j} className="flex-1 rounded bg-[#4ade80]" style={{ height: `${h * 0.8}%` }} />
          ))}
        </div>
        <span className="absolute top-[10%] bottom-[10%] left-1/2 w-[0.5cqw] bg-white" />
      </div>
      <div className="grid grid-cols-6 gap-[1cqw] border-t border-white/10 px-[3cqw] py-[3cqw] text-center text-[2.2cqw] text-white/75">
        {["Edit", "Audio", "Text", "Stickers", "Effects", "Filters"].map((x) => (
          <span key={x} className="flex flex-col items-center gap-[1cqw]">
            <span className="size-[5cqw] rounded-[1.4cqw] bg-white/10" />
            {x}
          </span>
        ))}
      </div>
    </Frame>
  );
}

/* ───────────────────────── Logos ───────────────────────── */

/** Presents one logo on its brand colour, with faint construction circles behind it. */
function LogoTile({ bg, fg, name, tag, children, grid = true }: { bg: string; fg: string; name: string; tag: string; children: React.ReactNode; grid?: boolean }) {
  return (
    <Frame className="flex flex-col items-center justify-center" style={{ background: bg, color: fg }}>
      {grid && (
        <>
          <div className="absolute size-[70cqw] rounded-full border opacity-[0.12]" style={{ borderColor: fg }} />
          <div className="absolute size-[46cqw] rounded-full border border-dashed opacity-[0.12]" style={{ borderColor: fg }} />
          <div className="absolute inset-x-0 top-1/2 h-px opacity-[0.08]" style={{ background: fg }} />
          <div className="absolute inset-y-0 left-1/2 w-px opacity-[0.08]" style={{ background: fg }} />
        </>
      )}
      <div className="relative flex flex-col items-center gap-[3cqw]">{children}</div>
      <div className="absolute inset-x-[6cqw] bottom-[5cqw] flex justify-between text-[3cqw] tracking-[0.2em] uppercase opacity-60">
        <span>{name}</span>
        <span>{tag}</span>
      </div>
    </Frame>
  );
}

const LogoSaffron = () => (
  <LogoTile bg="#f6e7d3" fg="#3b1d0f" name="Saffron & Sage" tag="Café">
    <div className="relative size-[26cqw] rounded-full bg-[#e8833a]">
      <span className="absolute top-[4cqw] left-[10cqw] h-[16cqw] w-[8cqw] rotate-[20deg] rounded-[50%] bg-[#7a8f5a]" />
      <span className="absolute top-[10cqw] left-[13.6cqw] h-[8cqw] w-[0.8cqw] rotate-[20deg] bg-[#f6e7d3]" />
    </div>
    <span className="font-luxe text-[9cqw] leading-none">Saffron &amp; Sage</span>
  </LogoTile>
);

const LogoHayaa = () => (
  <LogoTile bg="#6e1f39" fg="#f3d9cf" name="Hayaa" tag="Modest wear">
    <span className="font-luxe text-[24cqw] leading-none italic">hayaa</span>
    <span className="text-[3.4cqw] tracking-[0.6em] uppercase">modest wear</span>
  </LogoTile>
);

const LogoNoorah = () => (
  <LogoTile bg="#3f5a3a" fg="#f2efe4" name="Noorah" tag="Skincare">
    <span className="relative h-[13cqw] w-[26cqw] rounded-t-full border-[1.6cqw] border-b-0 border-[#e7c98c]">
      <span className="absolute -bottom-[1.6cqw] left-1/2 size-[5cqw] -translate-x-1/2 rounded-full bg-[#e7c98c]" />
    </span>
    <span className="font-luxe text-[14cqw] leading-none tracking-wide">Noorah</span>
  </LogoTile>
);

const LogoBrightpath = () => (
  <LogoTile bg="#0f2257" fg="#ffffff" name="Brightpath" tag="Academy">
    <div className="flex items-center gap-[4cqw]">
      <span className="font-alt relative flex size-[24cqw] items-center justify-center rounded-[6cqw] bg-[#ffc93c] text-[16cqw] font-extrabold text-[#0f2257]">
        B<span className="absolute -top-[3cqw] -right-[3cqw] size-[7cqw] rounded-full border-[1.4cqw] border-[#0f2257] bg-[#ffc93c]" />
      </span>
      <span className="font-alt text-[10cqw] leading-[0.9] font-bold">
        Bright
        <br />
        path<span className="text-[#ffc93c]">.</span>
      </span>
    </div>
  </LogoTile>
);

const LogoQalam = () => (
  <LogoTile bg="#0d0d0d" fg="#c9a45c" name="Qalam Studio" tag="Architecture">
    <span className="relative font-luxe text-[34cqw] leading-none">
      Q<span className="absolute right-[2cqw] bottom-[5cqw] h-[12cqw] w-[1cqw] rotate-[-40deg] bg-[#c9a45c]" />
    </span>
    <span className="text-[3.6cqw] tracking-[0.5em] uppercase">Qalam Studio</span>
  </LogoTile>
);

const LogoZaiqa = () => (
  <LogoTile bg="#fff4e8" fg="#c2410c" name="Zaiqa" tag="Home kitchen">
    <div className="relative flex flex-col items-center">
      <div className="mb-[1cqw] flex gap-[2cqw]">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-[7cqw] w-[1.6cqw] rounded-full bg-[#fb923c]" style={{ transform: `translateY(${i === 1 ? -1.5 : 0}cqw)` }} />
        ))}
      </div>
      <span className="h-[12cqw] w-[30cqw] rounded-b-full bg-[#c2410c]" />
    </div>
    <span className="font-alt text-[15cqw] leading-none font-extrabold tracking-tight">zaiqa</span>
  </LogoTile>
);

const LogoNimbus = () => (
  <LogoTile bg="#0b1530" fg="#e0e7ff" name="Nimbus IT" tag="Managed IT">
    <div className="relative h-[18cqw] w-[32cqw]">
      <span className="absolute bottom-0 left-0 h-[10cqw] w-full rounded-full bg-gradient-to-r from-[#5b7cff] to-[#a78bfa]" />
      <span className="absolute bottom-[4cqw] left-[5cqw] size-[13cqw] rounded-full bg-[#5b7cff]" />
      <span className="absolute bottom-[3cqw] left-[13cqw] size-[16cqw] rounded-full bg-[#7c6cf6]" />
      <span className="absolute bottom-[3.5cqw] left-[13cqw] flex gap-[1.4cqw]">
        {[0, 1, 2].map((i) => (
          <span key={i} className="size-[2cqw] rounded-full bg-white" />
        ))}
      </span>
    </div>
    <span className="font-alt text-[12cqw] leading-none font-bold">
      nimbus<span className="text-[#a78bfa]">IT</span>
    </span>
  </LogoTile>
);

const LogoKaarvan = () => (
  <LogoTile bg="#e6f4f1" fg="#0f5e57" name="Kaarvan" tag="Travel">
    <div className="relative h-[20cqw] w-[30cqw]">
      <span className="absolute top-0 right-[3cqw] size-[8cqw] rounded-full bg-[#f59e0b]" />
      <span className="absolute bottom-0 left-0 h-0 w-0 border-r-[10cqw] border-b-[16cqw] border-l-[10cqw] border-r-transparent border-b-[#0f5e57] border-l-transparent" />
      <span className="absolute bottom-0 left-[10cqw] h-0 w-0 border-r-[10cqw] border-b-[12cqw] border-l-[10cqw] border-r-transparent border-b-[#14b8a6] border-l-transparent" />
    </div>
    <span className="font-luxe text-[13cqw] leading-none">Kaarvan</span>
  </LogoTile>
);

/** Logo process: sketch → construction → final */
function LogoProcess() {
  return (
    <Frame className="grid grid-cols-3 gap-[1.2cqw] p-[1.2cqw]" style={{ background: "#e9ece4" }}>
      {[
        { t: "01 · Sketch", bg: "#fbfaf6" },
        { t: "02 · Grid", bg: "#f1f4ec" },
        { t: "03 · Final", bg: "#3f5a3a" },
      ].map((p, i) => (
        <div key={p.t} className="relative flex flex-col items-center justify-center gap-[1.4cqw] rounded-[1.4cqw]" style={{ background: p.bg }}>
          {i === 0 && (
            <>
              <span className="h-[5cqw] w-[10cqw] rounded-t-full border-[0.4cqw] border-b-0 border-dashed border-[#555]" />
              <span className="font-luxe text-[4.6cqw] text-[#555] italic">noorah?</span>
              <span className="absolute top-[18%] right-[12%] -rotate-12 text-[1.8cqw] text-[#999]">softer arch ✓</span>
            </>
          )}
          {i === 1 && (
            <>
              <div className="absolute size-[16cqw] rounded-full border border-[#3f5a3a]/30" />
              <div className="absolute size-[10cqw] rounded-full border border-dashed border-[#3f5a3a]/30" />
              <div className="absolute inset-x-[10%] top-1/2 h-px bg-[#3f5a3a]/20" />
              <span className="relative h-[5cqw] w-[10cqw] rounded-t-full border-[0.6cqw] border-b-0 border-[#3f5a3a]" />
              <span className="font-luxe relative text-[5cqw] text-[#3f5a3a]">Noorah</span>
            </>
          )}
          {i === 2 && (
            <>
              <span className="h-[5cqw] w-[10cqw] rounded-t-full border-[0.7cqw] border-b-0 border-[#e7c98c]" />
              <span className="font-luxe text-[5.4cqw] text-[#f2efe4]">Noorah</span>
            </>
          )}
          <span className={`absolute bottom-[1.6cqw] left-[1.6cqw] text-[1.6cqw] tracking-widest uppercase ${i === 2 ? "text-white/60" : "text-black/40"}`}>{p.t}</span>
        </div>
      ))}
    </Frame>
  );
}

/** Logo in use: cup, sleeve and paper bag */
function LogoMockup() {
  return (
    <Frame style={{ background: "linear-gradient(160deg,#ead7c0,#d8bc9c)" }}>
      <div className="absolute bottom-[12%] left-[12%] flex h-[62%] w-[36%] flex-col items-center justify-center gap-[2cqw] rounded-b-[2cqw] bg-[#f6e7d3] shadow-[1.4cqw_2cqw_4cqw_-1cqw_rgb(0_0_0/0.3)]">
        <span className="absolute -top-[4cqw] h-[6cqw] w-[30%] rounded-t-full border-[1cqw] border-b-0 border-[#b98d64]" />
        <span className="relative size-[12cqw] rounded-full bg-[#e8833a]">
          <span className="absolute top-[2cqw] left-[4.6cqw] h-[7cqw] w-[3.4cqw] rotate-[20deg] rounded-[50%] bg-[#7a8f5a]" />
        </span>
        <span className="font-luxe text-[3.6cqw] text-[#3b1d0f]">Saffron &amp; Sage</span>
      </div>
      <div className="absolute right-[14%] bottom-[12%] h-[48%] w-[26%]" style={{ clipPath: "polygon(0 0,100% 0,88% 100%,12% 100%)" }}>
        <div className="flex h-full flex-col items-center bg-white pt-[3cqw]">
          <span className="h-[2cqw] w-full bg-[#3b1d0f]" />
          <div className="mt-[6cqw] flex h-[14cqw] w-full flex-col items-center justify-center gap-[1cqw] bg-[#e8833a]">
            <span className="relative size-[6cqw] rounded-full bg-[#f6e7d3]">
              <span className="absolute top-[1cqw] left-[2.2cqw] h-[3.6cqw] w-[1.8cqw] rotate-[20deg] rounded-[50%] bg-[#7a8f5a]" />
            </span>
          </div>
        </div>
      </div>
      <div className="absolute right-[13%] bottom-[60%] h-[4cqw] w-[28%] rounded-[1cqw] bg-[#3b1d0f]" />
      <span className="absolute top-[5cqw] left-[5cqw] rounded-full bg-black/25 px-[2.4cqw] py-[0.8cqw] text-[2.2cqw] text-white">Logo in use · cup &amp; bag</span>
    </Frame>
  );
}

export const designs = {
  flyerCafe: FlyerCafe,
  flyerAcademy: FlyerAcademy,
  flyerEid: FlyerEid,
  cardsHayaa: CardsHayaa,
  cardsQalam: CardsQalam,
  cardsNoorah: CardsNoorah,
  postNoorah: PostNoorah,
  postCafeQuote: PostCafeQuote,
  blogBanner: BlogBanner,
  blogPin: BlogPin,
  logoSheet: LogoSheet,
  menuCafe: MenuCafe,
  posterEvent: PosterEvent,
  igProfile: IgProfile,
  adFeed: AdFeed,
  adResults: AdResults,
  storyDrop: StoryDrop,
  storyPoll: StoryPoll,
  carouselHayaa: CarouselHayaa,
  contentCalendar: ContentCalendar,
  serpRank: SerpRank,
  searchAd: SearchAd,
  blogArticle: BlogArticle,
  emailNewsletter: EmailNewsletter,
  analyticsDash: AnalyticsDash,
  keywordTable: KeywordTable,
  localProfile: LocalProfile,
  landingPage: LandingPage,
  thumbRoutine: ThumbRoutine,
  thumbGrowth: ThumbGrowth,
  thumbCafe: ThumbCafe,
  timelineEditor: TimelineEditor,
  gradeBeforeAfter: GradeBeforeAfter,
  captionsReel: CaptionsReel,
  statusBoard: StatusBoard,
  toolPremiere: ToolPremiere,
  toolCanva: ToolCanva,
  toolCapcut: ToolCapcut,
  logoSaffron: LogoSaffron,
  logoHayaa: LogoHayaa,
  logoNoorah: LogoNoorah,
  logoBrightpath: LogoBrightpath,
  logoQalam: LogoQalam,
  logoZaiqa: LogoZaiqa,
  logoNimbus: LogoNimbus,
  logoKaarvan: LogoKaarvan,
  logoProcess: LogoProcess,
  logoMockup: LogoMockup,
};

export type DesignKey = keyof typeof designs;
