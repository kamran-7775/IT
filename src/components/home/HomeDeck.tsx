import { getOverrides } from "@/lib/builtins";
import { resolveDeck } from "@/lib/deck";
import { getUploads } from "@/lib/uploads";
import { WorkReel } from "./WorkReel";

/** Loads the cards chosen in /admin → Home page and shows them in the card deck. */
export async function HomeDeck() {
  const [uploads, overrides] = await Promise.all([getUploads(), getOverrides()]);
  const cards = resolveDeck(uploads, overrides);
  return cards.length ? <WorkReel cards={cards} /> : null;
}
