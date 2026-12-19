"use client";

import { useMemo, useRef, useState, useTransition } from "react";
import { GalleryMedia } from "@/components/gallery/GalleryMedia";
import { ratioValue } from "@/content/gallery";
import { saveDeck } from "./actions";
import { field, Icon, serviceTint, useFeedback, type AdminUpload, type Service } from "./ui";

export type DeckSlotData = { ref: string; kind: string; title: string };

/** A piece shown at its own shape inside a fixed frame (like a card in the deck). */
export function Piece({ u, frame = 0.8 }: { u: AdminUpload; frame?: number }) {
  const r = ratioValue[u.ratio];
  const size = r >= frame ? { width: "100%", height: `${(frame / r) * 100}%` } : { width: `${(r / frame) * 100}%`, height: "100%" };
  return (
    <div className="relative flex items-center justify-center bg-[radial-gradient(ellipse_at_center,rgb(120_110_255/0.18),transparent_70%)]" style={{ aspectRatio: frame }}>
      <div className="relative overflow-hidden rounded-[14px] shadow-[0_20px_40px_-20px_rgb(0_0_0/0.8)] ring-1 ring-white/15" style={size}>
        {u.item ? (
          <div className="pointer-events-none absolute inset-0 flex items-center">
            <GalleryMedia item={u.item} sizes="300px" />
          </div>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={u.thumb} alt={u.title} className="h-full w-full object-cover" />
        )}
      </div>
    </div>
  );
}

export function HomeEditor({
  everything,
  services,
  initial,
  custom,
  onUpload,
}: {
  everything: AdminUpload[];
  services: Service[];
  initial: DeckSlotData[];
  custom: boolean; // true when the admin has saved their own choice
  onUpload: () => void;
}) {
  const [slots, setSlots] = useState(initial);
  const [picking, setPicking] = useState<number | null>(null);
  const [saving, startSaving] = useTransition();
  const { toast, confirm } = useFeedback();
  const dialog = useRef<HTMLDialogElement>(null);

  const byId = useMemo(() => new Map(everything.map((u) => [u.id, u])), [everything]);
  const label = (slug: string) => services.find((s) => s.slug === slug)?.label ?? slug;
  const dirty = JSON.stringify(slots) !== JSON.stringify(initial);

  const update = (i: number, patch: Partial<DeckSlotData>) => setSlots((s) => s.map((x, j) => (j === i ? { ...x, ...patch } : x)));
  const openPicker = (i: number) => {
    setPicking(i);
    dialog.current?.showModal();
  };

  const save = () =>
    startSaving(async () => {
      try {
        await saveDeck(slots);
        toast("Home page updated — the new cards are live.");
      } catch (e) {
        toast(e instanceof Error ? e.message : String(e), "error");
      }
    });

  const reset = async () => {
    if (!(await confirm({ title: "Go back to the original cards?", body: "The home page will show the four sample pieces it started with.", confirm: "Reset" }))) return;
    startSaving(async () => {
      try {
        await saveDeck(null);
        toast("Home page cards reset.");
      } catch (e) {
        toast(e instanceof Error ? e.message : String(e), "error");
      }
    });
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Where this is on the site */}
      <div className="flex flex-col gap-4 rounded-[28px] border border-white/10 bg-gradient-to-br from-[#2a2a8a]/40 to-[#3a1a6a]/30 p-5 md:flex-row md:items-center">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white/10">
          <Icon name="sparkle" className="size-6" />
        </span>
        <div className="flex-1">
          <p className="font-medium">“A taste of the work” — the card deck near the top of the home page</p>
          <p className="mt-1 text-sm text-muted">
            Choose a picture or video for each of the 4 cards and give it a short label. Pick from anything in your library — to use something new, upload it first.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <a href="/#expertise-title" target="_blank" className="flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-sm hover:bg-white/10">
            <Icon name="external" className="size-4" /> See it live
          </a>
          <button onClick={onUpload} className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2.5 text-sm hover:bg-white/15">
            <Icon name="upload" className="size-4" /> Upload new
          </button>
        </div>
      </div>

      {/* The four cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {slots.map((slot, i) => {
          const u = byId.get(slot.ref);
          return (
            <div key={i} className="admin-card flex flex-col overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.035]" style={{ animationDelay: `${i * 60}ms` }}>
              <div className="flex items-center justify-between px-5 pt-4">
                <span className="text-xs tracking-[0.14em] text-muted uppercase">Card {i + 1}</span>
                {u && (
                  <span className="flex items-center gap-1.5 text-xs text-muted">
                    <span className={`size-2 rounded-full bg-gradient-to-br ${serviceTint[u.service] ?? ""}`} /> {label(u.service)}
                  </span>
                )}
              </div>
              <button onClick={() => openPicker(i)} className="group relative mx-5 mt-3 overflow-hidden rounded-[20px]" aria-label={`Change the picture on card ${i + 1}`}>
                {u ? <Piece u={u} /> : <div className="flex aspect-[4/5] items-center justify-center text-muted">Missing — choose a piece</div>}
                <span className="absolute inset-0 flex items-center justify-center bg-black/55 opacity-0 transition group-hover:opacity-100">
                  <span className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-[#14123a]">
                    <Icon name="photo" className="size-4" /> Change picture
                  </span>
                </span>
              </button>
              <div className="flex flex-1 flex-col gap-3 p-5">
                <label className="flex flex-col gap-1.5 text-xs text-muted">
                  Label <span className="sr-only">(short, e.g. Logo)</span>
                  <input className={`${field} py-2.5`} value={slot.kind} onChange={(e) => update(i, { kind: e.target.value })} maxLength={16} placeholder="e.g. Logo" />
                </label>
                <label className="flex flex-col gap-1.5 text-xs text-muted">
                  Title
                  <input className={`${field} py-2.5`} value={slot.title} onChange={(e) => update(i, { title: e.target.value })} maxLength={60} placeholder={u?.title ?? "Title"} />
                </label>
                <button onClick={() => openPicker(i)} className="mt-auto flex items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-sm hover:bg-white/10">
                  <Icon name="photo" className="size-4" /> Change picture
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Save bar */}
      <div className="sticky bottom-4 z-20 flex flex-wrap items-center justify-between gap-3 rounded-full border border-white/15 bg-[#0e0e2c]/90 py-2.5 pr-2.5 pl-5 shadow-2xl backdrop-blur-xl">
        <span className="text-sm text-muted">{dirty ? "You have unsaved changes." : custom ? "Showing your chosen cards." : "Showing the original sample cards."}</span>
        <div className="flex gap-2">
          {custom && (
            <button onClick={reset} disabled={saving} className="rounded-full px-4 py-2.5 text-sm text-fg/80 hover:bg-white/10 disabled:opacity-50">
              Reset to original
            </button>
          )}
          {dirty && (
            <button onClick={() => setSlots(initial)} disabled={saving} className="rounded-full px-4 py-2.5 text-sm text-fg/80 hover:bg-white/10">
              Undo
            </button>
          )}
          <button onClick={save} disabled={!dirty || saving} className="btn-primary flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium text-white disabled:pointer-events-none disabled:opacity-45">
            <Icon name="check" className="size-4" /> {saving ? "Saving…" : "Save home page"}
          </button>
        </div>
      </div>

      <Picker
        dialog={dialog}
        everything={everything}
        services={services}
        current={picking === null ? undefined : slots[picking]?.ref}
        onPick={(u) => {
          if (picking === null) return;
          update(picking, { ref: u.id, title: "" });
          dialog.current?.close();
        }}
        onUpload={() => {
          dialog.current?.close();
          onUpload();
        }}
        onClose={() => setPicking(null)}
      />
    </div>
  );
}

export function Picker({
  dialog,
  everything,
  services,
  current,
  onPick,
  onUpload,
  onClose,
}: {
  dialog: React.RefObject<HTMLDialogElement | null>;
  everything: AdminUpload[];
  services: Service[];
  current?: string;
  onPick: (u: AdminUpload) => void;
  onUpload: () => void;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const [source, setSource] = useState<"all" | "upload" | "builtin">("all");
  const [service, setService] = useState("all");
  const shown = everything.filter(
    (u) =>
      !u.hidden &&
      (source === "all" || u.source === source) &&
      (service === "all" || u.service === service) &&
      (!query.trim() || `${u.title} ${u.brand} ${u.category}`.toLowerCase().includes(query.trim().toLowerCase())),
  );

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      className="m-auto max-h-none max-w-none bg-transparent p-0 text-fg backdrop:bg-[#04040f]/85 backdrop:backdrop-blur-md"
    >
      <div className="admin-pop flex h-[88vh] w-[min(96vw,1100px)] flex-col overflow-hidden rounded-[28px] border border-white/12 bg-[#0c0c28]/95">
        <div className="flex flex-col gap-3 border-b border-white/10 p-5">
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-serif text-3xl">Choose a picture</h3>
            <div className="flex items-center gap-2">
              <button onClick={onUpload} className="btn-primary flex items-center gap-2 rounded-full px-4 py-2 text-sm text-white">
                <Icon name="upload" className="size-4" /> Upload new
              </button>
              <button onClick={() => dialog.current?.close()} className="flex size-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/20" aria-label="Close">
                <Icon name="close" className="size-4" />
              </button>
            </div>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative flex-1">
              <Icon name="search" className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search…" className={`${field} py-2.5 pl-11 text-sm`} autoFocus />
            </div>
            <select value={service} onChange={(e) => setService(e.target.value)} className="rounded-2xl border border-white/12 bg-white/[0.04] px-3 py-2.5 text-[13px] outline-none" aria-label="Service">
              <option value="all" className="bg-bg">
                All services
              </option>
              {services.map((s) => (
                <option key={s.slug} value={s.slug} className="bg-bg">
                  {s.label}
                </option>
              ))}
            </select>
            <div className="flex rounded-2xl border border-white/12 bg-white/[0.04] p-1">
              {(
                [
                  ["all", "All"],
                  ["upload", "My uploads"],
                  ["builtin", "Built-in"],
                ] as const
              ).map(([k, l]) => (
                <button key={k} onClick={() => setSource(k)} className={`rounded-xl px-3 py-1.5 text-[13px] ${source === k ? "bg-white/15" : "text-muted hover:text-fg"}`}>
                  {l}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-5">
          {shown.length === 0 ? (
            <p className="py-16 text-center text-muted">Nothing matches.</p>
          ) : (
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {shown.map((u) => (
                <li key={u.id}>
                  <button
                    onClick={() => onPick(u)}
                    className={`group w-full overflow-hidden rounded-[20px] border p-1.5 text-left transition hover:-translate-y-0.5 ${u.id === current ? "border-accent bg-accent/15" : "border-white/10 bg-white/[0.03] hover:border-white/30"}`}
                  >
                    <div className="overflow-hidden rounded-[14px]">
                      <Piece u={u} frame={1} />
                    </div>
                    <p className="truncate px-1.5 pt-2 text-[13px]">{u.title}</p>
                    <p className="truncate px-1.5 pb-1 text-[11px] text-muted">
                      {u.category}
                      {u.brand ? ` · ${u.brand}` : ""}
                      {u.source === "upload" ? " · Uploaded" : ""}
                    </p>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </dialog>
  );
}
