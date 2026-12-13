// Photos and videos uploaded from /admin, turned into gallery items.
// The list is cached and refreshed straight away whenever the admin uploads or deletes something.

import { cacheLife, cacheTag } from "next/cache";
import { galleries, isRatio, nearestRatio, type GalleryItem, type Ratio } from "@/content/gallery";
import { servicePages } from "@/content/services";
import { getOverrides, visibleBuiltIns } from "./builtins";
import { cloudinaryConfig, imageUrl, listTagged, videoPoster, videoUrl, type ResourceType } from "./cloudinary";

export const UPLOADS_CACHE_TAG = "uploads";

export type Upload = {
  id: string; // Cloudinary public_id
  type: ResourceType;
  service: string;
  createdAt: string;
  bytes: number;
  frame: Ratio | "auto"; // chosen frame size, or "auto" = the file's own shape
  width: number;
  height: number;
  item: GalleryItem;
};

const widths = [400, 800, 1200, 1800];

/** Cached list for the public pages; refreshed straight away after every upload or delete. */
export async function getUploads(): Promise<Upload[]> {
  "use cache";
  cacheTag(UPLOADS_CACHE_TAG);
  try {
    const uploads = await fetchUploads();
    cacheLife("hours");
    return uploads;
  } catch (err) {
    // Keep the site up if Cloudinary is unreachable: show the built-in gallery and try again soon.
    console.warn(`Uploads skipped — Cloudinary unreachable, retrying soon: ${err instanceof Error ? (err.cause instanceof Error ? err.cause.message : err.message) : err}`);
    cacheLife("minutes");
    return [];
  }
}

/** Fresh, uncached list straight from Cloudinary (used by /admin). Throws if Cloudinary can't be reached. */
export async function fetchUploads(): Promise<Upload[]> {
  const cfg = cloudinaryConfig();
  if (!cfg) return [];
  const resources = await listTagged();

  const slugs = new Set(servicePages.map((s) => s.slug));
  return resources.flatMap((r) => {
    const ctx = r.context?.custom ?? {};
    const service = ctx.service ?? "";
    if (!slugs.has(service)) return [];
    const title = ctx.title || "Untitled";
    const frame = isRatio(ctx.frame) ? ctx.frame : "auto";
    const item: GalleryItem = {
      title,
      category: ctx.category || "Other",
      brand: ctx.brand || undefined,
      ratio: frame === "auto" ? nearestRatio(r.width, r.height) : frame,
      media:
        r.resource_type === "video"
          ? { type: "video", src: videoUrl(cfg, r.public_id), poster: videoPoster(cfg, r.public_id) }
          : {
              type: "photo",
              src: imageUrl(cfg, r.public_id, 1200),
              srcSet: widths.map((w) => `${imageUrl(cfg, r.public_id, w)} ${w}w`).join(", "),
              alt: ctx.alt || title,
            },
    };
    return [{ id: r.public_id, type: r.resource_type, service, createdAt: r.created_at, bytes: r.bytes, frame, width: r.width, height: r.height, item }];
  });
}

/** A service's full gallery: uploaded work first (newest on top), then the built-in pieces (minus hidden, with edits). */
export async function getGallery(slug: string): Promise<GalleryItem[]> {
  const [uploads, overrides] = await Promise.all([getUploads(), getOverrides()]);
  return [...uploads.filter((u) => u.service === slug).map((u) => u.item), ...visibleBuiltIns(slug, overrides)];
}

/** Categories already in use for a service, for the admin's category list. */
export function builtInCategories(slug: string) {
  return [...new Set((galleries[slug] ?? []).map((i) => i.category))];
}
