"use client";

import { useState, useTransition } from "react";
import { frameOptions, nearestRatio, ratioValue } from "@/content/gallery";
import { refreshUploads, signUpload } from "./actions";
import { ACCEPT, fileKind, saveAs } from "./file-kind";
import { field, FramePicker, Icon, mb, serviceIcon, serviceTint, useFeedback, type Frame, type Service } from "./ui";

type QueueItem = {
  file: File;
  preview: string;
  noPreview?: boolean; // the browser can't show this format (HEIC, PSD, PDF…)
  ratio?: number; // the file's own width / height, read from the preview
  progress: number;
  status: "waiting" | "uploading" | "done" | "error";
  error?: string;
};

// Cloudinary free-plan limits per file
const MAX_IMAGE = 10 * 1024 * 1024;
const MAX_VIDEO = 100 * 1024 * 1024;
const NEW = "__new__";

const fileTitle = (name: string) => name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").trim();
const isVideo = (f: File) => fileKind(f) === "video";

function uploadToCloudinary(file: File, sig: Awaited<ReturnType<typeof signUpload>>, onProgress: (p: number) => void) {
  return new Promise<void>((resolve, reject) => {
    const body = new FormData();
    body.append("file", file);
    body.append("api_key", sig.apiKey);
    body.append("signature", sig.signature);
    for (const [k, v] of Object.entries(sig.params)) body.append(k, v);
    const xhr = new XMLHttpRequest();
    xhr.open("POST", `https://api.cloudinary.com/v1_1/${sig.cloudName}/${fileKind(file)}/upload`);
    xhr.upload.onprogress = (e) => e.lengthComputable && onProgress(e.loaded / e.total);
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) return resolve();
      let msg = `Upload failed (${xhr.status})`;
      try {
        msg = JSON.parse(xhr.responseText).error?.message ?? msg;
      } catch {}
      reject(new Error(msg));
    };
    xhr.onerror = () => reject(new Error("Network error — check the internet connection."));
    xhr.send(body);
  });
}

function Step({ n, title, children, aside }: { n: number; title: string; children: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <div className="flex items-center gap-2.5">
        <span className="flex size-6 items-center justify-center rounded-full bg-white/10 text-[12px] font-medium tabular-nums">{n}</span>
        <h3 className="text-[15px] font-medium">{title}</h3>
        {aside && <span className="ml-auto text-xs text-muted">{aside}</span>}
      </div>
      {children}
    </section>
  );
}

export function UploadForm({ services, initialService, onDone }: { services: Service[]; initialService?: string; onDone: (service: string) => void }) {
  const first = services.find((s) => s.slug === initialService) ?? services[0];
  const [service, setService] = useState(first.slug);
  const [category, setCategory] = useState(first.categories[0] ?? NEW);
  const [newCategory, setNewCategory] = useState("");
  const [frame, setFrame] = useState<Frame>("auto");
  const [title, setTitle] = useState("");
  const [brand, setBrand] = useState("");
  const [queue, setQueue] = useState<QueueItem[]>([]);
  const [busy, setBusy] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [lastDone, setLastDone] = useState<string | null>(null);
  const [, startTransition] = useTransition();
  const { toast } = useFeedback();

  const current = services.find((s) => s.slug === service)!;
  const chosenCategory = category === NEW ? newCategory.trim() : category;
  const waiting = queue.filter((i) => i.status === "waiting");
  const hasVideo = queue.some((i) => isVideo(i.file));

  // What "Auto" would pick for the first file, shown under the picker.
  const firstRatio = queue.find((i) => i.ratio)?.ratio;
  const detected = firstRatio ? frameOptions.find((f) => f.value === nearestRatio(firstRatio, 1)) : undefined;
  const autoHint = detected ? `Detected ${detected.label} (${detected.hint}) from your file` : "Keep each file's own shape";

  const addFiles = (files: FileList | null) => {
    if (!files) return;
    const skipped = [...files].filter((f) => !fileKind(f));
    if (skipped.length) toast(`Not a photo or video: ${skipped.map((f) => f.name).join(", ")}`, "error");
    const items: QueueItem[] = [...files]
      .filter((f) => fileKind(f))
      .map((file) => {
        const preview = URL.createObjectURL(file);
        return file.size > (isVideo(file) ? MAX_VIDEO : MAX_IMAGE)
          ? { file, preview, progress: 0, status: "error", error: `Too large — max ${isVideo(file) ? "100 MB for videos" : "10 MB for photos"}` }
          : { file, preview, progress: 0, status: "waiting" };
      });
    setQueue((q) => [...q.filter((i) => i.status !== "done"), ...items]);
    setLastDone(null);
  };

  const update = (file: File, patch: Partial<QueueItem>) => setQueue((q) => q.map((i) => (i.file === file ? { ...i, ...patch } : i)));

  const start = async () => {
    if (!waiting.length) return toast("Choose at least one photo or video.", "error");
    if (!chosenCategory) return toast("Choose or type a category.", "error");
    setBusy(true);
    let ok = 0;
    for (const [n, it] of waiting.entries()) {
      update(it.file, { status: "uploading", progress: 0 });
      try {
        const name = title.trim() ? (waiting.length > 1 ? `${title.trim()} ${n + 1}` : title.trim()) : fileTitle(it.file.name);
        const sig = await signUpload({ service, category: chosenCategory, title: name, brand, frame }, saveAs(it.file));
        await uploadToCloudinary(it.file, sig, (p) => update(it.file, { progress: p }));
        update(it.file, { status: "done", progress: 1 });
        ok++;
      } catch (e) {
        update(it.file, { status: "error", error: e instanceof Error ? e.message : String(e) });
      }
    }
    setBusy(false);
    if (ok) {
      toast(`${ok} file${ok > 1 ? "s" : ""} uploaded to ${current.label} → ${chosenCategory}. Live on the website now.`);
      setLastDone(service);
      setTitle("");
      if (category === NEW) {
        setCategory(chosenCategory);
        setNewCategory("");
      }
      startTransition(() => refreshUploads());
    } else {
      toast("Nothing was uploaded — see the error on each file.", "error");
    }
  };

  // Preview shape for a file: the chosen frame, or its own shape on Auto.
  const previewRatio = (it: QueueItem) => (frame === "auto" ? (it.ratio ?? 1) : ratioValue[frame]);

  return (
    <div className="grid items-start gap-6 xl:grid-cols-[1fr_400px]">
      {/* Files */}
      <div className="flex flex-col gap-5">
        <label
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            addFiles(e.dataTransfer.files);
          }}
          className={`admin-drop group relative flex cursor-pointer flex-col items-center justify-center gap-3 overflow-hidden rounded-[32px] border-2 border-dashed px-6 text-center transition ${queue.length ? "min-h-[150px] py-8" : "min-h-[340px] py-14"} ${dragging ? "border-accent bg-accent/10" : "border-white/15 bg-white/[0.03] hover:border-white/35 hover:bg-white/[0.06]"}`}
        >
          <span className="btn-primary flex size-16 items-center justify-center rounded-[22px] text-white transition group-hover:scale-105">
            <Icon name="upload" className="size-7" />
          </span>
          <span className="text-xl">{dragging ? "Drop to add" : queue.length ? "Add more files" : "Drag & drop photos or videos"}</span>
          <span className="text-sm text-muted">
            or <span className="text-fg underline decoration-white/30 underline-offset-4">browse your computer</span> · JPG, PNG, WEBP, GIF, SVG, HEIC, PSD, AI, PDF, TIFF and more up to 10 MB · videos up to 100 MB
          </span>
          <input type="file" multiple accept={ACCEPT} className="sr-only" onChange={(e) => (addFiles(e.target.files), (e.target.value = ""))} />
        </label>

        {queue.length > 0 && (
          <div>
            <div className="mb-3 flex items-center justify-between text-sm">
              <span className="text-muted">
                {queue.length} file{queue.length > 1 ? "s" : ""} · {mb(queue.reduce((s, i) => s + i.file.size, 0))}
                {frame !== "auto" && <span className="ml-2 rounded-full bg-white/10 px-2 py-0.5 text-xs text-fg">Preview in {frameOptions.find((f) => f.value === frame)?.label}</span>}
              </span>
              {!busy && (
                <button
                  onClick={() => {
                    queue.forEach((i) => URL.revokeObjectURL(i.preview));
                    setQueue([]);
                  }}
                  className="text-muted hover:text-fg"
                >
                  Clear all
                </button>
              )}
            </div>
            <ul className="columns-2 gap-3 sm:columns-3 2xl:columns-4">
              {queue.map((it, i) => (
                <li key={i} className="glass mb-3 break-inside-avoid overflow-hidden rounded-[20px] p-1.5">
                  <div className="relative overflow-hidden rounded-[14px] bg-black/30 transition-[aspect-ratio] duration-300" style={{ aspectRatio: previewRatio(it) }}>
                    {isVideo(it.file) ? (
                      <video
                        src={it.preview}
                        muted
                        playsInline
                        loop
                        preload="metadata"
                        onLoadedMetadata={(e) => update(it.file, { ratio: e.currentTarget.videoWidth / e.currentTarget.videoHeight || 1 })}
                        onMouseEnter={(e) => e.currentTarget.play().catch(() => {})}
                        onMouseLeave={(e) => e.currentTarget.pause()}
                        className="h-full w-full object-cover"
                      />
                    ) : it.noPreview ? (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 px-3 text-center text-muted">
                        <Icon name="photo" className="size-8" />
                        <span className="text-[11px]">No preview{saveAs(it.file) && ` · will be saved as ${saveAs(it.file)!.toUpperCase()}`}</span>
                      </div>
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={it.preview}
                        alt=""
                        onLoad={(e) => update(it.file, { ratio: e.currentTarget.naturalWidth / e.currentTarget.naturalHeight || 1 })}
                        onError={() => update(it.file, { noPreview: true })}
                        className="h-full w-full object-cover"
                      />
                    )}
                    <span className="glass-dark absolute top-2 left-2 flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px]">
                      <Icon name={isVideo(it.file) ? "video" : "photo"} className="size-3.5" />
                      {isVideo(it.file) ? "Video" : "Photo"}
                    </span>
                    {it.status === "uploading" && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#06061a]/70 backdrop-blur-[2px]">
                        <span className="text-2xl font-medium tabular-nums">{Math.round(it.progress * 100)}%</span>
                        <div className="h-1.5 w-3/4 overflow-hidden rounded-full bg-white/15">
                          <div className="btn-primary h-full transition-[width]" style={{ width: `${it.progress * 100}%` }} />
                        </div>
                      </div>
                    )}
                    {it.status === "done" && (
                      <div className="absolute inset-0 flex items-center justify-center bg-emerald-500/25">
                        <span className="flex size-12 items-center justify-center rounded-full bg-emerald-400 text-[#06221a]">
                          <Icon name="check" className="size-6" />
                        </span>
                      </div>
                    )}
                    {!busy && it.status !== "uploading" && (
                      <button
                        onClick={() => {
                          URL.revokeObjectURL(it.preview);
                          setQueue((q) => q.filter((x) => x !== it));
                        }}
                        className="glass-dark absolute top-2 right-2 flex size-7 items-center justify-center rounded-full hover:bg-red-500/60"
                        aria-label={`Remove ${it.file.name}`}
                      >
                        <Icon name="close" className="size-3.5" />
                      </button>
                    )}
                  </div>
                  <p className="truncate px-1.5 pt-2 text-xs">{it.file.name}</p>
                  <p className={`truncate px-1.5 pb-1 text-[11px] ${it.error ? "text-red-300" : "text-muted"}`}>{it.error ?? mb(it.file.size)}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Details */}
      <div className="glass-strong flex flex-col gap-6 rounded-[32px] p-6 xl:sticky xl:top-6">
        <Step n={1} title="Service">
          <div className="grid grid-cols-2 gap-2">
            {services.map((s) => {
              const on = s.slug === service;
              return (
                <button
                  key={s.slug}
                  type="button"
                  onClick={() => {
                    setService(s.slug);
                    setCategory(s.categories[0] ?? NEW);
                  }}
                  className={`flex items-center gap-2.5 rounded-2xl border p-2.5 text-left text-[13px] leading-tight transition ${on ? "border-white/40 bg-white/[0.12]" : "border-white/10 bg-white/[0.03] text-fg/75 hover:border-white/25"}`}
                >
                  <span className={`flex size-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-[#14123a] ${serviceTint[s.slug] ?? "from-white to-white"} ${on ? "" : "opacity-70"}`}>
                    <Icon name={serviceIcon[s.slug] ?? "grid"} className="size-4" />
                  </span>
                  {s.label}
                </button>
              );
            })}
          </div>
        </Step>

        <Step n={2} title="Category">
          <div className="flex flex-wrap gap-1.5">
            {current.categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={`rounded-full px-3 py-1.5 text-[13px] transition ${category === c ? "btn-primary text-white" : "border border-white/12 text-fg/80 hover:bg-white/10"}`}
              >
                {c}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setCategory(NEW)}
              className={`rounded-full px-3 py-1.5 text-[13px] transition ${category === NEW ? "btn-primary text-white" : "border border-dashed border-white/30 text-fg/80 hover:bg-white/10"}`}
            >
              ＋ New category
            </button>
          </div>
          {category === NEW && <input className={field} value={newCategory} onChange={(e) => setNewCategory(e.target.value)} maxLength={40} placeholder="e.g. Brochures" autoFocus />}
        </Step>

        <Step n={3} title="Frame size" aside={hasVideo ? "How the video shows on the site" : "How it shows on the site"}>
          <FramePicker value={frame} onChange={setFrame} detected={autoHint} />
        </Step>

        <Step n={4} title="Details" aside="Optional">
          <input className={field} value={title} onChange={(e) => setTitle(e.target.value)} maxLength={80} placeholder="Title — e.g. Eid sale reel" aria-label="Title" />
          <input className={field} value={brand} onChange={(e) => setBrand(e.target.value)} maxLength={40} placeholder="Brand / client — e.g. Hayaa" aria-label="Brand or client" />
          <p className="-mt-1 text-xs text-muted">If the title is empty, the file name is used.</p>
        </Step>

        <div className="flex flex-col gap-2 border-t border-white/10 pt-5">
          <button onClick={start} disabled={busy || !waiting.length} className="btn-primary flex items-center justify-center gap-2 rounded-full px-6 py-4 font-medium text-white disabled:pointer-events-none disabled:opacity-45">
            <Icon name="upload" className="size-[18px]" />
            {busy ? "Uploading…" : waiting.length ? `Upload ${waiting.length} file${waiting.length > 1 ? "s" : ""}` : "Add files to upload"}
          </button>
          <p className="text-center text-xs text-muted">
            Goes to <span className="text-fg">{current.label}</span> → <span className="text-fg">{chosenCategory || "…"}</span>
          </p>
          {lastDone && (
            <button onClick={() => onDone(lastDone)} className="mt-1 flex items-center justify-center gap-1.5 rounded-full bg-emerald-500/15 px-4 py-2.5 text-sm text-emerald-200 hover:bg-emerald-500/25">
              <Icon name="check" className="size-4" /> Done — see it in the library
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
