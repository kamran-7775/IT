// The home page's "A taste of the work" card deck. The admin picks which piece shows on each card
// (any upload or built-in piece) and its label; the choice is saved in the same settings file as other overrides.

import type { GalleryItem } from "@/content/gallery";
import { applyEdit, remainingBuiltIns, type Overrides } from "./builtins";
import type { Upload } from "./uploads";
import { servicePages } from "@/content/services";

export type DeckSlot = { ref: string; kind: string; title?: string }; // ref = upload id or built-in id
export type DeckCard = { ref: string; kind: string; title: string; brand: string; href: string; item: GalleryItem };

export const DECK_SIZE = 4;

export const defaultDeck: DeckSlot[] = [
  { ref: "graphic-design/logo-hayaa", kind: "Logo", title: "Brand identity" },
  { ref: "graphic-design/grand-opening-flyer-saffron-sage", kind: "Flyer" },
  { ref: "social-media-marketing/product-launch-post-noorah", kind: "Post" },
  { ref: "video-editing/animated-captions-bakery", kind: "Video", title: "Reel with animated captions" },
];

/** Every piece the admin can put on a card: uploads and built-in pieces (with edits), by id. */
export function pieceIndex(uploads: Upload[], o: Overrides) {
  const map = new Map<string, { service: string; item: GalleryItem }>();
  for (const u of uploads) map.set(u.id, { service: u.service, item: u.item });
  for (const s of servicePages)
    for (const e of remainingBuiltIns(s.slug, o)) map.set(e.id, { service: s.slug, item: applyEdit(e.item, o.edits[e.id]) });
  return map;
}

/** The admin's saved slots, or the defaults. */
function savedSlots(o: Overrides): DeckSlot[] {
  const saved = Array.isArray(o.deck) && o.deck.length === DECK_SIZE ? o.deck : defaultDeck;
  return saved.map((s, i) => ({ ref: String(s.ref), kind: String(s.kind || defaultDeck[i].kind), title: s.title ? String(s.title) : undefined }));
}

/**
 * The slots with pieces that still exist. A deleted piece is replaced by the slot's default,
 * or by any piece not on another card. Empty only when no pieces are left at all.
 */
export function deckSlots(index: ReturnType<typeof pieceIndex>, o: Overrides): DeckSlot[] {
  if (!index.size) return [];
  const saved = savedSlots(o);
  const used = new Set(saved.map((s) => s.ref).filter((ref) => index.has(ref)));
  return saved.map((slot, i) => {
    if (index.has(slot.ref)) return slot;
    const fallback = defaultDeck[i];
    if (index.has(fallback.ref) && !used.has(fallback.ref)) {
      used.add(fallback.ref);
      return fallback;
    }
    const ref = [...index.keys()].find((id) => !used.has(id)) ?? [...index.keys()][0];
    used.add(ref);
    return { ref, kind: index.get(ref)!.item.category.slice(0, 16) };
  });
}

export function resolveDeck(uploads: Upload[], o: Overrides): DeckCard[] {
  const index = pieceIndex(uploads, o);
  return deckSlots(index, o).map((slot) => {
    const found = index.get(slot.ref)!;
    return {
      ref: slot.ref,
      kind: slot.kind,
      title: slot.title || found.item.title,
      brand: found.item.brand ?? "",
      href: `/services/${found.service}#gallery`,
      item: found.item,
    };
  });
}
