// Content for each dedicated service page (/services/<slug>).
// Prices are "On request" until real rates are set; every number shown here is one Amna can stand behind.

import type { StaticImageData } from "next/image";
import { img } from "./images";

export type ShowcaseKind = "social" | "digital" | "design" | "video";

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
    teaser: "Reels, carousels and a real community, backed by Meta and TikTok ads that turn followers into customers.",
    label: "Social Media Marketing",
    showcase: "social",
    eyebrow: "Organic + Paid Social",
    title: "Grow the audience. Then turn it into customers.",
    highlight: "customers.",
    intro:
      "Organic content builds trust. Paid ads put that content in front of the right people. I plan and run both together, so every post and every rupee of ad spend is working toward the same goal.",
    stats: [
      { value: "6+", label: "years of experience" },
      { value: "2-in-1", label: "organic and paid, planned together" },
      { value: "Weekly", label: "reports in plain language" },
      { value: "1", label: "person looking after it all" },
    ],
    included: [
      { title: "Content strategy", body: "Audience research, content pillars, tone of voice and a monthly calendar." },
      { title: "Reels & posts", body: "Reels, carousels and stories, written and designed to stop the scroll." },
      { title: "Community management", body: "Comments and DMs answered every day, so no enquiry goes cold." },
      { title: "Meta & TikTok Ads", body: "Campaign setup, audiences, lookalikes and retargeting." },
      { title: "Creative testing", body: "Hooks, visuals and copy tested against each other. The budget follows what works." },
      { title: "Tracking & reports", body: "Pixel and Conversions API set up properly, plus a short weekly report." },
    ],
    showcaseTitle: "Feed, calendar and campaigns, side by side",
    showcaseIntro: "How organic content and paid campaigns are planned and measured together.",
    process: [
      { title: "Audit", body: "Your profiles, past content, competitors and ad account." },
      { title: "Plan", body: "A content calendar, campaign structure and monthly budget split." },
      { title: "Create", body: "Posts, reels and ad creatives, made in weekly batches." },
      { title: "Launch", body: "Posts scheduled, campaigns live and tracking checked." },
      { title: "Improve", body: "Weekly tweaks, with more budget for what performs." },
    ],
    packages: [
      { name: "Starter", price: "On request", note: "per month", features: ["2 platforms", "12 posts + 4 reels", "Community management", "Monthly report"] },
      {
        name: "Growth",
        price: "On request",
        note: "per month + ad spend",
        featured: true,
        features: ["3 platforms", "20 posts + 8 reels", "Meta Ads management", "Creative testing", "Weekly report"],
      },
      { name: "Scale", price: "On request", note: "per month + ad spend", features: ["All platforms", "Daily content", "Meta, TikTok and Google Ads", "Regular strategy calls"] },
    ],
    faqs: [
      { q: "Do I need both organic and paid?", a: "Not always. Organic builds trust over time, while paid brings quicker, measurable results. Most brands do best with a mix, and I'll suggest the right balance after the audit." },
      { q: "How much ad budget do I need?", a: "It depends on your goals and your market. We start with a small test budget, and spend only goes up once the campaigns are bringing in more than they cost." },
      { q: "When will I see results?", a: "Paid campaigns start giving useful data within a week or two. Organic growth usually becomes clear after two to three months of steady posting." },
    ],
  },
  {
    slug: "digital-marketing",
    short: "SEO, content & email",
    heroImage: img.croissants,
    heroAlt: "Fresh croissants in a bakery display",
    teaser: "Google rankings, local listings, email and analytics: the steady engine that keeps customers finding you.",
    label: "Digital Marketing",
    showcase: "digital",
    eyebrow: "SEO · Content · Email · Analytics",
    title: "Get found on Google. Stay in the inbox.",
    highlight: "Google.",
    intro:
      "Social posts fade in a day or two. Search rankings, local listings and an email list keep bringing customers for months. I set these up, keep them growing and track where every lead comes from.",
    stats: [
      { value: "6+", label: "years of experience" },
      { value: "On + off", label: "page SEO, both covered" },
      { value: "Monthly", label: "rankings and traffic reports" },
      { value: "GA4", label: "tracking set up properly" },
    ],
    included: [
      { title: "SEO", body: "Keyword research, on-page fixes, technical SEO and content that ranks." },
      { title: "Local SEO", body: "Google Business Profile setup, a plan for reviews and better map visibility." },
      { title: "Content marketing", body: "Blogs, landing pages and lead magnets written for people first, search engines second." },
      { title: "Email marketing", body: "Newsletters, welcome emails and campaigns that bring customers back." },
      { title: "Google Ads (Search)", body: "Search campaigns aimed at people who are already looking for what you sell." },
      { title: "Analytics", body: "GA4, Search Console and simple dashboards that show where leads come from." },
    ],
    showcaseTitle: "Rankings, traffic and email, measured",
    showcaseIntro: "Sample dashboards showing how search, traffic and email results are tracked.",
    process: [
      { title: "Audit", body: "Your website, rankings, competitors and analytics." },
      { title: "Research", body: "Keywords, search intent and gaps in your content." },
      { title: "Fix", body: "Technical and on-page problems come first." },
      { title: "Publish", body: "Content, listings and email campaigns go live." },
      { title: "Report", body: "A monthly report on rankings, traffic and leads." },
    ],
    packages: [
      { name: "Local", price: "On request", note: "per month", features: ["Google Business Profile", "Local SEO", "Reviews plan", "Monthly report"] },
      { name: "Growth", price: "On request", note: "per month", featured: true, features: ["Full SEO", "4 blog posts", "Email newsletter", "GA4 dashboard"] },
      { name: "Performance", price: "On request", note: "per month + ad spend", features: ["SEO + content", "Google Search Ads", "Email automation", "Calls every two weeks"] },
    ],
    faqs: [
      { q: "How long does SEO take?", a: "Usually three to six months before rankings move in a meaningful way. It depends on your competition and the current state of your website." },
      { q: "Do you build websites too?", a: "My focus is improving existing websites and landing pages. If you need a new site, I can plan it with you and guide the build so it is ready for SEO from day one." },
      { q: "Which email platform do you use?", a: "Mailchimp, Brevo or Klaviyo, whichever suits your business and budget." },
    ],
  },
  {
    slug: "graphic-design",
    short: "Brand, social & print",
    heroImage: img.serumBlank,
    heroAlt: "Serum bottle with a blank label",
    teaser: "Logos, brand kits, packaging and everyday social posts that make a brand look polished everywhere.",
    label: "Graphic Design",
    showcase: "design",
    eyebrow: "Brand · Social · Print",
    title: "Design that makes a brand impossible to ignore.",
    highlight: "impossible to ignore.",
    intro:
      "From a first logo to a full brand kit, and the daily social posts that carry it. Consistent, thoughtful design that looks right wherever your brand shows up.",
    stats: [
      { value: "6+", label: "years of experience" },
      { value: "2–3", label: "concepts to choose from" },
      { value: "48h", label: "usual turnaround" },
      { value: "All", label: "file formats included" },
    ],
    included: [
      { title: "Logo & identity", body: "Logo, colour palette, typography and brand guidelines." },
      { title: "Social media kit", body: "Post, story and carousel templates that match your brand." },
      { title: "Ad creatives", body: "Static and carousel ads designed to get clicks." },
      { title: "Print", body: "Business cards, flyers, menus, banners and brochures." },
      { title: "Packaging", body: "Labels, boxes and product packaging that stand out on the shelf." },
      { title: "Presentations", body: "Pitch decks and company profiles that look professional." },
    ],
    showcaseTitle: "Selected design work",
    showcaseIntro: "Identity, social and print pieces, shown on sample brands.",
    process: [
      { title: "Brief", body: "Your brand, audience, competitors and taste." },
      { title: "Moodboard", body: "We agree on a visual direction before design starts." },
      { title: "Concepts", body: "Two or three design routes to choose from." },
      { title: "Refine", body: "Revisions until it feels right." },
      { title: "Deliver", body: "Every file and format, ready to use." },
    ],
    packages: [
      { name: "Logo", price: "On request", note: "one-time", features: ["2 logo concepts", "Colour palette", "All file formats", "3 revisions"] },
      { name: "Brand Kit", price: "On request", note: "one-time", featured: true, features: ["Logo + identity", "Brand guidelines", "Social media kit", "Business card"] },
      { name: "Monthly Design", price: "On request", note: "per month", features: ["A set number of designs each month", "Social, ads and print", "48h turnaround", "Revisions included"] },
    ],
    faqs: [
      { q: "What files will I receive?", a: "AI, EPS, SVG, PDF, PNG and JPG, so you have everything for web and print." },
      { q: "Can you work with my existing brand?", a: "Yes. I can follow your current guidelines, or refresh them carefully without losing what people already recognise." },
      { q: "Which tools do you use?", a: "Adobe Photoshop, Illustrator and InDesign, plus Canva templates your team can edit." },
    ],
  },
  {
    slug: "video-editing",
    short: "Reels, YouTube & ads",
    heroImage: img.editPremiere,
    heroAlt: "Video editing timeline in Premiere Pro",
    teaser: "Reels, YouTube videos and ads with strong hooks, clean captions, good sound and colour that keeps people watching.",
    label: "Video Editing",
    showcase: "video",
    eyebrow: "Reels · Shorts · YouTube · Ads",
    title: "Edits that hold attention to the last second.",
    highlight: "last second.",
    intro:
      "A strong hook, tight pacing, clear captions, clean sound and good colour. Short and long videos edited to keep people watching, and to get them to act at the end.",
    stats: [
      { value: "6+", label: "years of experience" },
      { value: "24–72h", label: "usual turnaround" },
      { value: "3", label: "ad lengths: 6s, 15s and 30s" },
      { value: "9:16", label: "to 16:9, every format" },
    ],
    included: [
      { title: "Reels & Shorts", body: "Vertical edits with a hook in the first second, captions and trending audio." },
      { title: "YouTube videos", body: "Long-form edits with B-roll, zooms, chapters and thumbnails." },
      { title: "Video ads", body: "UGC-style and product ads, cut into 6, 15 and 30-second versions." },
      { title: "Motion graphics", body: "Animated text, lower thirds, logo reveals and transitions." },
      { title: "Colour & sound", body: "Colour grading, noise clean-up, music and sound effects." },
      { title: "Podcast clips", body: "One long recording turned into a month of short clips." },
    ],
    showcaseTitle: "The tools, and the edits they make",
    showcaseIntro: "Premiere Pro for long videos and ads, Canva for quick branded reels and CapCut for fast social edits. Here is each one at work.",
    process: [
      { title: "Footage", body: "You share the raw files through Drive or WeTransfer." },
      { title: "Brief", body: "Style references, length and platform." },
      { title: "First cut", body: "The story, pacing and hook are set." },
      { title: "Polish", body: "Captions, motion graphics, colour and sound." },
      { title: "Export", body: "Every format and size you need." },
    ],
    packages: [
      { name: "Reels Pack", price: "On request", note: "8 reels", features: ["Up to 60 seconds each", "Captions + music", "2 revisions", "Delivered in 72h"] },
      { name: "Creator", price: "On request", note: "per month", featured: true, features: ["4 YouTube videos", "12 shorts", "Thumbnails", "Priority delivery"] },
      { name: "Ad Creative", price: "On request", note: "per project", features: ["3 ad concepts", "6s, 15s and 30s cuts", "All aspect ratios", "Different hooks to test"] },
    ],
    faqs: [
      { q: "Which software do you use?", a: "Adobe Premiere Pro and After Effects for most projects, and CapCut for quick social edits." },
      { q: "Can you shoot the video too?", a: "I focus on editing, but I can show you how to film on your phone so the footage is easy to work with." },
      { q: "How do I send footage?", a: "Google Drive, Dropbox or WeTransfer, whichever is easiest for you." },
    ],
  },
];

export function getServicePage(slug: string) {
  return servicePages.find((s) => s.slug === slug);
}
