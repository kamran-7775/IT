// The pictures beside each service under "What I can do for you." on the home page.
// The admin can pick any uploads or built-in pieces; otherwise each service's featured pieces show.

import type { GalleryItem } from "@/content/gallery";
import { featuredBuiltInEntries, type Overrides } from "./builtins";
import { pieceIndex } from "./deck";
import type { Upload } from "./uploads";

export const CHAPTER_MAX = 6;

export type ChapterPiece = { ref: string; service: string; item: GalleryItem };

export function chapterPieces(slug: string, uploads: Upload[], o: Overrides): ChapterPiece[] {
  const chosen = o.chapters?.[slug];
  if (Array.isArray(chosen)) {
    const index = pieceIndex(uploads, o);
    const hidden = new Set(o.hidden);
    const pieces = chosen.flatMap((ref) => {
      const found = index.get(ref);
      return found && !hidden.has(ref) ? [{ ref, ...found }] : [];
    });
    if (pieces.length) return pieces; // if every chosen piece was deleted, show the featured ones again
  }
  return featuredBuiltInEntries(slug, o).map((e) => ({ ref: e.id, service: slug, item: e.item }));
}
