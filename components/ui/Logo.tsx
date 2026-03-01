interface LogoMarkProps {
  className?: string;
}

/**
 * Logo mark SVG – tree emblem inside a circle.
 * To swap with a real image, replace <LogoMark> usage in Header/Footer
 * with <Image src="/brand/logo.png" alt="Classroom Behavior Systems" width={40} height={40} />.
 */
export function LogoMark({ className = "h-10 w-10" }: LogoMarkProps) {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {/* Outer ring */}
      <circle
        cx="20"
        cy="20"
        r="18.5"
        stroke="#6495ED"
        strokeWidth="2.5"
        fill="white"
      />
      {/* Tree trunk */}
      <rect x="17.5" y="27" width="5" height="7" rx="1.5" fill="#36454F" />
      {/* Foliage – three layered triangles create depth */}
      {/* Bottom layer (widest, lightest) */}
      <polygon points="20,17 9,28 31,28" fill="#6495ED" opacity="0.38" />
      {/* Middle layer */}
      <polygon points="20,12 11,23 29,23" fill="#6495ED" opacity="0.65" />
      {/* Top layer (solid) */}
      <polygon points="20,7 14,18 26,18" fill="#6495ED" />
    </svg>
  );
}
