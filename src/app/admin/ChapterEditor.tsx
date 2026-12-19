"use client";

import { useMemo, useRef, useState, useTransition } from "react";
import { saveChapter } from "./actions";
import { Picker, Piece } from "./HomeEditor";
import { Icon, serviceIcon, serviceTint, useFeedback, type AdminUpload, type Service } from "./ui";

export type ChapterData = { slug: string; refs: string[]; custom: boolean };

/** Chooses the pictures beside each service under "What I can do for you." on the home page. */
export function ChapterEditor({ everything, services, chapters, max, onUpload }: { everything: AdminUpload[]; services: Service[]; chapters: ChapterData[]; max: number; onUpload: (service: string) => void }) {
  return (
    <section className="mt-14 flex flex-col gap-5">
      <div>
        <h2 className="font-serif text-4xl">“What I can do for you.”</h2>
        <p className="mt-2 text-sm text-muted">Choose the pictures or videos shown beside each service — from 1 to {max}. The first one shows first.</p>
      </div>
      {chapters.map((c) => {
        const service = services.find((s) => s.slug === c.slug);
        return service && <ChapterCard key={`${c.slug}:${c.custom}:${c.refs.join()}`} chapter={c} service={service} everything={everything} services={services} max={max} onUpload={() => onUpload(c.slug)} />;
      })}
    </section>
  );
}

function ChapterCard({ chapter, service, everything, services, max, onUpload }: { chapter: ChapterData; service: Service; everything: AdminUpload[]; services: Service[]; max: number; onUpload: () => void }) {
  const [refs, setRefs] = useState(chapter.refs);
  const [picking, setPicking] = useState<number | null>(null); // refs.length = adding a new one
  const [saving, startSaving] = useTransition();
  const { toast, confirm } = useFeedback();
  const dialog = useRef<HTMLDialogElement>(null);
  const byId = useMemo(() => new Map(everything.map((u) => [u.id, u])), [everything]);
  const dirty = refs.join("\n") !== chapter.refs.join("\n");

  const openPicker = (i: number) => {
    setPicking(i);
    dialog.current?.showModal();
  };
  const moveEarlier = (i: number) => setRefs((r) => r.map((x, j) => (j === i - 1 ? r[i] : j === i ? r[i - 1] : x)));

  const save = (next: string[] | null) =>
    startSaving(async () => {
      try {
        await saveChapter(chapter.slug, next);
        toast(next ? `${service.label}: your pictures are live on the home page.` : `${service.label}: back to the original pictures.`);
      } catch (e) {
        toast(e instanceof Error ? e.message : String(e), "error");
      }
    });
  const reset = async () => {
    if (await confirm({ title: `Reset ${service.label}?`, body: "The home page will show the original pictures for this service.", confirm: "Reset" })) save(null);
  };

  return (
    <div className="rounded-[28px] border border-white/10 bg-white/[0.035] p-5">
      <div className="flex flex-wrap items-center gap-3">
        <span className={`flex size-9 items-center justify-center rounded-xl bg-gradient-to-br text-[#14123a] ${serviceTint[service.slug] ?? "from-white to-white"}`}>
          <Icon name={serviceIcon[service.slug] ?? "grid"} className="size-4" />
        </span>
        <h3 className="text-lg font-medium">{service.label}</h3>
        <span className="text-xs text-muted">{dirty ? "Unsaved changes" : chapter.custom ? "Your choice" : "Original pictures"}</span>
        <a href={`/#${service.slug}`} target="_blank" className="ml-auto flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm hover:bg-white/10">
          <Icon name="external" className="size-4" /> See it live
        </a>
      </div>

      <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
        {refs.map((ref, i) => {
          const u = byId.get(ref);
          const name = u?.title ?? `picture ${i + 1}`;
          return (
            <li key={ref} className="rounded-[20px] border border-white/10 bg-white/[0.03] p-1.5">
              <button onClick={() => openPicker(i)} className="block w-full overflow-hidden rounded-[14px]" aria-label={`Change ${name}`}>
                {u && <Piece u={u} frame={1} />}
              </button>
              <p className="truncate px-1.5 pt-2 text-[13px]">{name}</p>
              <div className="flex items-center gap-1 p-1">
                <button onClick={() => openPicker(i)} className="flex-1 rounded-full bg-white/10 px-2 py-1.5 text-xs hover:bg-white/20">
                  Change
                </button>
                {i > 0 && (
                  <button onClick={() => moveEarlier(i)} className="flex size-7 items-center justify-center rounded-full bg-white/10 hover:bg-white/20" aria-label={`Move ${name} earlier`} title="Move earlier">
                    <Icon name="chevron" className="size-3.5 rotate-180" />
                  </button>
                )}
                {refs.length > 1 && (
                  <button onClick={() => setRefs((r) => r.filter((x) => x !== ref))} className="flex size-7 items-center justify-center rounded-full bg-white/10 hover:bg-red-500/60" aria-label={`Take ${name} off the home page`} title="Take off the home page">
                    <Icon name="close" className="size-3.5" />
                  </button>
                )}
              </div>
            </li>
          );
        })}
        {refs.length < max && (
          <li>
            <button onClick={() => openPicker(refs.length)} className="flex h-full min-h-[150px] w-full flex-col items-center justify-center gap-2 rounded-[20px] border-2 border-dashed border-white/15 text-sm text-muted hover:border-white/35 hover:text-fg">
              <Icon name="photo" className="size-6" /> Add picture
            </button>
          </li>
        )}
      </ul>

      {(dirty || chapter.custom) && (
        <div className="mt-4 flex flex-wrap justify-end gap-2">
          {chapter.custom && (
            <button onClick={reset} disabled={saving} className="rounded-full px-4 py-2.5 text-sm text-fg/80 hover:bg-white/10 disabled:opacity-50">
              Reset to original
            </button>
          )}
          {dirty && (
            <>
              <button onClick={() => setRefs(chapter.refs)} disabled={saving} className="rounded-full px-4 py-2.5 text-sm text-fg/80 hover:bg-white/10 disabled:opacity-50">
                Undo
              </button>
              <button onClick={() => save(refs)} disabled={saving} className="btn-primary flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium text-white disabled:opacity-45">
                <Icon name="check" className="size-4" /> {saving ? "Saving…" : "Save"}
              </button>
            </>
          )}
        </div>
      )}

      <Picker
        dialog={dialog}
        everything={everything}
        services={services}
        current={picking === null ? undefined : refs[picking]}
        onPick={(u) => {
          if (picking === null) return;
          if (refs.some((r, i) => r === u.id && i !== picking)) return toast("That picture is already chosen for this service.", "error");
          setRefs((r) => (picking < r.length ? r.map((x, i) => (i === picking ? u.id : x)) : [...r, u.id]));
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
