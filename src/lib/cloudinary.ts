// Server-only helpers for Cloudinary, where photos and videos uploaded from /admin are stored.
// Needs CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET (see .env.example).
// Uses Cloudinary's REST API directly, so no extra package is needed.

import { createHash } from "node:crypto";

/** Every upload carries this tag; the site lists uploads by it. */
export const UPLOAD_TAG = "portfolio";
export const UPLOAD_FOLDER = "portfolio";

export type ResourceType = "image" | "video";

export function cloudinaryConfig() {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  if (!cloudName || !apiKey || !apiSecret) return null;
  return { cloudName, apiKey, apiSecret };
}

/** Cloudinary's request signature: sorted "key=value" pairs joined by "&", plus the secret, hashed with SHA-1. */
export function sign(params: Record<string, string | number>, apiSecret: string) {
  const toSign = Object.keys(params)
    .filter((k) => params[k] !== "" && params[k] !== undefined)
    .sort()
    .map((k) => `${k}=${params[k]}`)
    .join("&");
  return createHash("sha1").update(toSign + apiSecret).digest("hex");
}

/** Context values are stored as "key=value|key=value", so "=" and "|" inside a value must be escaped. */
export function encodeContext(values: Record<string, string>) {
  return Object.entries(values)
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}=${v.replace(/([=|\\])/g, "\\$1")}`)
    .join("|");
}

export type CloudinaryResource = {
  public_id: string;
  resource_type: ResourceType;
  format: string;
  width: number;
  height: number;
  bytes: number;
  created_at: string;
  tags?: string[];
  context?: { custom?: Record<string, string> } & Record<string, unknown>;
};

/** Slow or patchy connections sometimes time out once; try up to 3 times before giving up. */
async function fetchWithRetry(url: URL, init: RequestInit, tries = 3): Promise<Response> {
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(url, init);
      if (res.status < 500 || attempt >= tries) return res;
    } catch (err) {
      if (attempt >= tries) throw err;
    }
    await new Promise((r) => setTimeout(r, 500 * attempt));
  }
}

/** All uploads with the portfolio tag, newest first. Uses the Admin API, which sees new uploads straight away. */
export async function listTagged(): Promise<CloudinaryResource[]> {
  const cfg = cloudinaryConfig();
  if (!cfg) return [];
  const auth = "Basic " + Buffer.from(`${cfg.apiKey}:${cfg.apiSecret}`).toString("base64");
  const all: CloudinaryResource[] = [];
  for (const type of ["image", "video"] as const) {
    let cursor: string | undefined;
    do {
      const url = new URL(`https://api.cloudinary.com/v1_1/${cfg.cloudName}/resources/${type}/tags/${UPLOAD_TAG}`);
      url.searchParams.set("context", "true");
      url.searchParams.set("tags", "true");
      url.searchParams.set("max_results", "500");
      if (cursor) url.searchParams.set("next_cursor", cursor);
      const res = await fetchWithRetry(url, { headers: { Authorization: auth }, cache: "no-store" });
      if (!res.ok) throw new Error(`Cloudinary list failed (${res.status}): ${await res.text()}`);
      const data = (await res.json()) as { resources: CloudinaryResource[]; next_cursor?: string };
      all.push(...data.resources.map((r) => ({ ...r, resource_type: type })));
      cursor = data.next_cursor;
    } while (cursor);
  }
  return all.sort((a, b) => b.created_at.localeCompare(a.created_at));
}

/** Reads a small JSON file stored as a Cloudinary "raw" asset; null if it doesn't exist yet. */
export async function readRawJson<T>(publicId: string): Promise<T | null> {
  const cfg = cloudinaryConfig();
  if (!cfg) return null;
  const auth = "Basic " + Buffer.from(`${cfg.apiKey}:${cfg.apiSecret}`).toString("base64");
  // Ask for the current version first, then fetch exactly that version, so a just-saved file is never served stale.
  const meta = await fetchWithRetry(new URL(`https://api.cloudinary.com/v1_1/${cfg.cloudName}/resources/raw/upload/${publicId}`), { headers: { Authorization: auth }, cache: "no-store" });
  if (meta.status === 404) return null;
  if (!meta.ok) throw new Error(`Cloudinary settings read failed (${meta.status})`);
  const { version } = (await meta.json()) as { version: number };
  const res = await fetchWithRetry(new URL(`https://res.cloudinary.com/${cfg.cloudName}/raw/upload/v${version}/${publicId}`), { cache: "no-store" });
  if (!res.ok) throw new Error(`Cloudinary settings download failed (${res.status})`);
  return (await res.json()) as T;
}

/** Saves (overwrites) a small JSON file as a Cloudinary "raw" asset. */
export async function writeRawJson(publicId: string, data: unknown) {
  const cfg = cloudinaryConfig();
  if (!cfg) throw new Error("Cloudinary is not set up.");
  const params = { public_id: publicId, overwrite: "true", invalidate: "true", timestamp: String(Math.floor(Date.now() / 1000)) };
  const body = new FormData();
  body.append("file", new Blob([JSON.stringify(data)], { type: "application/json" }), publicId.split("/").pop() ?? "data.json");
  for (const [k, v] of Object.entries(params)) body.append(k, v);
  body.append("api_key", cfg.apiKey);
  body.append("signature", sign(params, cfg.apiSecret));
  const res = await fetch(`https://api.cloudinary.com/v1_1/${cfg.cloudName}/raw/upload`, { method: "POST", body });
  if (!res.ok) {
    const d = (await res.json().catch(() => ({}))) as { error?: { message: string } };
    throw new Error(d.error?.message ?? `Save failed (${res.status})`);
  }
}

/** Replaces an upload's details (title, category, frame size…). Uses the Admin API, which swaps the whole set at once. */
export async function updateContext(publicId: string, type: ResourceType, context: string) {
  const cfg = cloudinaryConfig();
  if (!cfg) throw new Error("Cloudinary is not set up.");
  const auth = "Basic " + Buffer.from(`${cfg.apiKey}:${cfg.apiSecret}`).toString("base64");
  const url = `https://api.cloudinary.com/v1_1/${cfg.cloudName}/resources/${type}/upload/${publicId.split("/").map(encodeURIComponent).join("/")}`;
  const res = await fetch(url, { method: "POST", headers: { Authorization: auth }, body: new URLSearchParams({ context }) });
  if (!res.ok) {
    const data = (await res.json().catch(() => ({}))) as { error?: { message: string } };
    throw new Error(data.error?.message ?? `Save failed (${res.status})`);
  }
}

export async function destroy(publicId: string, type: ResourceType) {
  const cfg = cloudinaryConfig();
  if (!cfg) throw new Error("Cloudinary is not set up.");
  const params = { public_id: publicId, timestamp: Math.floor(Date.now() / 1000), invalidate: "true" };
  const body = new URLSearchParams({ ...params, timestamp: String(params.timestamp), api_key: cfg.apiKey, signature: sign(params, cfg.apiSecret) });
  const res = await fetch(`https://api.cloudinary.com/v1_1/${cfg.cloudName}/${type}/destroy`, { method: "POST", body });
  const data = (await res.json()) as { result?: string; error?: { message: string } };
  if (!res.ok || (data.result !== "ok" && data.result !== "not found")) {
    throw new Error(data.error?.message ?? `Delete failed (${data.result ?? res.status})`);
  }
}

// Delivery URLs. f_auto/q_auto let Cloudinary pick the lightest format and quality for each browser.
// Every URL is signed ("s--xxxxxxxx--"), so it works even with "Strict transformations" switched on
// in Cloudinary's security settings, and nobody can make the account generate other sizes.
type Cfg = { cloudName: string; apiSecret: string };

function deliveryUrl(cfg: Cfg, type: ResourceType, transformation: string, publicId: string, ext = "") {
  const source = publicId.split("/").map(encodeURIComponent).join("/") + ext;
  const sig = createHash("sha1").update(`${transformation}/${source}${cfg.apiSecret}`).digest("base64url").slice(0, 8);
  return `https://res.cloudinary.com/${cfg.cloudName}/${type}/upload/s--${sig}--/${transformation}/${source}`;
}

export function imageUrl(cfg: Cfg, publicId: string, width: number) {
  return deliveryUrl(cfg, "image", `f_auto,q_auto,c_limit,w_${width}`, publicId);
}

export function videoUrl(cfg: Cfg, publicId: string) {
  return deliveryUrl(cfg, "video", "q_auto,c_limit,w_1280", publicId, ".mp4");
}

export function videoPoster(cfg: Cfg, publicId: string) {
  return deliveryUrl(cfg, "video", "so_0,q_auto,c_limit,w_900", publicId, ".jpg");
}
