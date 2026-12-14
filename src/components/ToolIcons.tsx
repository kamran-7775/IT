// Logos for the editing tools, drawn in each app's own colours.
// (Adobe, Canva and CapCut marks aren't in the icon libraries, so they're drawn here.)

type IconProps = { className?: string };

/** Adobe's app tiles: two letters on a rounded square, e.g. "Pr" for Premiere Pro. */
function AdobeTile({ letters, bg, fg, className = "size-5" }: IconProps & { letters: string; bg: string; fg: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect width="24" height="24" rx="5" fill={bg} />
      <text x="12" y="16.4" textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight="700" fontSize="11.5" fill={fg}>
        {letters}
      </text>
    </svg>
  );
}

export const PremiereIcon = (p: IconProps) => <AdobeTile letters="Pr" bg="#00005B" fg="#9999FF" {...p} />;
export const AfterEffectsIcon = (p: IconProps) => <AdobeTile letters="Ae" bg="#00005B" fg="#9999FF" {...p} />;
export const AuditionIcon = (p: IconProps) => <AdobeTile letters="Au" bg="#00005B" fg="#00E4BB" {...p} />;

export function CanvaIcon({ className = "size-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="canva-grad" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#00C4CC" />
          <stop offset="0.55" stopColor="#5A32FA" />
          <stop offset="1" stopColor="#7D2AE8" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="12" fill="url(#canva-grad)" />
      <text x="12" y="16.6" textAnchor="middle" fontFamily="'Brush Script MT', 'Segoe Script', cursive" fontStyle="italic" fontWeight="700" fontSize="14" fill="#fff">
        C
      </text>
    </svg>
  );
}

export function CapCutIcon({ className = "size-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect width="24" height="24" rx="5" fill="#000" />
      {/* The CapCut mark: a top and bottom bar joined by two crossing diagonals */}
      <path d="M6 7.5h12L6 16.5h12Z" fill="none" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

export function DaVinciIcon({ className = "size-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="12" fill="#233040" />
      <circle cx="12" cy="8.3" r="4.1" fill="#F4503A" opacity="0.95" />
      <circle cx="8.6" cy="14.2" r="4.1" fill="#56C13D" opacity="0.9" />
      <circle cx="15.4" cy="14.2" r="4.1" fill="#3D8CF5" opacity="0.9" />
    </svg>
  );
}
