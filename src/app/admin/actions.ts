"use server";

import { updateTag } from "next/cache";
import { checkPassword, endSession, isAdmin, startSession } from "@/lib/admin-auth";
import { cloudinaryConfig, destroy, encodeContext, updateContext, sign, UPLOAD_FOLDER, UPLOAD_TAG, type ResourceType } from "@/lib/cloudinary";
import { fetchUploads, UPLOADS_CACHE_TAG } from "@/lib/uploads";
import { servicePages } from "@/content/services";
import { isRatio } from "@/content/gallery";
import { builtInEntries, readOverrides, saveOverrides } from "@/lib/builtins";
import { CHAPTER_MAX } from "@/lib/chapters";
import { DECK_SIZE, pieceIndex } from "@/lib/deck";

export async function login(_prev: string | null, formData: FormData): Promise<string | null> {
  const password = String(formData.get("password") ?? "");
  if (!checkPassword(password)) {
    await new Promise((r) => setTimeout(r, 800)); // slow down guessing
    return "Wrong password.";
  }
  await startSession();
  return null;
}

export async function logout() {
  await endSession();
}

async function requireAdmin() {
  if (!(await isAdmin())) throw new Error("Please log in again.");
}

const clean = (v: unknown, max: number) => String(v ?? "").replace(/\s+/g, " ").trim().slice(0, max);

export type UploadSignature = {
  cloudName: string;
  apiKey: string;
  params: Record<string, string>;
  signature: string;
};

/**
 * Signs one upload so the browser can send the file straight to Cloudinary
 * (large videos never pass through this server). The service, category, title and brand
 * are locked into the signature, so they can't be changed on the way.
 */
export type UploadDetails = { service: string; category: string; title: string; brand: string; frame: string };

/** Checks and tidies the details typed in the admin, and turns them into Cloudinary's context string. */
function detailsContext(input: UploadDetails) {
  const service = servicePages.find((s) => s.slug === input.service)?.slug;
  if (!service) throw new Error("Choose a service.");
  const category = clean(input.category, 40);
  if (!category) throw new Error("Choose or type a category.");
  const title = clean(input.title, 80) || "Untitled";
  const brand = clean(input.brand, 40);
  const frame = isRatio(input.frame) ? input.frame : "";
  return { service, context: encodeContext({ service, category, title, brand, frame, alt: title }) };
}

export async function signUpload(input: UploadDetails, saveAs?: "jpg" | "png"): Promise<UploadSignature> {
  await requireAdmin();
  const cfg = cloudinaryConfig();
  if (!cfg) throw new Error("Cloudinary keys are missing on the server.");
  const { service, context } = detailsContext(input);

  const params: Record<string, string> = {
    timestamp: String(Math.floor(Date.now() / 1000)),
    folder: `${UPLOAD_FOLDER}/${service}`,
    tags: `${UPLOAD_TAG},${service}`,
    context,
  };
  // Files browsers can't show (HEIC, PSD, PDF…) are converted to a normal picture as they are saved.
  if (saveAs === "jpg" || saveAs === "png") params.format = saveAs;
  return { cloudName: cfg.cloudName, apiKey: cfg.apiKey, params, signature: sign(params, cfg.apiSecret) };
}

/** Called after uploads finish, so the new pieces show on the site straight away. */
export async function refreshUploads() {
  await requireAdmin();
  updateTag(UPLOADS_CACHE_TAG);
}

/** Saves edited details (title, category, brand, frame size, service) of an upload. */
export async function updateUpload(id: string, type: ResourceType, input: UploadDetails) {
  await requireAdmin();
  const known = (await fetchUploads()).some((u) => u.id === id && u.type === type);
  if (!known) throw new Error("That file isn't a portfolio upload.");
  await updateContext(id, type, detailsContext(input).context);
  updateTag(UPLOADS_CACHE_TAG);
}

export async function deleteUpload(id: string, type: ResourceType) {
  await requireAdmin();
  // Only delete things that really are portfolio uploads.
  const known = (await fetchUploads().catch(() => [])).some((u) => u.id === id && u.type === type);
  if (!known && !id.startsWith(`${UPLOAD_FOLDER}/`)) throw new Error("That file isn't a portfolio upload.");
  await destroy(id, type);
  updateTag(UPLOADS_CACHE_TAG);
}

/* ---------- Built-in pieces (from content/gallery.ts) ---------- */

function requireBuiltIn(id: string) {
  const slug = id.split("/")[0];
  if (!builtInEntries(slug).some((e) => e.id === id)) throw new Error("That piece no longer exists in the code.");
}

/** Edits a built-in piece's title, category, brand or frame size. */
export async function updateBuiltIn(id: string, input: { title: string; category: string; brand: string; frame: string }) {
  await requireAdmin();
  requireBuiltIn(id);
  const category = clean(input.category, 40);
  if (!category) throw new Error("Choose or type a category.");
  const o = await readOverrides();
  o.edits[id] = {
    title: clean(input.title, 80) || undefined,
    category,
    brand: clean(input.brand, 40),
    frame: isRatio(input.frame) ? input.frame : "auto",
  };
  await saveOverrides(o);
  updateTag(UPLOADS_CACHE_TAG);
}

/** Shows a built-in piece again that was hidden earlier. */
export async function restoreBuiltIn(id: string) {
  await requireAdmin();
  requireBuiltIn(id);
  const o = await readOverrides();
  o.hidden = o.hidden.filter((h) => h !== id);
  await saveOverrides(o);
  updateTag(UPLOADS_CACHE_TAG);
}

/** Deletes a built-in piece for good: it leaves the website and the admin, and can't be restored there. */
export async function deleteBuiltIn(id: string) {
  await requireAdmin();
  requireBuiltIn(id);
  const o = await readOverrides();
  if (!o.deleted.includes(id)) o.deleted.push(id);
  o.hidden = o.hidden.filter((h) => h !== id);
  delete o.edits[id];
  await saveOverrides(o);
  updateTag(UPLOADS_CACHE_TAG);
}

/* ---------- Home page pictures beside each service ---------- */

/** Saves which pieces show beside a service under "What I can do for you."; null goes back to the originals. */
export async function saveChapter(slug: string, refs: string[] | null) {
  await requireAdmin();
  if (!servicePages.some((s) => s.slug === slug)) throw new Error("That service doesn't exist.");
  const [uploads, o] = await Promise.all([fetchUploads(), readOverrides()]);
  const chapters = { ...o.chapters };
  if (refs === null) {
    delete chapters[slug];
  } else {
    const unique = [...new Set(refs)];
    if (!unique.length || unique.length > CHAPTER_MAX) throw new Error(`Choose 1 to ${CHAPTER_MAX} pictures.`);
    const index = pieceIndex(uploads, o);
    if (unique.some((ref) => !index.has(ref))) throw new Error("One of the pictures no longer exists. Reload the page and choose again.");
    chapters[slug] = unique;
  }
  o.chapters = chapters;
  await saveOverrides(o);
  updateTag(UPLOADS_CACHE_TAG);
}

/* ---------- Home page card deck ---------- */

/** Saves which piece and label each card of the home page deck shows; null resets to the defaults. */
export async function saveDeck(slots: { ref: string; kind: string; title: string }[] | null) {
  await requireAdmin();
  const [uploads, o] = await Promise.all([fetchUploads(), readOverrides()]);
  if (slots === null) {
    delete o.deck;
  } else {
    if (slots.length !== DECK_SIZE) throw new Error(`The deck needs exactly ${DECK_SIZE} cards.`);
    const index = pieceIndex(uploads, o);
    o.deck = slots.map((s, i) => {
      if (!index.has(s.ref)) throw new Error(`Card ${i + 1}: that piece no longer exists.`);
      const kind = clean(s.kind, 16);
      if (!kind) throw new Error(`Card ${i + 1}: add a short label, e.g. Logo.`);
      return { ref: s.ref, kind, title: clean(s.title, 60) || undefined };
    });
  }
  await saveOverrides(o);
  updateTag(UPLOADS_CACHE_TAG);
}
