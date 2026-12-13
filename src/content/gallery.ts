// Gallery for every service. Add, remove or reorder items freely.
// media.type: "design" = sample design built in code (components/designs/Designs.tsx),
//             "image"  = a photo (add it in content/images.ts),
//             "video"  = a clip in /public/videos.
// Photos and videos uploaded from /admin are stored on Cloudinary and added in front of these
// automatically (see lib/uploads.ts) — no need to list them here.
// ratio sets the card shape.

import type { StaticImageData } from "next/image";
import type { DesignKey } from "@/components/designs/Designs";
import { img, reels } from "./images";

export type Ratio = "square" | "portrait" | "tall" | "story" | "landscape" | "video" | "card" | "pin" | "wide";

/** The card shape closest to a picture's real width and height. */
export function nearestRatio(width: number, height: number): Ratio {
  if (!width || !height) return "square";
  const r = width / height;
  let best: Ratio = "square";
  for (const [key, value] of Object.entries(ratioValue) as [Ratio, number][]) {
    if (Math.abs(Math.log(r / value)) < Math.abs(Math.log(r / ratioValue[best]))) best = key;
  }
  return best;
}

export const ratioValue: Record<Ratio, number> = {
  square: 1,
  portrait: 4 / 5,
  tall: 3 / 4,
  story: 9 / 16,
  landscape: 4 / 3,
  video: 16 / 9,
  card: 16 / 10,
  pin: 2 / 3,
  wide: 16 / 7,
};

/** Frame sizes the admin can choose for an upload ("auto" = use the file's own shape). */
export const frameOptions: { value: Ratio; label: string; hint: string }[] = [
  { value: "story", label: "9:16", hint: "Reel · Story · TikTok" },
  { value: "portrait", label: "4:5", hint: "Instagram post" },
  { value: "square", label: "1:1", hint: "Square" },
  { value: "tall", label: "3:4", hint: "Flyer · Poster" },
  { value: "pin", label: "2:3", hint: "Pinterest" },
  { value: "landscape", label: "4:3", hint: "Landscape" },
  { value: "video", label: "16:9", hint: "YouTube · Wide" },
];

export const isRatio = (v: unknown): v is Ratio => typeof v === "string" && v in ratioValue;

export type GalleryMedia =
  | { type: "design"; key: DesignKey }
  | { type: "image"; src: StaticImageData; alt: string }
  // Uploaded from /admin: a ready-made Cloudinary URL with a srcSet of sizes.
  | { type: "photo"; src: string; srcSet: string; alt: string }
  | { type: "video"; src: string; poster: string };

export type GalleryItem = {
  title: string;
  category: string;
  brand?: string;
  ratio: Ratio;
  media: GalleryMedia;
};

const d = (key: DesignKey) => ({ type: "design" as const, key });
const v = (clip: { src: string; poster: string }) => ({ type: "video" as const, ...clip });
const p = (src: StaticImageData, alt: string) => ({ type: "image" as const, src, alt });

export const galleries: Record<string, GalleryItem[]> = {
  "social-media-marketing": [
    { title: "Instagram profile refresh", category: "Feed & profile", brand: "Hayaa", ratio: "tall", media: d("igProfile") },
    { title: "Latte-art reel", category: "Reels", brand: "Saffron & Sage", ratio: "story", media: v(reels.latteArt) },
    { title: "Eid sale — feed ad", category: "Paid ads", brand: "Hayaa", ratio: "portrait", media: d("adFeed") },
    { title: "New drop story", category: "Stories", brand: "Hayaa", ratio: "story", media: d("storyDrop") },
    { title: "Eid campaign results", category: "Paid ads", brand: "Hayaa", ratio: "landscape", media: d("adResults") },
    { title: "Style-notes carousel", category: "Carousels", brand: "Hayaa", ratio: "wide", media: d("carouselHayaa") },
    { title: "Poll story — restock vote", category: "Stories", brand: "Hayaa", ratio: "story", media: d("storyPoll") },
    { title: "Product launch post", category: "Feed & profile", brand: "Noorah", ratio: "square", media: d("postNoorah") },
    { title: "Beauty product reel", category: "Reels", brand: "Noorah", ratio: "story", media: v(reels.brushes) },
    { title: "Monthly content calendar", category: "Planning", brand: "Hayaa", ratio: "landscape", media: d("contentCalendar") },
    { title: "Café flat-lay for the feed", category: "Feed & profile", brand: "Saffron & Sage", ratio: "landscape", media: p(img.coffeeTable, "Coffee cups with latte art and cake on a wooden table") },
    { title: "Café quote post", category: "Feed & profile", brand: "Saffron & Sage", ratio: "square", media: d("postCafeQuote") },
    { title: "Coffee-pour reel", category: "Reels", brand: "Saffron & Sage", ratio: "story", media: v(reels.coffeePour) },
    { title: "Reels studio day", category: "Behind the scenes", ratio: "landscape", media: p(img.vlogRinglight, "Recording a reel in front of a ring light") },
  ],

  "digital-marketing": [
    { title: "#1 on local search", category: "SEO", brand: "Saffron & Sage", ratio: "landscape", media: d("serpRank") },
    { title: "SEO blog article", category: "Blog & content", brand: "Brightpath", ratio: "tall", media: d("blogArticle") },
    { title: "Welcome email", category: "Email", brand: "Noorah", ratio: "tall", media: d("emailNewsletter") },
    { title: "Organic traffic growth", category: "Analytics", ratio: "landscape", media: d("analyticsDash") },
    { title: "Admissions search ad", category: "Google Ads", brand: "Brightpath", ratio: "video", media: d("searchAd") },
    { title: "Business profile & reviews", category: "Local SEO", brand: "Saffron & Sage", ratio: "square", media: d("localProfile") },
    { title: "Keyword rankings report", category: "SEO", brand: "Saffron & Sage", ratio: "landscape", media: d("keywordTable") },
    { title: "Product landing page", category: "Landing pages", brand: "Noorah", ratio: "video", media: d("landingPage") },
    { title: "Blog header graphic", category: "Blog & content", ratio: "video", media: d("blogBanner") },
    { title: "Photos for Google listing", category: "Local SEO", brand: "Saffron & Sage", ratio: "landscape", media: p(img.croissants, "Fresh croissants in a bakery display") },
    { title: "SMS & WhatsApp campaign", category: "Email", ratio: "story", media: v(reels.phoneTyping) },
  ],

  "graphic-design": [
    { title: "Grand opening flyer", category: "Flyers", brand: "Saffron & Sage", ratio: "tall", media: d("flyerCafe") },
    { title: "Business cards", category: "Business cards", brand: "Hayaa", ratio: "card", media: d("cardsHayaa") },
    { title: "Instagram post", category: "Social posts", brand: "Noorah", ratio: "square", media: d("postNoorah") },
    { title: "Blog post header", category: "Blog graphics", ratio: "video", media: d("blogBanner") },
    { title: "Admissions flyer", category: "Flyers", brand: "Brightpath", ratio: "tall", media: d("flyerAcademy") },
    { title: "Logo", category: "Logos", brand: "Hayaa", ratio: "square", media: d("logoHayaa") },
    { title: "Logo process — sketch to final", category: "Logos", brand: "Noorah", ratio: "wide", media: d("logoProcess") },
    { title: "Logo", category: "Logos", brand: "Zaiqa", ratio: "square", media: d("logoZaiqa") },
    { title: "Business cards", category: "Business cards", brand: "Qalam Studio", ratio: "card", media: d("cardsQalam") },
    { title: "Pinterest blog pin", category: "Blog graphics", ratio: "pin", media: d("blogPin") },
    { title: "Eid sale flyer", category: "Flyers", brand: "Hayaa", ratio: "tall", media: d("flyerEid") },
    { title: "Café menu", category: "Menus & print", brand: "Saffron & Sage", ratio: "tall", media: d("menuCafe") },
    { title: "Quote post", category: "Social posts", brand: "Saffron & Sage", ratio: "square", media: d("postCafeQuote") },
    { title: "Business cards", category: "Business cards", brand: "Noorah", ratio: "card", media: d("cardsNoorah") },
    { title: "Logo", category: "Logos", brand: "Brightpath", ratio: "square", media: d("logoBrightpath") },
    { title: "Logo in use", category: "Logos", brand: "Saffron & Sage", ratio: "landscape", media: d("logoMockup") },
    { title: "Logo", category: "Logos", brand: "Nimbus IT", ratio: "square", media: d("logoNimbus") },
    { title: "Logo", category: "Logos", brand: "Qalam Studio", ratio: "square", media: d("logoQalam") },
    { title: "Logo", category: "Logos", brand: "Kaarvan", ratio: "square", media: d("logoKaarvan") },
    { title: "Logo", category: "Logos", brand: "Saffron & Sage", ratio: "square", media: d("logoSaffron") },
    { title: "Logo", category: "Logos", brand: "Noorah", ratio: "square", media: d("logoNoorah") },
    { title: "Logo collection", category: "Logos", ratio: "square", media: d("logoSheet") },
    { title: "Event poster", category: "Posters", ratio: "tall", media: d("posterEvent") },
    { title: "Carousel design", category: "Social posts", brand: "Hayaa", ratio: "wide", media: d("carouselHayaa") },
    { title: "Label mockup", category: "Packaging", brand: "Noorah", ratio: "square", media: p(img.serumBlank, "Serum bottle with a blank label ready for branding") },
    { title: "Packaging shoot", category: "Packaging", brand: "Noorah", ratio: "square", media: p(img.skincare, "Skincare products arranged on a tray") },
  ],

  "video-editing": [
    { title: "Editing in Adobe Premiere Pro", category: "Tools & workflow", brand: "Premiere Pro", ratio: "video", media: d("toolPremiere") },
    { title: "Café brand reel", category: "Reels", brand: "Saffron & Sage", ratio: "story", media: v(reels.coffeePour) },
    { title: "Menu reel in Canva", category: "Tools & workflow", brand: "Canva", ratio: "video", media: d("toolCanva") },
    { title: "Quick edits in CapCut", category: "Tools & workflow", brand: "CapCut", ratio: "story", media: d("toolCapcut") },
    { title: "Animated captions", category: "Reels", brand: "Bakery", ratio: "story", media: d("captionsReel") },
    { title: "YouTube thumbnail", category: "Thumbnails", ratio: "video", media: d("thumbRoutine") },
    { title: "Timeline — trimming the cut", category: "Tools & workflow", ratio: "video", media: v(reels.editCursor) },
    { title: "Beauty product ad", category: "Ads", brand: "Noorah", ratio: "story", media: v(reels.brushes) },
    { title: "Colour grade — before / after", category: "Colour", ratio: "video", media: d("gradeBeforeAfter") },
    { title: "YouTube thumbnail", category: "Thumbnails", ratio: "video", media: d("thumbGrowth") },
    { title: "Colour scopes in the grade", category: "Colour", ratio: "video", media: v(reels.editMonitor) },
    { title: "Fashion texture reel", category: "Reels", brand: "Hayaa", ratio: "story", media: v(reels.denim) },
    { title: "Edit suite", category: "Tools & workflow", ratio: "video", media: v(reels.editScreen) },
    { title: "Latte-art slow motion", category: "Ads", brand: "Saffron & Sage", ratio: "video", media: v(reels.latteArt) },
    { title: "YouTube thumbnail", category: "Thumbnails", ratio: "video", media: d("thumbCafe") },
    { title: "Premiere Pro project", category: "Tools & workflow", ratio: "landscape", media: p(img.editPremiere, "Video editing timeline in Premiere Pro") },
    { title: "Colour wheels & curves", category: "Colour", ratio: "landscape", media: p(img.editColor, "Colour grading panel in editing software") },
    { title: "Behind the edit", category: "Tools & workflow", ratio: "video", media: d("timelineEditor") },
  ],

};

// Which gallery pieces (by position) lead each service: hero collage on the service page and the home-page chapter.
export const featured: Record<string, number[]> = {
  "social-media-marketing": [0, 1, 2],
  "digital-marketing": [1, 0, 2],
  "graphic-design": [0, 5, 1],
  "video-editing": [0, 3, 1],
};
