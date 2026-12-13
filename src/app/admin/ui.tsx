"use client";

// Shared pieces of the admin dashboard: types, icons, the frame-size picker, toasts and the confirm dialog.

import { createContext, use, useCallback, useRef, useState, type ReactNode } from "react";
import { frameOptions, ratioValue, type GalleryItem, type Ratio } from "@/content/gallery";

export type Service = { slug: string; label: string; categories: string[] };

export type AdminUpload = {
  id: string; // Cloudinary public_id, or "service/slug" for a built-in piece
  source: "upload" | "builtin"; // uploaded from /admin, or built into the code (content/gallery.ts)
  hidden?: boolean; // built-in pieces can be hidden from the website and restored
  item?: GalleryItem; // built-in pieces render from this (designs, photos, clips)
  type: "image" | "video";
  service: string;
  title: string;
  category: string;
  brand: string;
  createdAt: string;
  bytes: number;
  frame: Ratio | "auto"; // what the admin chose
  ratio: Ratio; // the shape actually shown on the website
  width: number;
  height: number;
  thumb: string; // small preview
  src: string; // full-size photo or the video file
  poster?: string;
};

export type Frame = Ratio | "auto";

/* ---------- Icons ---------- */

const paths = {
  grid: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  upload: "M12 16V4m0 0-4 4m4-4 4 4M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2",
  social: "M7 4h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3zm5 4.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM17 7h.01",
  digital: "M4 19V5m0 14h16M8 15l3-4 3 2 5-6",
  design: "M12 3l2.5 5.5L20 9.5l-4 4 1 5.5-5-2.7L7 19l1-5.5-4-4 5.5-1z",
  video: "M4 6h11a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1zm12 4 5-3v10l-5-3",
  photo: "M4 5h16v14H4zM4 15l4-4 5 5 3-3 4 4M15 9h.01",
  external: "M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5",
  logout: "M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 16l-4-4 4-4M6 12h10",
  trash: "M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3",
  menu: "M4 7h16M4 12h16M4 17h16",
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4",
  storage: "M4 6c0-1.1 3.6-2 8-2s8 .9 8 2-3.6 2-8 2-8-.9-8-2zm0 0v12c0 1.1 3.6 2 8 2s8-.9 8-2V6M4 12c0 1.1 3.6 2 8 2s8-.9 8-2",
  edit: "M4 20h4L19 9l-4-4L4 16zM13 7l4 4",
  eye: "M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zm10-3a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  check: "M5 12l5 5L20 7",
  close: "M6 6l12 12M18 6 6 18",
  frame: "M7 3v4H3M17 3v4h4M7 21v-4H3M17 21v-4h4",
  sparkle: "M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6",
  chevron: "M9 6l6 6-6 6",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2",
  alert: "M12 8v5M12 16h.01M10.3 3.9 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z",
} as const;

export type IconName = keyof typeof paths;

export function Icon({ name, className = "size-5" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}

export const serviceIcon: Record<string, IconName> = {
  "social-media-marketing": "social",
  "digital-marketing": "digital",
  "graphic-design": "design",
  "video-editing": "video",
};

// Each service gets its own accent, used on icons and cards.
export const serviceTint: Record<string, string> = {
  "social-media-marketing": "from-[#ff8ac8] to-[#a78bfa]",
  "digital-marketing": "from-[#5eead4] to-[#6d8bff]",
  "graphic-design": "from-[#fbbf77] to-[#f472b6]",
  "video-editing": "from-[#8fb0ff] to-[#8b5cf6]",
};

/* ---------- Helpers ---------- */

export const field =
  "w-full rounded-2xl border border-white/12 bg-white/[0.05] px-4 py-3 text-[15px] text-fg outline-none transition placeholder:text-muted/60 focus:border-accent/80 focus:bg-white/[0.09] focus:ring-4 focus:ring-accent/15";
export const mb = (bytes: number) => (bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`);
export const shortDate = (iso: string) => new Date(iso).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });

const extraLabels: Partial<Record<Ratio, string>> = { card: "16:10", wide: "16:7" };

export function frameLabel(frame: Frame) {
  if (frame === "auto") return "Auto";
  return frameOptions.find((f) => f.value === frame)?.label ?? extraLabels[frame] ?? frame;
}

/** A tiny rectangle drawn in a frame's shape. */
export function FrameShape({ ratio, active }: { ratio: number; active?: boolean }) {
  const w = ratio >= 1 ? 22 : 22 * ratio;
  const h = ratio >= 1 ? 22 / ratio : 22;
  return (
    <span className="flex size-7 items-center justify-center">
      <span className={`block rounded-[3px] border-[1.5px] transition ${active ? "border-white bg-white/30" : "border-current"}`} style={{ width: w, height: h }} />
    </span>
  );
}

/** Choose how a photo or video is framed on the website. */
export function FramePicker({ value, onChange, detected }: { value: Frame; onChange: (f: Frame) => void; detected?: string }) {
  const options: { value: Frame; label: string; hint: string }[] = [{ value: "auto", label: "Auto", hint: detected ?? "Keep the file's own shape" }, ...frameOptions];
  return (
    <div className="grid grid-cols-4 gap-1.5">
      {options.map((o) => {
        const on = value === o.value;
        return (
          <button
            key={o.value}
            type="button"
            onClick={() => onChange(o.value)}
            title={o.hint}
            aria-pressed={on}
            className={`flex flex-col items-center gap-0.5 rounded-2xl px-1 py-2 text-[12px] transition ${on ? "btn-primary text-white" : "border border-white/10 bg-white/[0.04] text-fg/75 hover:border-white/25 hover:text-fg"}`}
          >
            {o.value === "auto" ? (
              <span className="flex size-7 items-center justify-center">
                <Icon name="sparkle" className="size-[18px]" />
              </span>
            ) : (
              <FrameShape ratio={ratioValue[o.value]} active={on} />
            )}
            <span className="font-medium">{o.label}</span>
          </button>
        );
      })}
      <p className="col-span-4 px-1 pt-1 text-xs text-muted">{options.find((o) => o.value === value)?.hint}</p>
    </div>
  );
}

/* ---------- Toasts and confirm dialog ---------- */

type Toast = { id: number; text: string; kind: "success" | "error" };
type ConfirmOptions = { title: string; body?: string; confirm?: string; danger?: boolean };
type Feedback = { toast: (text: string, kind?: Toast["kind"]) => void; confirm: (o: ConfirmOptions) => Promise<boolean> };

const FeedbackContext = createContext<Feedback | null>(null);

export function useFeedback() {
  const f = use(FeedbackContext);
  if (!f) throw new Error("useFeedback must be used inside <FeedbackProvider>");
  return f;
}

export function FeedbackProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [ask, setAsk] = useState<(ConfirmOptions & { resolve: (ok: boolean) => void }) | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const nextId = useRef(0);

  const toast = useCallback((text: string, kind: Toast["kind"] = "success") => {
    const id = ++nextId.current;
    setToasts((t) => [...t, { id, text, kind }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4500);
  }, []);

  const confirm = useCallback(
    (o: ConfirmOptions) =>
      new Promise<boolean>((resolve) => {
        setAsk({ ...o, resolve });
        requestAnimationFrame(() => dialog.current?.showModal());
      }),
    [],
  );

  const answer = (ok: boolean) => {
    ask?.resolve(ok);
    setAsk(null);
    dialog.current?.close();
  };

  return (
    <FeedbackContext value={{ toast, confirm }}>
      {children}

      <div className="pointer-events-none fixed right-4 bottom-4 z-[100] flex w-[min(92vw,380px)] flex-col gap-2" aria-live="polite">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`admin-toast pointer-events-auto flex items-start gap-3 rounded-2xl border px-4 py-3 text-sm shadow-2xl backdrop-blur-xl ${t.kind === "success" ? "border-emerald-300/25 bg-[#0d2a2a]/90 text-emerald-50" : "border-red-300/25 bg-[#2a0d1a]/90 text-red-50"}`}
          >
            <span className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full ${t.kind === "success" ? "bg-emerald-400/25 text-emerald-200" : "bg-red-400/25 text-red-200"}`}>
              <Icon name={t.kind === "success" ? "check" : "alert"} className="size-3.5" />
            </span>
            <span className="leading-snug">{t.text}</span>
          </div>
        ))}
      </div>

      <dialog
        ref={dialog}
        onCancel={(e) => {
          e.preventDefault();
          answer(false);
        }}
        className="m-auto max-w-none bg-transparent p-0 text-fg backdrop:bg-[#05051a]/80 backdrop:backdrop-blur-sm"
      >
        {ask && (
          <div className="glass-strong w-[min(92vw,420px)] rounded-[28px] bg-[#0f0f2e]/95 p-6">
            <span className={`flex size-11 items-center justify-center rounded-2xl ${ask.danger ? "bg-red-500/15 text-red-300" : "bg-white/10"}`}>
              <Icon name={ask.danger ? "trash" : "alert"} />
            </span>
            <h3 className="mt-4 text-lg font-medium">{ask.title}</h3>
            {ask.body && <p className="mt-1.5 text-sm leading-relaxed text-muted">{ask.body}</p>}
            <div className="mt-6 flex justify-end gap-2">
              <button onClick={() => answer(false)} className="rounded-full px-5 py-2.5 text-sm text-fg/80 hover:bg-white/10">
                Cancel
              </button>
              <button
                autoFocus
                onClick={() => answer(true)}
                className={`rounded-full px-5 py-2.5 text-sm font-medium text-white ${ask.danger ? "bg-red-500 hover:bg-red-400" : "btn-primary"}`}
              >
                {ask.confirm ?? "OK"}
              </button>
            </div>
          </div>
        )}
      </dialog>
    </FeedbackContext>
  );
}
