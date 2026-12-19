// The built-in gallery pieces (listed in content/gallery.ts) can be edited or deleted from /admin.
// Code can't change while the site runs, so those changes are kept as "overrides" in a small JSON file
// on Cloudinary and applied on top of the list in code. Deleted pieces are gone for good: they are
// left out everywhere, the admin included. "hidden" holds pieces removed before deleting was permanent; those can be restored.

import { cacheLife, cacheTag } from "next/cache";
import { featured, galleries, type GalleryItem, type Ratio } from "@/content/gallery";
import { cloudinaryConfig, readRawJson, writeRawJson } from "./cloudinary";

export const OVERRIDES_ID = "portfolio-settings/overrides.json";

export type BuiltInEdit = { title?: string; category?: string; brand?: string; frame?: Ratio | "auto" };
export type Overrides = {
  hidden: string[];
  deleted: string[];
  edits: Record<string, BuiltInEdit>;
  deck?: { ref: string; kind: string; title?: string }[]; // home page card deck (see lib/deck.ts)
  chapters?: Record<string, string[]>; // home page pictures per service (see lib/chapters.ts)
};

const empty = (): Overrides => ({ hidden: [], deleted: [], edits: {} });

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Every built-in piece of a service with a stable id, e.g. "graphic-design/logo-hayaa". */
export function builtInEntries(slug: string): { id: string; item: GalleryItem }[] {
  const seen = new Map<string, number>();
  return (galleries[slug] ?? []).map((item) => {
    const base = `${slug}/${slugify([item.title, item.brand].filter(Boolean).join(" ")) || "item"}`;
    const n = (seen.get(base) ?? 0) + 1;
    seen.set(base, n);
    return { id: n > 1 ? `${base}-${n}` : base, item };
  });
}

/** The built-in pieces of a service that the admin has not deleted. */
export function remainingBuiltIns(slug: string, o: Overrides) {
  const deleted = new Set(o.deleted);
  return builtInEntries(slug).filter((e) => !deleted.has(e.id));
}

/** A built-in piece with the admin's edits applied. */
export function applyEdit(item: GalleryItem, edit: BuiltInEdit | undefined): GalleryItem {
  if (!edit) return item;
  return {
    ...item,
    title: edit.title || item.title,
    category: edit.category || item.category,
    brand: edit.brand === undefined ? item.brand : edit.brand || undefined,
    ratio: edit.frame && edit.frame !== "auto" ? edit.frame : item.ratio,
  };
}

/** Fresh read from Cloudinary (admin). Throws if Cloudinary can't be reached. */
export async function readOverrides(): Promise<Overrides> {
  if (!cloudinaryConfig()) return empty();
  const data = await readRawJson<Partial<Overrides>>(OVERRIDES_ID);
  return {
    hidden: Array.isArray(data?.hidden) ? data.hidden : [],
    deleted: Array.isArray(data?.deleted) ? data.deleted : [],
    edits: data?.edits && typeof data.edits === "object" ? data.edits : {},
    deck: Array.isArray(data?.deck) ? data.deck : undefined,
    chapters: data?.chapters && typeof data.chapters === "object" ? data.chapters : undefined,
  };
}

/** Cached read for the public pages; refreshed whenever the admin saves (same tag as uploads). */
export async function getOverrides(): Promise<Overrides> {
  "use cache";
  cacheTag("uploads");
  try {
    const o = await readOverrides();
    cacheLife("hours");
    return o;
  } catch (err) {
    // Handled: the site keeps working without it and tries again in a few minutes. A short warning is enough.
    console.warn(`Gallery edits skipped — Cloudinary unreachable, retrying soon: ${err instanceof Error ? (err.cause instanceof Error ? err.cause.message : err.message) : err}`);
    cacheLife("minutes");
    return empty();
  }
}

export async function saveOverrides(o: Overrides) {
  await writeRawJson(OVERRIDES_ID, o);
}

/** The built-in pieces of a service that are still shown, with edits applied. */
export function visibleBuiltIns(slug: string, o: Overrides): GalleryItem[] {
  const hidden = new Set(o.hidden);
  return remainingBuiltIns(slug, o)
    .filter((e) => !hidden.has(e.id))
    .map((e) => applyEdit(e.item, o.edits[e.id]));
}

/** The pieces that lead a service (hero collage, home-page chapter), skipping hidden and deleted ones. */
export function featuredBuiltInEntries(slug: string, o: Overrides): { id: string; item: GalleryItem }[] {
  const entries = builtInEntries(slug);
  const hidden = new Set([...o.hidden, ...o.deleted]);
  const picks = (featured[slug] ?? [0, 1, 2]).map((n) => entries[n]).filter((e) => e && !hidden.has(e.id));
  // Top up from the rest if some featured pieces were removed.
  for (const e of entries) {
    if (picks.length >= 3) break;
    if (!hidden.has(e.id) && !picks.includes(e)) picks.push(e);
  }
  return picks.map((e) => ({ id: e.id, item: applyEdit(e.item, o.edits[e.id]) }));
}

export const featuredBuiltIns = (slug: string, o: Overrides): GalleryItem[] => featuredBuiltInEntries(slug, o).map((e) => e.item);
