// All the text on the home page lives here. Replace every [placeholder] with real details.

import type { StaticImageData } from "next/image";

// HERO PHOTO: Amna's cut-out portrait (full picture on desktop) and a head-and-shoulders crop
// (round profile picture on phones and tablets). Set portrait to null to show the placeholder instead.
import portraitPhoto from "@/assets/images/portrait.png";
import portraitFacePhoto from "@/assets/images/portrait-face.png";
const portrait: StaticImageData | null = portraitPhoto;
const portraitFace: StaticImageData | null = portraitFacePhoto;

export const site = {
  portrait,
  portraitFace,
  name: "Amna Naveed",
  firstName: "Amna",
  role: "IT Manager at DEPLLC · Digital marketer & creative",
  company: "DEPLLC",
  currentRole: "IT Manager",
  years: 6,
  phone: "0316 4656966",
  whatsapp: "https://wa.me/923164656966",
  location: "Pakistan",
  availability: "Available for new projects",
  year: 2026,
  socials: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/amna-naveed-12164a228" }],
};

export const heroBadges = ["Meta & TikTok Ads", "Reels & YouTube", "Brand design", "SEO & email"];

export const heroStats = [
  { value: "6+", label: "years of experience" },
  { value: "[XX]+", label: "brands helped" },
  { value: "4", label: "crafts, one partner" },
];

// Scrolling ribbon under the hero.
export const marquee = [
  "Meta Ads",
  "TikTok Ads",
  "Organic growth",
  "Reels & Shorts",
  "Brand identity",
  "Packaging",
  "YouTube edits",
  "SEO",
  "Email marketing",
  "Content strategy",
  "Canva",
];

// Career timeline. Only the current role is confirmed — fill in the earlier ones.
export const experience = [
  {
    when: "Present",
    role: "IT Manager",
    org: "DEPLLC",
    body: "Leading IT for the company — networks, cloud workspaces, devices, backups, security and day-to-day support for the whole team.",
    current: true,
  },
  {
    when: "[Year – Year]",
    role: "[Previous role]",
    org: "[Company]",
    body: "[One or two lines on what you owned and what changed because of you.]",
  },
  {
    when: "Alongside",
    role: "Digital marketing & creative",
    org: "Independent",
    body: "Social media (organic + paid), graphic design and video editing for brands — the same care for systems, applied to growth.",
  },
];

export const intro = {
  lead: "I'm Amna — an IT Manager with six years of experience, and a marketer who designs and edits too.",
  body: "By day I'm the IT Manager at DEPLLC, keeping networks, cloud accounts and a whole team's tech running. That work taught me to think in systems, measure everything and stay calm when things break — and I bring exactly that to marketing. Social media, ads, design and video from one person means the strategy, the creative and the numbers never get lost between hand-offs.",
};

export const quote = {
  text: "Good marketing is mostly paying attention — to the audience, to the numbers, and to the small details nobody else notices.",
  by: "Amna Naveed",
};

export const clients = ["[Client one]", "[Client two]", "[Client three]", "[Client four]", "[Client five]"];

export const toolkit = [
  "Meta Ads Manager",
  "TikTok Ads",
  "Google Ads",
  "GA4",
  "Photoshop",
  "Illustrator",
  "Premiere Pro",
  "After Effects",
  "CapCut",
  "Microsoft 365",
  "Google Workspace",
];
