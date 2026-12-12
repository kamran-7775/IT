// Content for each dedicated service page (/services/<slug>).
// Replace every [placeholder] with real details, prices and numbers.

import type { StaticImageData } from "next/image";
import { img } from "./images";

export type ShowcaseKind = "social" | "digital" | "design" | "video" | "it";

export type ServicePage = {
  slug: string;
  label: string;
  short: string;
  heroImage: StaticImageData;
  heroAlt: string;
  teaser: string;
  showcase: ShowcaseKind;
  eyebrow: string;
  title: string;
  highlight: string; // word(s) in the title shown in the accent colour
  intro: string;
  stats: { value: string; label: string }[];
  included: { title: string; body: string }[];
  showcaseTitle: string;
  showcaseIntro: string;
  process: { title: string; body: string }[];
  packages: { name: string; price: string; note: string; features: string[]; featured?: boolean }[];
  faqs: { q: string; a: string }[];
};

export const servicePages: ServicePage[] = [
  {
    slug: "social-media-marketing",
    short: "Organic + paid",
    heroImage: img.coffeeTable,
    heroAlt: "Coffee cups with latte art on a café table",
    teaser: "Reels, carousels and community that grow a real audience — and Meta & TikTok campaigns that turn it into sales.",
    label: "Social Media Marketing",
    showcase: "social",
    eyebrow: "Organic + Paid Social",
    title: "Grow the audience. Then turn it into customers.",
    highlight: "customers.",
    intro:
      "Organic content builds trust and community; paid ads put it in front of the right people at scale. I run both together, so every post and every rupee of ad spend works toward the same goal.",
    stats: [
      { value: "[XX]+", label: "brands managed" },
      { value: "[X]M+", label: "organic reach generated" },
      { value: "Rs [XX]M+", label: "ad spend managed" },
      { value: "[X.X]×", label: "average ROAS" },
    ],
    included: [
      { title: "Content strategy", body: "Audience research, content pillars, tone of voice and a monthly calendar." },
      { title: "Reels & posts", body: "Trend-led reels, carousels and stories designed and written to stop the scroll." },
      { title: "Community management", body: "Replies, DMs and comments handled daily so no lead goes cold." },
      { title: "Meta & TikTok Ads", body: "Campaign structure, audiences, lookalikes and retargeting funnels." },
      { title: "Creative testing", body: "A/B tests on hooks, visuals and copy — budget moves to the winners." },
      { title: "Tracking & reports", body: "Pixel, Conversions API and a clear weekly report on what's working." },
    ],
    showcaseTitle: "Feed, calendar and campaign — side by side",
    showcaseIntro: "A look at how organic content and paid campaigns are planned and measured together.",
    process: [
      { title: "Audit", body: "Profiles, past content, competitors and ad account health." },
      { title: "Plan", body: "Content calendar, campaign structure and monthly budget split." },
      { title: "Produce", body: "Posts, reels and ad creatives made in weekly batches." },
      { title: "Launch", body: "Scheduling, campaign setup and tracking verified." },
      { title: "Scale", body: "Weekly optimisation; winners get more budget." },
    ],
    packages: [
      { name: "Starter", price: "Rs [XX,XXX]", note: "per month", features: ["2 platforms", "12 posts + 4 reels", "Community management", "Monthly report"] },
      {
        name: "Growth",
        price: "Rs [XX,XXX]",
        note: "per month + ad spend",
        featured: true,
        features: ["3 platforms", "20 posts + 8 reels", "Meta Ads management", "Creative A/B testing", "Weekly report"],
      },
      { name: "Scale", price: "Rs [XX,XXX]", note: "per month + ad spend", features: ["All platforms", "Daily content", "Meta + TikTok + Google Ads", "Dedicated strategy calls"] },
    ],
    faqs: [
      { q: "Do I need both organic and paid?", a: "Not always. Organic builds trust over time; paid brings faster, measurable results. Most brands get the best return from a mix — I'll recommend a split after the audit." },
      { q: "How much ad budget do I need?", a: "You can start testing from around Rs [XX,XXX] per month. Budget is scaled only once campaigns show profitable results." },
      { q: "When will I see results?", a: "Paid campaigns show data within the first 1–2 weeks. Organic growth usually becomes clear within 60–90 days of consistent posting." },
    ],
  },
  {
    slug: "digital-marketing",
    short: "SEO, content & email",
    heroImage: img.croissants,
    heroAlt: "Fresh croissants in a bakery display",
    teaser: "Google rankings, local listings, email and analytics — the quiet engine that keeps customers coming in.",
    label: "Digital Marketing",
    showcase: "digital",
    eyebrow: "SEO · Content · Email · Analytics",
    title: "Get found on Google. Stay in the inbox.",
    highlight: "Google.",
    intro:
      "Digital marketing is the organic engine that keeps bringing customers long after a post is forgotten — search rankings, local listings, email lists and the analytics that tie it all together.",
    stats: [
      { value: "[XX]+", label: "keywords on page 1" },
      { value: "+[XXX]%", label: "organic traffic growth" },
      { value: "[XX]%", label: "average email open rate" },
      { value: "[XX]+", label: "Google profiles optimised" },
    ],
    included: [
      { title: "SEO", body: "Keyword research, on-page fixes, technical SEO and content that ranks." },
      { title: "Local SEO", body: "Google Business Profile setup, reviews strategy and map-pack visibility." },
      { title: "Content marketing", body: "Blogs, landing pages and lead magnets written for people and search engines." },
      { title: "Email marketing", body: "Newsletters, welcome flows and campaigns that bring customers back." },
      { title: "Google Ads (Search)", body: "High-intent search campaigns for people already looking for you." },
      { title: "Analytics", body: "GA4, Search Console and dashboards that show exactly where leads come from." },
    ],
    showcaseTitle: "Rankings, traffic and email — measured",
    showcaseIntro: "Sample dashboards showing how search, traffic and email performance are tracked.",
    process: [
      { title: "Audit", body: "Website, rankings, competitors and analytics setup." },
      { title: "Research", body: "Keywords, search intent and content gaps." },
      { title: "Fix", body: "Technical and on-page improvements first." },
      { title: "Publish", body: "Content, listings and email campaigns go live." },
      { title: "Report", body: "Monthly rankings, traffic and leads report." },
    ],
    packages: [
      { name: "Local", price: "Rs [XX,XXX]", note: "per month", features: ["Google Business Profile", "Local SEO", "Reviews strategy", "Monthly report"] },
      { name: "Growth", price: "Rs [XX,XXX]", note: "per month", featured: true, features: ["Full SEO", "4 blog posts", "Email newsletter", "GA4 dashboard"] },
      { name: "Performance", price: "Rs [XX,XXX]", note: "per month + ad spend", features: ["SEO + content", "Google Search Ads", "Email automation", "Bi-weekly calls"] },
    ],
    faqs: [
      { q: "How long does SEO take?", a: "Usually 3–6 months for meaningful ranking gains, depending on competition and the website's current state." },
      { q: "Do you build websites too?", a: "I optimise and improve existing sites and landing pages. For a full build I work with a trusted developer partner." },
      { q: "Which email platform do you use?", a: "Mailchimp, Brevo or Klaviyo — whichever suits your business and budget." },
    ],
  },
  {
    slug: "graphic-design",
    short: "Brand, social & print",
    heroImage: img.serumBlank,
    heroAlt: "Serum bottle with a blank label",
    teaser: "Logos, brand kits, packaging and the everyday social creatives that make a brand look premium everywhere.",
    label: "Graphic Design",
    showcase: "design",
    eyebrow: "Brand · Social · Print",
    title: "Design that makes a brand impossible to ignore.",
    highlight: "impossible to ignore.",
    intro:
      "From a first logo to a complete brand kit and the daily social creatives that carry it — consistent, considered design that looks premium everywhere it appears.",
    stats: [
      { value: "[XXX]+", label: "designs delivered" },
      { value: "[XX]+", label: "brand identities" },
      { value: "48h", label: "typical turnaround" },
      { value: "Unlimited", label: "revisions on packages" },
    ],
    included: [
      { title: "Logo & identity", body: "Logo, colour palette, typography and brand guidelines." },
      { title: "Social media kit", body: "Post, story and carousel templates matched to your brand." },
      { title: "Ad creatives", body: "Static and carousel ads designed for clicks and conversions." },
      { title: "Print", body: "Business cards, flyers, menus, banners and brochures." },
      { title: "Packaging", body: "Labels, boxes and product packaging that sells on the shelf." },
      { title: "Presentations", body: "Pitch decks and company profiles that look the part." },
    ],
    showcaseTitle: "Selected design work",
    showcaseIntro: "Identity, social and print pieces. Concept work — replace with real projects.",
    process: [
      { title: "Brief", body: "Your brand, audience, competitors and taste." },
      { title: "Moodboard", body: "Visual direction agreed before design starts." },
      { title: "Concepts", body: "2–3 design routes presented." },
      { title: "Refine", body: "Revisions until it feels right." },
      { title: "Deliver", body: "All files and formats, ready to use." },
    ],
    packages: [
      { name: "Logo", price: "Rs [XX,XXX]", note: "one-time", features: ["2 logo concepts", "Colour palette", "All file formats", "3 revisions"] },
      { name: "Brand Kit", price: "Rs [XX,XXX]", note: "one-time", featured: true, features: ["Logo + identity", "Brand guidelines", "Social media kit", "Business card"] },
      { name: "Monthly Design", price: "Rs [XX,XXX]", note: "per month", features: ["[XX] designs a month", "Social + ads + print", "48h turnaround", "Unlimited revisions"] },
    ],
    faqs: [
      { q: "What files will I receive?", a: "AI, EPS, SVG, PDF, PNG and JPG — everything needed for web and print." },
      { q: "Can you work with my existing brand?", a: "Yes. I can follow your current guidelines or refresh them carefully." },
      { q: "Which tools do you use?", a: "Adobe Photoshop, Illustrator and InDesign, plus Canva templates your team can edit." },
    ],
  },
  {
    slug: "video-editing",
    short: "Reels, YouTube & ads",
    heroImage: img.editPremiere,
    heroAlt: "Video editing timeline in Premiere Pro",
    teaser: "Reels, YouTube and ad edits with strong hooks, clean captions, sound design and colour that hold attention.",
    label: "Video Editing",
    showcase: "video",
    eyebrow: "Reels · Shorts · YouTube · Ads",
    title: "Edits that hold attention to the last second.",
    highlight: "last second.",
    intro:
      "Strong hooks, tight pacing, captions, sound design and colour — short-form and long-form edits built to keep people watching and get them to act.",
    stats: [
      { value: "[XXX]+", label: "videos edited" },
      { value: "[XX]M+", label: "total views" },
      { value: "+[XX]%", label: "average watch-time lift" },
      { value: "24–72h", label: "turnaround" },
    ],
    included: [
      { title: "Reels & Shorts", body: "Vertical edits with hooks in the first second, captions and trending audio." },
      { title: "YouTube videos", body: "Long-form edits, B-roll, zooms, chapters and thumbnails." },
      { title: "Video ads", body: "UGC-style and product ads cut into 6s, 15s and 30s versions." },
      { title: "Motion graphics", body: "Animated text, lower thirds, logo reveals and transitions." },
      { title: "Colour & sound", body: "Colour grading, noise clean-up, music and sound effects." },
      { title: "Podcast clips", body: "Long recordings turned into a month of short clips." },
    ],
    showcaseTitle: "The tools — and the edits they make",
    showcaseIntro: "Premiere Pro for long-form and ads, Canva for quick branded reels, CapCut for fast social edits — here is each one in action.",
    process: [
      { title: "Footage", body: "Raw files shared via Drive or WeTransfer." },
      { title: "Brief", body: "Style references, length and platform." },
      { title: "First cut", body: "Story, pacing and hook locked." },
      { title: "Polish", body: "Captions, motion, colour and sound." },
      { title: "Export", body: "Every format and size you need." },
    ],
    packages: [
      { name: "Reels Pack", price: "Rs [XX,XXX]", note: "8 reels", features: ["Up to 60s each", "Captions + music", "2 revisions", "72h delivery"] },
      { name: "Creator", price: "Rs [XX,XXX]", note: "per month", featured: true, features: ["4 YouTube videos", "12 shorts", "Thumbnails", "Priority delivery"] },
      { name: "Ad Creative", price: "Rs [XX,XXX]", note: "per project", features: ["3 ad concepts", "6s / 15s / 30s cuts", "All aspect ratios", "Hook variations"] },
    ],
    faqs: [
      { q: "Which software do you use?", a: "Adobe Premiere Pro and After Effects for most work, CapCut for fast social edits." },
      { q: "Can you shoot the video too?", a: "I focus on editing. I can guide you on shooting with a phone so footage is easy to edit." },
      { q: "How do I send footage?", a: "Google Drive, Dropbox or WeTransfer — whichever is easiest for you." },
    ],
  },
  {
    slug: "it-management",
    short: "Networks, cloud & support",
    heroImage: img.nightLaptop,
    heroAlt: "Woman in a hijab working late on a laptop",
    teaser: "Currently IT Manager at DEPLLC. Six years of networks, cloud workspaces, backups and security — managed so the office simply stays online.",
    label: "IT Management",
    showcase: "it",
    eyebrow: "IT Manager @ DEPLLC · 6 years",
    title: "Technology that just works — so the team can too.",
    highlight: "just works",
    intro:
      "I'm currently the IT Manager at DEPLLC, with six years of hands-on experience behind me. Networks, devices, cloud workspaces, backups and security, managed end to end — fewer outages, faster fixes and a clear view of every system in the business.",
    stats: [
      { value: "6+", label: "years managing IT" },
      { value: "[XXX]+", label: "users supported" },
      { value: "[XX.X]%", label: "network uptime" },
      { value: "<[X]h", label: "average ticket resolution" },
    ],
    included: [
      { title: "Network & Wi-Fi", body: "Design, setup and monitoring of routers, firewalls, switches and access points." },
      { title: "Cloud workspace", body: "Microsoft 365 / Google Workspace setup, migration and administration." },
      { title: "Backup & recovery", body: "Automated, tested backups and a plan for when things go wrong." },
      { title: "Cyber security", body: "Antivirus, MFA, access control, policies and staff awareness training." },
      { title: "Helpdesk", body: "User support, ticketing and on-site or remote troubleshooting." },
      { title: "Assets & vendors", body: "Device inventory, licences, CCTV, printers and vendor contracts." },
    ],
    showcaseTitle: "How an office is kept online",
    showcaseIntro: "IT work rarely has screenshots — so here it is as a network map, project case studies and live-status style monitoring.",
    process: [
      { title: "Assess", body: "Inventory of devices, network, accounts and risks." },
      { title: "Plan", body: "Priorities, budget and an upgrade roadmap." },
      { title: "Implement", body: "Setup, migration and hardening with minimal downtime." },
      { title: "Document", body: "Network maps, passwords vault and procedures." },
      { title: "Support", body: "Monitoring, maintenance and helpdesk." },
    ],
    packages: [
      { name: "Setup", price: "Rs [XX,XXX]", note: "one-time", features: ["Network & Wi-Fi setup", "Workspace setup", "Security basics", "Documentation"] },
      { name: "Managed IT", price: "Rs [XX,XXX]", note: "per month", featured: true, features: ["Up to [XX] users", "Helpdesk support", "Backups & monitoring", "Monthly health report"] },
      { name: "Consulting", price: "Rs [X,XXX]", note: "per hour", features: ["IT audit", "Upgrade roadmap", "Vendor selection", "Migration planning"] },
    ],
    faqs: [
      { q: "Do you provide on-site support?", a: "Yes — on-site in my city, and remote support anywhere in Pakistan." },
      { q: "Can you migrate our email without downtime?", a: "Yes. Migrations are planned and run after hours so email keeps working throughout." },
      { q: "What certifications do you hold?", a: "[List your certifications, e.g. CCNA, Microsoft 365 Administrator, CompTIA]." },
    ],
  },
];

export function getServicePage(slug: string) {
  return servicePages.find((s) => s.slug === slug);
}
