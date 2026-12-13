import Image from "next/image";
import { Reel } from "@/components/Reel";
import { designs } from "@/components/designs/Designs";
import { ratioValue, type GalleryItem } from "@/content/gallery";

/** Renders one gallery piece (design, photo or video) at its own aspect ratio. */
export function GalleryMedia({ item, large = false, sizes }: { item: GalleryItem; large?: boolean; sizes?: string }) {
  const m = item.media;
  const Design = m.type === "design" ? designs[m.key] : null;
  return (
    <div className="relative w-full overflow-hidden rounded-[3px] bg-fg/[0.03]" style={{ aspectRatio: ratioValue[item.ratio] }}>
      {Design && (
        <div role="img" aria-label={`${item.title}${item.brand ? ` — ${item.brand}` : ""}`} className="absolute inset-0">
          <Design />
        </div>
      )}
      {m.type === "image" && (
        <Image
          src={m.src}
          alt={m.alt}
          fill
          sizes={sizes ?? (large ? "90vw" : "(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw")}
          placeholder="blur"
          className="object-cover"
        />
      )}
      {m.type === "photo" && (
        // eslint-disable-next-line @next/next/no-img-element -- Cloudinary already resizes and compresses uploads
        <img
          src={m.src}
          srcSet={m.srcSet}
          alt={m.alt}
          sizes={sizes ?? (large ? "90vw" : "(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw")}
          loading={large ? "eager" : "lazy"}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      {m.type === "video" && (
        <Reel src={m.src} poster={m.poster} label={item.title} controls={large} className="absolute inset-0" />
      )}
    </div>
  );
}
