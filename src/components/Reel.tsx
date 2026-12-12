/** Silent looping video clip (autoplays muted, like a social reel). */
export function Reel({
  src,
  poster,
  label,
  className = "",
  controls = false,
}: {
  src: string;
  poster: string;
  label: string;
  className?: string;
  controls?: boolean;
}) {
  return (
    <video
      src={src}
      poster={poster}
      aria-label={label}
      autoPlay={!controls}
      muted
      loop
      playsInline
      controls={controls}
      preload="metadata"
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
