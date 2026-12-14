// All the text on the home page lives here.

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
  email: "amnanaveed566@gmail.com",
  whatsapp: "https://wa.me/923164656966",
  location: "Pakistan",
  availability: "Available for new projects",
  year: 2026,
  socials: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/amna-naveed-12164a228" }],
};

export const heroStats = [
  { value: "6+", label: "years of experience" },
  { value: "3", label: "teams led at DEPLLC" },
  { value: "4", label: "services, one person" },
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

// Career timeline. Amna has been at DEPLLC for 6 years: Team Lead first, promoted to IT Manager in 2024.
export const experience = [
  {
    when: "2024 – Present",
    role: "IT Manager",
    org: "DEPLLC",
    body: "Leading the graphic design, web development and SEO (on-page and off-page) teams, and part of the company's management.",
    current: true,
  },
  {
    when: "2020 – 2024",
    role: "Team Lead",
    org: "DEPLLC",
    body: "Ran the team day to day: planning the work, supporting people and keeping projects on schedule. Promoted to IT Manager in 2024.",
  },
  {
    when: "Alongside",
    role: "Digital marketing & creative",
    org: "Independent",
    body: "Social media (organic and paid), digital marketing, graphic design and video editing for brands, with the same care for planning and results.",
  },
];
