import type { GalleryItem } from "@/content/gallery";
import { getGallery } from "@/lib/uploads";
import { servicePages } from "@/content/services";
import { Gallery, type GalleryGroup } from "./Gallery";

/** Home-page gallery: every service's work, with a tab per service. */
export async function WorkGallery() {
  const perService = await Promise.all(servicePages.map(async (s) => ({ s, items: await getGallery(s.slug) })));

  // "All" tab: a few pieces from each service, interleaved so the mix feels varied.
  const mix: GalleryItem[] = [];
  for (let i = 0; i < 5; i++) {
    for (const { items } of perService) if (items[i]) mix.push(items[i]);
  }

  const groups: GalleryGroup[] = [
    { label: "All work", items: mix },
    ...perService.filter((g) => g.items.length).map(({ s, items }) => ({ label: s.label, items, href: `/services/${s.slug}#gallery` })),
  ];
  return <Gallery groups={groups} initial={12} />;
}

/** Service-page gallery: one service's work, with a tab per category (Flyers, Business cards…). */
export async function ServiceGallery({ slug }: { slug: string }) {
  const items = await getGallery(slug);
  const categories = [...new Set(items.map((i) => i.category))];
  const groups: GalleryGroup[] = [{ label: "All", items }, ...categories.map((c) => ({ label: c, items: items.filter((i) => i.category === c) }))];
  return <Gallery groups={groups} initial={24} />;
}
