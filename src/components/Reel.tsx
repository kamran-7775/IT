"use client";

import { useEffect, useRef } from "react";

/**
 * Silent looping video clip (like a social reel).
 * It only downloads and plays while it is on screen, and pauses when scrolled away,
 * so a page full of clips stays light. With "reduce motion" on it shows the poster.
 */
export function Reel({
  src,
  poster,
  label,
  className = "",
  controls = false,
}: {
  src: string;
  poster: string;
  label?: string;
  className?: string;
  controls?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v || controls) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { rootMargin: "150px" },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [controls]);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      muted={!controls}
      loop
      playsInline
      controls={controls}
      preload={controls ? "metadata" : "none"}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
