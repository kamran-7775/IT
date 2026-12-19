// Works out what an uploaded file is. Windows and some phones give no type for files like HEIC or PSD,
// so the file extension is checked too.

const ext = (name: string) => name.toLowerCase().match(/\.([a-z0-9]+)$/)?.[1] ?? "";

const VIDEO = ["mp4", "mov", "m4v", "webm", "mkv", "avi", "wmv", "flv", "mpg", "mpeg", "3gp", "ogv"];
/** Formats every browser can show: kept exactly as uploaded. */
const WEB = ["jpg", "jpeg", "png", "webp", "gif", "avif", "svg"];
/** Design files: saved as PNG, which keeps sharp edges and transparency. A PDF or AI file gives its first page. */
const DESIGN = ["psd", "ai", "eps", "pdf", "tif", "tiff", "bmp", "ico", "tga"];
/** Phone and camera photos: saved as JPG. */
const PHOTO = ["heic", "heif", "jfif", "jp2", "jxl", "jxr", "dng", "arw", "cr2", "cr3"];

export type SaveAs = "jpg" | "png";

export const ACCEPT = ["image/*", "video/*", ...[...VIDEO, ...WEB, ...DESIGN, ...PHOTO].map((e) => `.${e}`)].join(",");

export function fileKind(file: { name: string; type: string }): "image" | "video" | null {
  const e = ext(file.name);
  if (file.type.startsWith("video/") || VIDEO.includes(e)) return "video";
  if (file.type.startsWith("image/") || [...WEB, ...DESIGN, ...PHOTO].includes(e)) return "image";
  return null;
}

/** The picture format Cloudinary should convert the file to, or undefined to keep it as it is. */
export function saveAs(file: { name: string; type: string }): SaveAs | undefined {
  if (fileKind(file) !== "image") return undefined;
  const e = ext(file.name);
  if (WEB.includes(e)) return undefined;
  return DESIGN.includes(e) ? "png" : "jpg";
}
