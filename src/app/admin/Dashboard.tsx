"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { GalleryMedia } from "@/components/gallery/GalleryMedia";
import { logout } from "./actions";
import { ChapterEditor, type ChapterData } from "./ChapterEditor";
import { HomeEditor, type DeckSlotData } from "./HomeEditor";
import { Library } from "./Library";
import { UploadForm } from "./UploadForm";
import { FeedbackProvider, Icon, mb, serviceIcon, serviceTint, shortDate, type AdminUpload, type IconName, type Service } from "./ui";
import "./admin.css";

export type { AdminUpload };

// The open screen lives in the URL hash (#upload, #all, #graphic-design…) so a reload keeps it.
type View = "overview" | "upload" | "all" | string;

type Props = { services: Service[]; uploads: AdminUpload[]; builtIns: AdminUpload[]; deck: DeckSlotData[]; deckCustom: boolean; chapters: ChapterData[]; chapterMax: number; siteName: string };

export function Dashboard(props: Props) {
  return (
    <FeedbackProvider>
      <Shell {...props} />
    </FeedbackProvider>
  );
}

function Shell({ services, uploads, builtIns, deck, deckCustom, chapters, chapterMax, siteName }: Props) {
  const [view, setViewState] = useState<View>("overview");
  const [menuOpen, setMenuOpen] = useState(false);
  const [uploadTo, setUploadTo] = useState<string | undefined>();

  useEffect(() => {
    const read = () => setViewState(location.hash.slice(1) || "overview");
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  const setView = (v: View) => {
    setViewState(v);
    setMenuOpen(false);
    history.replaceState(null, "", v === "overview" ? location.pathname : `#${v}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const openUpload = (service?: string) => {
    setUploadTo(service);
    setView("upload");
  };

  const service = services.find((s) => s.slug === view);
  // Everything the admin manages: uploads first, then the pieces built into the code.
  const everything = [...uploads, ...builtIns];
  const live = everything.filter((u) => !u.hidden);
  const count = (slug: string) => live.filter((u) => u.service === slug).length;
  const crumbs = view === "upload" ? "Upload" : view === "all" ? "All media" : view === "home" ? "Home page" : service ? `Services / ${service.label}` : "Overview";

  return (
    <div className="admin min-h-screen lg:grid lg:grid-cols-[280px_1fr]">
      {/* Mobile top bar */}
      <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-white/10 bg-[#08081f]/85 px-4 py-3 backdrop-blur-xl lg:hidden">
        <button onClick={() => setMenuOpen(true)} className="flex size-10 items-center justify-center rounded-xl bg-white/10" aria-label="Open menu">
          <Icon name="menu" />
        </button>
        <span className="min-w-0 flex-1 truncate font-medium">{service?.label ?? (view === "upload" ? "Upload" : view === "all" ? "All media" : view === "home" ? "Home page" : "Dashboard")}</span>
        <button onClick={() => openUpload(service?.slug)} className="btn-primary flex size-10 items-center justify-center rounded-xl text-white" aria-label="Upload">
          <Icon name="upload" className="size-[18px]" />
        </button>
      </header>
      <div
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity lg:hidden ${menuOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col border-r border-white/[0.08] bg-[#09091f]/95 backdrop-blur-2xl transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 lg:bg-[#09091f]/70 ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex items-center gap-3 px-5 pt-6 pb-5">
          <span className="btn-primary flex size-11 items-center justify-center rounded-2xl font-serif text-2xl text-white">{siteName.charAt(0)}</span>
          <div className="min-w-0 flex-1">
            <p className="truncate font-medium">{siteName}</p>
            <p className="flex items-center gap-1.5 text-xs text-muted">
              <span className="inline-block size-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgb(52_211_153)]" /> Portfolio admin
            </p>
          </div>
          <button onClick={() => setMenuOpen(false)} className="flex size-8 items-center justify-center rounded-lg text-muted hover:bg-white/10 lg:hidden" aria-label="Close menu">
            <Icon name="close" className="size-4" />
          </button>
        </div>

        <div className="px-4">
          <button onClick={() => openUpload(service?.slug)} className="btn-primary flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-[14px] font-medium text-white">
            <Icon name="upload" className="size-[18px]" /> Upload new
          </button>
        </div>

        <nav className="mt-6 flex flex-1 flex-col gap-6 overflow-y-auto px-3 pb-4">
          <div className="flex flex-col gap-0.5">
            <p className="px-3 pb-2 text-[10.5px] font-medium tracking-[0.16em] text-muted/80 uppercase">Menu</p>
            <NavItem v="overview" icon="grid" label="Dashboard" view={view} setView={setView} />
            <NavItem v="all" icon="photo" label="All media" badge={live.length} view={view} setView={setView} />
            <NavItem v="upload" icon="upload" label="Upload" view={view} setView={() => openUpload(service?.slug)} />
          </div>
          <div className="flex flex-col gap-0.5">
            <p className="px-3 pb-2 text-[10.5px] font-medium tracking-[0.16em] text-muted/80 uppercase">Website</p>
            <NavItem v="home" icon="sparkle" label="Home page" badge={4} view={view} setView={setView} />
          </div>
          <div className="flex flex-col gap-0.5">
            <p className="px-3 pb-2 text-[10.5px] font-medium tracking-[0.16em] text-muted/80 uppercase">Services</p>
            {services.map((s) => (
              <NavItem key={s.slug} v={s.slug} icon={serviceIcon[s.slug] ?? "grid"} tint={serviceTint[s.slug]} label={s.label} badge={count(s.slug)} view={view} setView={setView} />
            ))}
          </div>
        </nav>

        <div className="m-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3">
          <div className="flex items-center justify-between text-xs text-muted">
            <span>Storage used</span>
            <span className="text-fg tabular-nums">{mb(uploads.reduce((s, u) => s + u.bytes, 0))}</span>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-1.5">
            <a href="/" target="_blank" className="flex items-center justify-center gap-1.5 rounded-xl bg-white/[0.06] px-2 py-2 text-xs hover:bg-white/[0.12]">
              <Icon name="external" className="size-3.5" /> Website
            </a>
            <form action={logout}>
              <button className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-white/[0.06] px-2 py-2 text-xs hover:bg-red-500/20 hover:text-red-100">
                <Icon name="logout" className="size-3.5" /> Log out
              </button>
            </form>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="min-w-0 px-4 pt-6 pb-16 md:px-8 lg:px-12 lg:pt-10">
        <div key={view} className="admin-view mx-auto max-w-[1400px]">
          <p className="hidden items-center gap-1.5 text-[13px] text-muted lg:flex">
            <Icon name="grid" className="size-3.5" /> Admin <Icon name="chevron" className="size-3" /> <span className="text-fg/80">{crumbs}</span>
          </p>

          {view === "overview" && <Overview uploads={uploads} builtIns={builtIns} services={services} siteName={siteName} setView={setView} openUpload={openUpload} />}

          {view === "upload" && (
            <>
              <PageTitle title="Upload work" subtitle="Add photos and videos to a service gallery. They go live on the website as soon as they finish." />
              <UploadForm key={uploadTo ?? "any"} services={services} initialService={uploadTo} onDone={(s) => setView(s)} />
            </>
          )}

          {view === "home" && (
            <>
              <PageTitle title="Home page" subtitle="Choose the pictures shown in the “A taste of the work” and “What I can do for you.” sections." />
              <HomeEditor key={JSON.stringify(deck)} everything={everything} services={services} initial={deck} custom={deckCustom} onUpload={() => openUpload()} />
              <ChapterEditor everything={everything} services={services} chapters={chapters} max={chapterMax} onUpload={openUpload} />
            </>
          )}

          {view === "all" && (
            <>
              <PageTitle
                title="All media"
                subtitle={`${live.length} pieces on the website — ${uploads.length} uploaded by you, ${live.length - uploads.length} built into the site.`}
                action={<UploadButton onClick={() => openUpload()} />}
              />
              <Library uploads={everything} services={services} showService onUpload={() => openUpload()} />
            </>
          )}

          {service && (
            <>
              <PageTitle
                icon={serviceIcon[service.slug]}
                tint={serviceTint[service.slug]}
                title={service.label}
                subtitle={`${count(service.slug)} pieces on the website · your uploads show first in the ${service.label} gallery.`}
                action={
                  <div className="flex gap-2">
                    <a href={`/services/${service.slug}#gallery`} target="_blank" className="flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-sm hover:bg-white/10">
                      <Icon name="external" className="size-4" /> View page
                    </a>
                    <UploadButton onClick={() => openUpload(service.slug)} />
                  </div>
                }
              />
              <Library
                key={service.slug}
                uploads={everything.filter((u) => u.service === service.slug)}
                services={services}
                categories={service.categories.filter((c) => everything.some((u) => u.service === service.slug && u.category === c))}
                onUpload={() => openUpload(service.slug)}
              />
            </>
          )}
        </div>
      </main>
    </div>
  );
}

function NavItem({ v, icon, label, badge, tint, view, setView }: { v: View; icon: IconName; label: string; badge?: number; tint?: string; view: View; setView: (v: View) => void }) {
  const on = view === v;
  return (
    <button
      onClick={() => setView(v)}
      className={`group relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[14px] transition ${on ? "bg-white/[0.1] text-fg" : "text-fg/65 hover:bg-white/[0.05] hover:text-fg"}`}
    >
      {on && <span className="absolute top-2 bottom-2 -left-3 w-1 rounded-r-full bg-gradient-to-b from-[#8fb0ff] to-[#e2a8ff]" aria-hidden="true" />}
      <span
        className={`flex size-8 shrink-0 items-center justify-center rounded-lg transition ${tint ? `bg-gradient-to-br ${tint} text-[#14123a] ${on ? "" : "opacity-60 group-hover:opacity-90"}` : on ? "bg-white/15" : "bg-white/[0.06]"}`}
      >
        <Icon name={icon} className="size-4" />
      </span>
      <span className="min-w-0 flex-1 truncate">{label}</span>
      {badge !== undefined && <span className={`rounded-md px-1.5 py-0.5 text-[11px] tabular-nums ${on ? "bg-white/15 text-fg" : "text-muted"}`}>{badge}</span>}
    </button>
  );
}

function PageTitle({ title, subtitle, action, icon, tint }: { title: string; subtitle: string; action?: React.ReactNode; icon?: IconName; tint?: string }) {
  return (
    <div className="mt-3 mb-8 flex flex-wrap items-end justify-between gap-4">
      <div className="flex items-center gap-4">
        {icon && (
          <span className={`hidden size-14 items-center justify-center rounded-2xl bg-gradient-to-br text-[#14123a] shadow-lg sm:flex ${tint}`}>
            <Icon name={icon} className="size-7" />
          </span>
        )}
        <div>
          <h1 className="font-serif text-4xl leading-none md:text-5xl">{title}</h1>
          <p className="mt-2 text-[15px] text-muted">{subtitle}</p>
        </div>
      </div>
      {action}
    </div>
  );
}

function UploadButton({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} className="btn-primary flex items-center gap-2 rounded-full px-5 py-2.5 text-sm text-white">
      <Icon name="upload" className="size-4" /> Upload
    </button>
  );
}

const noop = () => () => {};

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
}

/** Small square preview: an uploaded file's thumbnail, or a built-in piece rendered live. */
function Thumb({ u }: { u: AdminUpload }) {
  if (u.item)
    return (
      <span className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2">
        <GalleryMedia item={u.item} sizes="120px" />
      </span>
    );
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={u.thumb} alt="" loading="lazy" className="h-full w-full object-cover" />;
}

function Overview({
  uploads,
  builtIns,
  services,
  siteName,
  setView,
  openUpload,
}: {
  uploads: AdminUpload[];
  builtIns: AdminUpload[];
  services: Service[];
  siteName: string;
  setView: (v: View) => void;
  openUpload: (s?: string) => void;
}) {
  const live = [...uploads, ...builtIns].filter((u) => !u.hidden);
  const hiddenCount = builtIns.filter((u) => u.hidden).length;
  // Uses the visitor's own clock; the server renders a neutral greeting.
  const hello = useSyncExternalStore(noop, greeting, () => "Welcome back");

  const photos = uploads.filter((u) => u.type === "image").length;
  const videos = uploads.length - photos;
  const [weekAgo] = useState(() => Date.now() - 7 * 24 * 3600 * 1000);
  const thisWeek = uploads.filter((u) => new Date(u.createdAt).getTime() > weekAgo).length;
  const latest = uploads[0];
  const cover = uploads.slice(0, 3);

  const stats: { label: string; value: string; note: string; icon: IconName; tint: string }[] = [
    { label: "On the website", value: String(live.length), note: hiddenCount ? `${hiddenCount} built-in hidden` : "Uploads + built-in pieces", icon: "grid", tint: "from-[#8fb0ff] to-[#8b5cf6]" },
    { label: "Your uploads", value: String(uploads.length), note: `${thisWeek} this week · ${photos} photo${photos === 1 ? "" : "s"}, ${videos} video${videos === 1 ? "" : "s"}`, icon: "upload", tint: "from-[#fbbf77] to-[#f472b6]" },
    { label: "Built-in pieces", value: String(builtIns.length - hiddenCount), note: "Designs, photos & clips in the site", icon: "design", tint: "from-[#5eead4] to-[#6d8bff]" },
    { label: "Last upload", value: latest ? shortDate(latest.createdAt).replace(/,? \d{4}$/, "") : "—", note: latest ? latest.title : "Nothing yet", icon: "clock", tint: "from-[#ff8ac8] to-[#a78bfa]" },
  ];

  return (
    <div className="mt-3 flex flex-col gap-10">
      {/* Welcome */}
      <section className="relative overflow-hidden rounded-[32px] border border-white/12 bg-gradient-to-br from-[#2a2a8a]/70 via-[#1b1650]/70 to-[#3a1a6a]/60 p-6 md:p-9">
        <div className="pointer-events-none absolute -top-24 -right-16 size-72 rounded-full bg-[#8b5cf6]/40 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-28 left-1/3 size-72 rounded-full bg-[#3b82f6]/30 blur-3xl" aria-hidden="true" />
        <div className="relative grid items-center gap-8 md:grid-cols-[1fr_auto]">
          <div>
            <p className="text-sm text-white/70">{hello} 👋</p>
            <h1 className="mt-2 font-serif text-4xl leading-[1.05] md:text-6xl">
              {siteName.split(" ")[0]}&apos;s <span className="text-gradient italic">portfolio</span> studio
            </h1>
            <p className="mt-3 max-w-lg text-white/70">Upload new work, choose its frame size and category, and it shows up on the website straight away.</p>
            <div className="mt-6 flex flex-wrap gap-2">
              <button onClick={() => openUpload()} className="flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-[#14123a] transition hover:-translate-y-0.5">
                <Icon name="upload" className="size-4" /> Upload work
              </button>
              <button onClick={() => setView("all")} className="flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm hover:bg-white/10">
                <Icon name="photo" className="size-4" /> Browse library
              </button>
            </div>
          </div>
          {cover.length > 0 && (
            <div className="relative hidden h-48 w-64 md:block" aria-hidden="true">
              {cover.map((u, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={u.id}
                  src={u.thumb}
                  alt=""
                  className="absolute top-1/2 left-1/2 h-40 w-32 rounded-2xl border-2 border-white/20 object-cover shadow-2xl"
                  style={{ transform: `translate(-50%, -50%) translateX(${(i - (cover.length - 1) / 2) * 62}px) rotate(${(i - (cover.length - 1) / 2) * 8}deg)`, zIndex: i === 1 ? 2 : 1 }}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-[24px] border border-white/10 bg-white/[0.04] p-5 transition hover:border-white/20 hover:bg-white/[0.06]">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted">{s.label}</span>
              <span className={`flex size-9 items-center justify-center rounded-xl bg-gradient-to-br text-[#14123a] ${s.tint}`}>
                <Icon name={s.icon} className="size-[18px]" />
              </span>
            </div>
            <p className="mt-4 truncate font-serif text-4xl leading-none md:text-[44px]">{s.value}</p>
            <p className="mt-2 truncate text-xs text-muted">{s.note}</p>
          </div>
        ))}
      </section>

      {/* Services */}
      <section>
        <div className="mb-4 flex items-baseline justify-between">
          <h2 className="text-xl font-medium">Services</h2>
          <span className="text-sm text-muted">Where your work appears on the site</span>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {services.map((s) => {
            const items = live.filter((u) => u.service === s.slug);
            const share = live.length ? items.length / live.length : 0;
            const catCount = new Set(items.map((i) => i.category)).size;
            return (
              <div key={s.slug} className="group overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.035] transition hover:border-white/20">
                <button onClick={() => setView(s.slug)} className="flex w-full items-center gap-4 p-5 text-left">
                  <span className={`flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-[#14123a] ${serviceTint[s.slug] ?? ""}`}>
                    <Icon name={serviceIcon[s.slug] ?? "grid"} className="size-6" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[17px] font-medium">{s.label}</span>
                    <span className="text-sm text-muted">
                      {items.length} piece{items.length === 1 ? "" : "s"} · {catCount} categor{catCount === 1 ? "y" : "ies"}
                    </span>
                  </span>
                  <span className="flex size-9 items-center justify-center rounded-full bg-white/[0.06] transition group-hover:translate-x-1 group-hover:bg-white/15">
                    <Icon name="chevron" className="size-4" />
                  </span>
                </button>
                <div className="mx-5 h-1 overflow-hidden rounded-full bg-white/[0.06]">
                  <div className={`h-full rounded-full bg-gradient-to-r ${serviceTint[s.slug] ?? ""}`} style={{ width: `${Math.max(share * 100, items.length ? 4 : 0)}%` }} />
                </div>
                <div className="grid grid-cols-5 gap-2 p-5">
                  {items.slice(0, 4).map((u) => (
                    <button key={u.id} onClick={() => setView(s.slug)} className="relative aspect-square overflow-hidden rounded-xl bg-white/5 transition hover:ring-2 hover:ring-white/40" aria-label={u.title}>
                      <Thumb u={u} />
                      {u.type === "video" && <span className="absolute right-1 bottom-1 rounded bg-black/60 px-1 text-[9px]">▶</span>}
                    </button>
                  ))}
                  {Array.from({ length: Math.max(0, 4 - items.length) }).map((_, i) => (
                    <span key={i} className="aspect-square rounded-xl border border-dashed border-white/10" aria-hidden="true" />
                  ))}
                  <button
                    onClick={() => openUpload(s.slug)}
                    className="flex aspect-square items-center justify-center rounded-xl border border-dashed border-white/25 text-2xl text-muted transition hover:border-white/50 hover:bg-white/10 hover:text-fg"
                    aria-label={`Upload to ${s.label}`}
                  >
                    +
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recent */}
      <section>
        <div className="mb-4 flex items-baseline justify-between">
          <h2 className="text-xl font-medium">Recent uploads</h2>
          {uploads.length > 0 && (
            <button onClick={() => setView("all")} className="flex items-center gap-1 text-sm text-muted hover:text-fg">
              View all <Icon name="chevron" className="size-3.5" />
            </button>
          )}
        </div>
        <Library uploads={uploads.slice(0, 10)} services={services} showService compact onUpload={() => openUpload()} />
      </section>
    </div>
  );
}
