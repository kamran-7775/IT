import Image from "next/image";
import { designs } from "@/components/designs/Designs";
import { ratioValue, type GalleryItem } from "@/content/gallery";

/** Renders one gallery piece (design, photo or video) at its own aspect ratio. */
export function GalleryMedia({ item, large = false, sizes }: { item: GalleryItem; large?: boolean; sizes?: string }) {
  const m = item.media;
  const Design = m.type === "design" ? designs[m.key] : null;
  return (
    <div className="relative w-full overflow-hidden rounded-[18px] bg-white/[0.04]" style={{ aspectRatio: ratioValue[item.ratio] }}>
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
      {m.type === "video" && (
        <video
          src={m.src}
          poster={m.poster}
          aria-label={item.title}
          autoPlay={!large}
          muted={!large}
          controls={large}
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
    </div>
  );
}
