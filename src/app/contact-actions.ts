"use server";

import nodemailer from "nodemailer";
import { site } from "@/content/site";

export type Enquiry = {
  name: string;
  contact: string;
  brand: string;
  interests: string[];
  message: string;
  // Hidden field real visitors never fill in; bots usually do
  website: string;
};

export type EnquiryResult = { ok: true } | { ok: false; reason: "invalid" | "not-configured" | "failed" };

const clip = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const oneLine = (v: string) => v.replace(/[\r\n]+/g, " ");

/** Emails a contact-form enquiry to Amna's Gmail, sent through that same Gmail account. */
export async function sendEnquiry(input: Enquiry): Promise<EnquiryResult> {
  const name = oneLine(clip(input.name, 80));
  const contact = oneLine(clip(input.contact, 120));
  const brand = oneLine(clip(input.brand, 120));
  const message = clip(input.message, 4000);
  const interests = (Array.isArray(input.interests) ? input.interests : []).map((s) => oneLine(clip(s, 40))).filter(Boolean).slice(0, 10);

  if (clip(input.website, 200)) return { ok: true }; // a bot: pretend it worked, send nothing
  if (!name || !contact) return { ok: false, reason: "invalid" };

  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
  if (!user || !pass) {
    console.warn("Contact form email skipped — GMAIL_USER / GMAIL_APP_PASSWORD are not set.");
    return { ok: false, reason: "not-configured" };
  }

  const replyTo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact) ? contact : undefined;
  const text = [
    `New enquiry from the website`,
    ``,
    `Name: ${name}`,
    `Email / phone: ${contact}`,
    `Business / brand: ${brand || "-"}`,
    `Interested in: ${interests.join(", ") || "-"}`,
    ``,
    `Message:`,
    message || "-",
  ].join("\n");

  try {
    const transport = nodemailer.createTransport({ service: "gmail", auth: { user, pass } });
    await transport.sendMail({
      from: `"${site.name} website" <${user}>`,
      to: site.email,
      replyTo,
      subject: `New enquiry from ${name}${brand ? ` (${brand})` : ""}`,
      text,
    });
    return { ok: true };
  } catch (err) {
    console.error("Contact form email failed:", err instanceof Error ? err.message : err);
    return { ok: false, reason: "failed" };
  }
}
