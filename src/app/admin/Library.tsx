"use client";

import { useMemo, useRef, useState, useTransition } from "react";
import { frameOptions, nearestRatio, ratioValue } from "@/content/gallery";
import { GalleryMedia } from "@/components/gallery/GalleryMedia";
import { deleteUpload, setBuiltInHidden, updateBuiltIn, updateUpload } from "./actions";
import { field, FramePicker, frameLabel, Icon, mb, serviceIcon, serviceTint, shortDate, useFeedback, type AdminUpload, type Frame, type Service } from "./ui";

/** Uploaded work in its real frame shape, with filters, preview, edit and delete. */
export function Library({
  uploads,
  services,
  categories,
  showService = false,
  compact = false,
  onUpload,
}: {
  uploads: AdminUpload[];
  services: Service[];
  categories?: string[];
  showService?: boolean;
  compact?: boolean; // dashboard preview: no filters
  onUpload?: () => void;
}) {
  const [category, setCategory] = useState("All");
  const [kind, setKind] = useState<"all" | "image" | "video">("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<"new" | "old" | "name">("new");
  const [source, setSource] = useState<"all" | "upload" | "builtin" | "hidden">("all");
  const [active, setActive] = useState<number | null>(null);
  const [editing, setEditing] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [, startTransition] = useTransition();
  const dialog = useRef<HTMLDialogElement>(null);
  const { toast, confirm } = useFeedback();

  const label = (slug: string) => services.find((s) => s.slug === slug)?.label ?? slug;
  const cats = categories ?? [...new Set(uploads.map((u) => u.category))];
  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = uploads.filter(
      (u) =>
        (category === "All" || u.category === category) &&
        (kind === "all" || u.type === kind) &&
        (source === "all" || (source === "hidden" ? u.hidden : u.source === source && !u.hidden)) &&
        (!q || `${u.title} ${u.brand} ${u.category}`.toLowerCase().includes(q)),
    );
    if (sort === "old") return [...list].reverse();
    if (sort === "name") return [...list].sort((a, b) => a.title.localeCompare(b.title));
    return list;
  }, [uploads, category, kind, query, sort, source]);
  const current = active === null ? null : shown[active];

  const open = (i: number, edit = false) => {
    setActive(i);
    setEditing(edit);
    dialog.current?.showModal();
  };
  const step = (dir: number) => {
    setEditing(false);
    setActive((a) => (a === null ? a : (a + dir + shown.length) % shown.length));
  };

  const restore = (u: AdminUpload) => {
    setBusyId(u.id);
    startTransition(async () => {
      try {
        await setBuiltInHidden(u.id, false);
        toast(`“${u.title}” is back on the website.`);
      } catch (e) {
        toast(e instanceof Error ? e.message : String(e), "error");
      } finally {
        setBusyId(null);
      }
    });
  };

  const remove = async (u: AdminUpload) => {
    if (u.source === "builtin") {
      const ok = await confirm({
        title: `Remove “${u.title}” from the website?`,
        body: "This piece is built into the site's code, so it is hidden rather than erased. You can restore it any time from the Hidden filter.",
        confirm: "Remove",
        danger: true,
      });
      if (!ok) return;
      setBusyId(u.id);
      dialog.current?.close();
      startTransition(async () => {
        try {
          await setBuiltInHidden(u.id, true);
          toast(`“${u.title}” removed from the website.`);
        } catch (e) {
          toast(e instanceof Error ? e.message : String(e), "error");
        } finally {
          setBusyId(null);
        }
      });
      return;
    }
    const ok = await confirm({ title: `Delete “${u.title}”?`, body: "It will be removed from the website and from Cloudinary. This can't be undone.", confirm: "Delete", danger: true });
    if (!ok) return;
    setBusyId(u.id);
    dialog.current?.close();
    startTransition(async () => {
      try {
        await deleteUpload(u.id, u.type);
        toast(`“${u.title}” deleted.`);
      } catch (e) {
        toast(e instanceof Error ? e.message : String(e), "error");
      } finally {
        setBusyId(null);
      }
    });
  };

  return (
    <div>
      {!compact && (
        <div className="mb-6 flex flex-col gap-3">
          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative flex-1">
              <Icon name="search" className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by title, brand or category…" className={`${field} py-2.5 pl-11 text-sm`} />
            </div>
            <div className="flex gap-2">
              <div className="flex rounded-2xl border border-white/12 bg-white/[0.04] p-1">
                {(
                  [
                    ["all", "All"],
                    ["image", "Photos"],
                    ["video", "Videos"],
                  ] as const
                ).map(([k, l]) => (
                  <button key={k} onClick={() => setKind(k)} className={`rounded-xl px-3 py-1.5 text-[13px] transition ${kind === k ? "bg-white/15 text-fg" : "text-muted hover:text-fg"}`}>
                    {l}
                  </button>
                ))}
              </div>
              <select value={source} onChange={(e) => setSource(e.target.value as typeof source)} className="rounded-2xl border border-white/12 bg-white/[0.04] px-3 text-[13px] outline-none" aria-label="Show">
                <option value="all" className="bg-bg">
                  Everything
                </option>
                <option value="upload" className="bg-bg">
                  Uploaded
                </option>
                <option value="builtin" className="bg-bg">
                  Built-in
                </option>
                <option value="hidden" className="bg-bg">
                  Hidden ({uploads.filter((u) => u.hidden).length})
                </option>
              </select>
              <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} className="rounded-2xl border border-white/12 bg-white/[0.04] px-3 text-[13px] outline-none" aria-label="Sort">
                <option value="new" className="bg-bg">
                  Newest
                </option>
                <option value="old" className="bg-bg">
                  Oldest
                </option>
                <option value="name" className="bg-bg">
                  Name A–Z
                </option>
              </select>
            </div>
          </div>
          {cats.length > 0 && (
            <div className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1">
              {["All", ...cats].map((c) => {
                const count = c === "All" ? uploads.length : uploads.filter((u) => u.category === c).length;
                return (
                  <button
                    key={c}
                    onClick={() => setCategory(c)}
                    className={`shrink-0 rounded-full px-3.5 py-1.5 text-[13px] whitespace-nowrap transition ${category === c ? "bg-fg text-bg" : "border border-white/12 text-fg/80 hover:bg-white/10"}`}
                  >
                    {c} <span className="ml-0.5 text-[11px] opacity-60">{count}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {shown.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-[32px] border border-dashed border-white/15 px-6 py-20 text-center">
          <span className="flex size-16 items-center justify-center rounded-[22px] bg-white/[0.06] text-muted">
            <Icon name="photo" className="size-8" />
          </span>
          <p className="text-xl">{uploads.length ? "No matches" : "No uploads yet"}</p>
          <p className="max-w-sm text-sm text-muted">{uploads.length ? "Try another category, type or search." : "Upload photos and videos and they will show up here — and on the website."}</p>
          {!uploads.length && onUpload && (
            <button onClick={onUpload} className="btn-primary mt-2 flex items-center gap-2 rounded-full px-5 py-2.5 text-sm text-white">
              <Icon name="upload" className="size-4" /> Upload now
            </button>
          )}
        </div>
      ) : (
        <ul className={`gap-4 ${compact ? "columns-2 md:columns-3 2xl:columns-5" : "columns-2 md:columns-3 2xl:columns-4"}`}>
          {shown.map((u, i) => (
            <li key={u.id} className={`admin-card group mb-4 break-inside-avoid ${busyId === u.id ? "pointer-events-none opacity-40" : u.hidden ? "opacity-55 grayscale-[60%] hover:opacity-100 hover:grayscale-0" : ""}`} style={{ animationDelay: `${Math.min(i, 12) * 35}ms` }}>
              <div className="relative overflow-hidden rounded-[22px] bg-white/[0.04] ring-1 ring-white/10 transition duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_24px_60px_-20px_rgb(80_60_200/0.6)] group-hover:ring-white/25">
                <button onClick={() => open(i)} className="block w-full text-left" style={{ aspectRatio: ratioValue[u.ratio] }} aria-label={`Preview ${u.title}`}>
                  {u.item ? (
                    <span className="pointer-events-none block transition duration-700 group-hover:scale-[1.04]">
                      <GalleryMedia item={u.item} sizes="(min-width: 1024px) 320px, 50vw" />
                    </span>
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={u.thumb} alt={u.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]" />
                  )}
                </button>
                <span className="pointer-events-none absolute top-2.5 left-2.5 flex flex-wrap gap-1">
                  <span className="glass-dark flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px]">
                    <Icon name={u.type === "video" ? "video" : u.item?.media.type === "design" ? "design" : "photo"} className="size-3.5" />
                    {frameLabel(u.ratio)}
                  </span>
                  {u.hidden ? (
                    <span className="rounded-full bg-amber-400/90 px-2 py-0.5 text-[11px] font-medium text-[#2a1a00]">Hidden</span>
                  ) : (
                    u.source === "builtin" && <span className="glass-dark rounded-full px-2 py-0.5 text-[11px] text-white/75">Built-in</span>
                  )}
                </span>
                {u.type === "video" && !u.item && (
                  <span className="pointer-events-none absolute inset-0 m-auto flex size-12 items-center justify-center rounded-full bg-white/90 pl-1 text-[#14123a] shadow-xl transition group-hover:scale-110">▶</span>
                )}
                <div className="absolute inset-x-0 bottom-0 flex translate-y-2 items-center justify-end gap-1.5 bg-gradient-to-t from-black/70 to-transparent p-2.5 pt-10 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 focus-within:translate-y-0 focus-within:opacity-100">
                  <button onClick={() => open(i)} className="glass-dark flex size-9 items-center justify-center rounded-full hover:bg-white/25" aria-label={`Preview ${u.title}`} title="Preview">
                    <Icon name="eye" className="size-4" />
                  </button>
                  <button onClick={() => open(i, true)} className="glass-dark flex size-9 items-center justify-center rounded-full hover:bg-white/25" aria-label={`Edit ${u.title}`} title="Edit">
                    <Icon name="edit" className="size-4" />
                  </button>
                  {u.hidden ? (
                    <button onClick={() => restore(u)} className="flex h-9 items-center gap-1.5 rounded-full bg-emerald-400 px-3 text-xs font-medium text-[#06221a] hover:bg-emerald-300" title="Show on the website again">
                      <Icon name="eye" className="size-4" /> Restore
                    </button>
                  ) : (
                    <button onClick={() => remove(u)} className="glass-dark flex size-9 items-center justify-center rounded-full text-red-200 hover:bg-red-500/70" aria-label={`Delete ${u.title}`} title={u.source === "builtin" ? "Remove from website" : "Delete"}>
                      <Icon name="trash" className="size-4" />
                    </button>
                  )}
                </div>
              </div>
              <div className="px-1 pt-2.5">
                <p className="truncate text-[14px] font-medium">{u.title}</p>
                <p className="mt-0.5 flex items-center gap-1.5 truncate text-xs text-muted">
                  {showService && <span className={`inline-block size-2 shrink-0 rounded-full bg-gradient-to-br ${serviceTint[u.service] ?? "from-white to-white"}`} title={label(u.service)} />}
                  <span className="truncate">
                    {u.category}
                    {u.brand ? ` · ${u.brand}` : ""}
                    {u.createdAt ? ` · ${shortDate(u.createdAt)}` : ""}
                  </span>
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* Preview + edit */}
      <dialog
        ref={dialog}
        onClose={() => {
          setActive(null);
          setEditing(false);
        }}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        onKeyDown={(e) => {
          if (editing) return;
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="m-auto max-h-none max-w-none bg-transparent p-0 text-fg backdrop:bg-[#04040f]/90 backdrop:backdrop-blur-md"
        aria-label={current?.title ?? "Preview"}
      >
        {current && (
          <div className="admin-pop flex max-h-[94vh] w-[min(96vw,1280px)] flex-col gap-3 overflow-y-auto p-2 lg:flex-row lg:items-stretch">
            <div className="relative flex min-h-[40vh] min-w-0 flex-1 items-center justify-center rounded-[28px] bg-black/40 p-3">
              <div className="w-full overflow-hidden rounded-[18px]" style={{ maxWidth: `calc(82vh * ${ratioValue[current.ratio]})`, aspectRatio: ratioValue[current.ratio] }}>
                {current.item ? (
                  <GalleryMedia key={current.id} item={current.item} large />
                ) : current.type === "video" ? (
                  <video key={current.id} src={current.src} poster={current.poster} controls autoPlay playsInline className="h-full w-full bg-black object-cover" />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={current.id} src={current.src} alt={current.title} className="h-full w-full object-cover" />
                )}
              </div>
              {shown.length > 1 && !editing && (
                <>
                  <button onClick={() => step(-1)} className="glass-dark absolute top-1/2 left-4 flex size-11 -translate-y-1/2 items-center justify-center rounded-full hover:bg-white/25" aria-label="Previous">
                    <Icon name="chevron" className="size-5 rotate-180" />
                  </button>
                  <button onClick={() => step(1)} className="glass-dark absolute top-1/2 right-4 flex size-11 -translate-y-1/2 items-center justify-center rounded-full hover:bg-white/25" aria-label="Next">
                    <Icon name="chevron" className="size-5" />
                  </button>
                </>
              )}
              <span className="glass-dark absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full px-3 py-1 text-xs whitespace-nowrap text-white/80 tabular-nums">
                Shown on site as {frameLabel(current.ratio)} · {(active ?? 0) + 1} / {shown.length}
              </span>
            </div>

            <aside className="flex w-full shrink-0 flex-col rounded-[28px] border border-white/12 bg-[#0e0e2c]/95 p-5 lg:w-[360px]">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs tracking-[0.14em] text-muted uppercase">
                  {editing ? "Edit details" : `${current.source === "builtin" ? "Built-in " : ""}${current.type === "video" ? "video" : current.item?.media.type === "design" ? "design" : "photo"}`}
                </span>
                <button onClick={() => dialog.current?.close()} className="flex size-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/20" aria-label="Close">
                  <Icon name="close" className="size-4" />
                </button>
              </div>

              {editing ? (
                <EditForm
                  key={current.id}
                  upload={current}
                  services={services}
                  onCancel={() => setEditing(false)}
                  onSaved={(t) => {
                    setEditing(false);
                    toast(`Saved “${t}”.`);
                  }}
                />
              ) : (
                <>
                  <h3 className="mt-3 font-serif text-3xl leading-tight">{current.title}</h3>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    <span className="flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-xs">
                      <Icon name={serviceIcon[current.service] ?? "grid"} className="size-3.5" /> {label(current.service)}
                    </span>
                    <span className="rounded-full bg-white/10 px-2.5 py-1 text-xs">{current.category}</span>
                    {current.brand && <span className="rounded-full bg-white/10 px-2.5 py-1 text-xs">{current.brand}</span>}
                    {current.hidden && <span className="rounded-full bg-amber-400/90 px-2.5 py-1 text-xs font-medium text-[#2a1a00]">Hidden from website</span>}
                  </div>
                  <dl className="mt-5 grid grid-cols-2 gap-2 text-sm">
                    {(current.source === "builtin"
                      ? [
                          ["Frame size", current.frame === "auto" ? `Original (${frameLabel(current.ratio)})` : frameLabel(current.frame)],
                          ["Status", current.hidden ? "Hidden" : "On website"],
                          ["Source", "Built into the site"],
                          ["Type", current.type === "video" ? "Video" : current.item?.media.type === "design" ? "Design" : "Photo"],
                        ]
                      : [
                          ["Frame size", current.frame === "auto" ? `Auto (${frameLabel(current.ratio)})` : frameLabel(current.frame)],
                          ["Original", `${current.width} × ${current.height}`],
                          ["File size", mb(current.bytes)],
                          ["Uploaded", shortDate(current.createdAt)],
                        ]
                    ).map(([k, v]) => (
                      <div key={k} className="rounded-2xl bg-white/[0.05] px-3 py-2.5">
                        <dt className="text-[11px] text-muted">{k}</dt>
                        <dd className="mt-0.5 truncate">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-auto flex flex-col gap-2 pt-6">
                    <button onClick={() => setEditing(true)} className="btn-primary flex items-center justify-center gap-2 rounded-full px-4 py-3 text-sm text-white">
                      <Icon name="edit" className="size-4" /> Edit details & frame size
                    </button>
                    <div className="grid grid-cols-2 gap-2">
                      <a href={`/services/${current.service}#gallery`} target="_blank" className="flex items-center justify-center gap-2 rounded-full bg-white/10 px-4 py-2.5 text-sm hover:bg-white/15">
                        <Icon name="external" className="size-4" /> On website
                      </a>
                      {current.hidden ? (
                        <button onClick={() => restore(current)} className="flex items-center justify-center gap-2 rounded-full bg-emerald-500/20 px-4 py-2.5 text-sm text-emerald-100 hover:bg-emerald-500/30">
                          <Icon name="eye" className="size-4" /> Restore
                        </button>
                      ) : (
                        <button onClick={() => remove(current)} className="flex items-center justify-center gap-2 rounded-full bg-red-500/15 px-4 py-2.5 text-sm text-red-200 hover:bg-red-500/25">
                          <Icon name="trash" className="size-4" /> {current.source === "builtin" ? "Remove" : "Delete"}
                        </button>
                      )}
                    </div>
                  </div>
                </>
              )}
            </aside>
          </div>
        )}
      </dialog>
    </div>
  );
}

const NEW = "__new__";

function EditForm({ upload, services, onCancel, onSaved }: { upload: AdminUpload; services: Service[]; onCancel: () => void; onSaved: (title: string) => void }) {
  const [title, setTitle] = useState(upload.title);
  const [brand, setBrand] = useState(upload.brand);
  const [service, setService] = useState(upload.service);
  const [category, setCategory] = useState(upload.category);
  const [newCategory, setNewCategory] = useState("");
  const [frame, setFrame] = useState<Frame>(upload.frame);
  const [saving, startSaving] = useTransition();
  const { toast } = useFeedback();

  const current = services.find((s) => s.slug === service)!;
  const cats = [...new Set([...current.categories, ...(service === upload.service ? [upload.category] : [])])];
  const builtIn = upload.source === "builtin";
  const own = builtIn ? undefined : frameOptions.find((f) => f.value === nearestRatio(upload.width, upload.height));

  const save = () => {
    const cat = category === NEW ? newCategory.trim() : category;
    if (!cat) return toast("Choose or type a category.", "error");
    startSaving(async () => {
      try {
        if (builtIn) await updateBuiltIn(upload.id, { category: cat, title, brand, frame });
        else await updateUpload(upload.id, upload.type, { service, category: cat, title, brand, frame });
        onSaved(title || "Untitled");
      } catch (e) {
        toast(e instanceof Error ? e.message : String(e), "error");
      }
    });
  };

  return (
    <div className="mt-4 flex flex-1 flex-col gap-4 text-sm">
      <label className="flex flex-col gap-1.5 text-muted">
        Title
        <input className={field} value={title} onChange={(e) => setTitle(e.target.value)} maxLength={80} />
      </label>
      <label className="flex flex-col gap-1.5 text-muted">
        Brand / client
        <input className={field} value={brand} onChange={(e) => setBrand(e.target.value)} maxLength={40} placeholder="Optional" />
      </label>
      <label className={`flex-col gap-1.5 text-muted ${builtIn ? "hidden" : "flex"}`}>
        Service
        <select
          className={field}
          value={service}
          onChange={(e) => {
            setService(e.target.value);
            setCategory(services.find((s) => s.slug === e.target.value)?.categories[0] ?? NEW);
          }}
        >
          {services.map((s) => (
            <option key={s.slug} value={s.slug} className="bg-bg">
              {s.label}
            </option>
          ))}
        </select>
      </label>
      <div className="flex flex-col gap-1.5 text-muted">
        Category
        <div className="flex flex-wrap gap-1.5">
          {cats.map((c) => (
            <button key={c} type="button" onClick={() => setCategory(c)} className={`rounded-full px-3 py-1.5 text-[13px] ${category === c ? "btn-primary text-white" : "border border-white/12 text-fg/80 hover:bg-white/10"}`}>
              {c}
            </button>
          ))}
          <button type="button" onClick={() => setCategory(NEW)} className={`rounded-full px-3 py-1.5 text-[13px] ${category === NEW ? "btn-primary text-white" : "border border-dashed border-white/30 text-fg/80"}`}>
            ＋ New
          </button>
        </div>
        {category === NEW && <input className={field} value={newCategory} onChange={(e) => setNewCategory(e.target.value)} maxLength={40} placeholder="New category name" autoFocus />}
      </div>
      <div className="flex flex-col gap-1.5 text-muted">
        Frame size
        <FramePicker value={frame} onChange={setFrame} detected={own ? `Auto uses ${own.label} (${own.hint}) for this file` : builtIn ? "Auto keeps the piece's original shape" : undefined} />
      </div>
      <div className="mt-auto grid grid-cols-2 gap-2 pt-2">
        <button onClick={onCancel} className="rounded-full bg-white/10 px-4 py-3 hover:bg-white/15">
          Cancel
        </button>
        <button onClick={save} disabled={saving} className="btn-primary flex items-center justify-center gap-2 rounded-full px-4 py-3 text-white disabled:opacity-60">
          <Icon name="check" className="size-4" /> {saving ? "Saving…" : "Save"}
        </button>
      </div>
    </div>
  );
}
