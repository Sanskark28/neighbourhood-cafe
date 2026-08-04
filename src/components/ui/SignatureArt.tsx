/** Hand-drawn-style line art cup with looping animated steam — the page's signature motif. */
export function CoffeeMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 220" fill="none" className={className} aria-hidden="true">
      <g stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M55 96h94v46c0 22-18 40-40 40H95c-22 0-40-18-40-40V96z" />
        <path d="M149 104h14c11 0 20 9 20 20s-9 20-20 20h-10" />
        <path d="M44 96h106" />
        <ellipse cx="97" cy="96" rx="53" ry="8" opacity="0.5" />
      </g>
      <g stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" opacity="0.7">
        <path className="animate-steam origin-bottom" style={{ animationDelay: '0s' }} d="M78 78c-6-10 6-14 0-26" />
        <path className="animate-steam origin-bottom" style={{ animationDelay: '1.1s' }} d="M98 82c-6-10 6-16 0-30" />
        <path className="animate-steam origin-bottom" style={{ animationDelay: '2.2s' }} d="M118 78c-6-10 6-14 0-26" />
      </g>
    </svg>
  );
}

/** A stylised dashed "route" with a pin — reinforces the Neighbourhood/local-map concept
 * used as a section divider instead of a generic gradient blob. */
export function MapRouteDivider({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 800 80" fill="none" className={className} preserveAspectRatio="none" aria-hidden="true">
      <path
        d="M0 40 C 120 10, 200 70, 320 40 S 520 10, 640 40 S 760 60, 800 40"
        stroke="currentColor"
        strokeWidth="2"
        strokeDasharray="2 10"
        strokeLinecap="round"
        opacity="0.35"
      />
      <circle cx="400" cy="40" r="5" fill="currentColor" opacity="0.5" />
      <circle cx="400" cy="40" r="10" stroke="currentColor" strokeWidth="1.5" opacity="0.3" />
    </svg>
  );
}

export function PourOverIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M14 10h20l-4 8H18l-4-8Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M24 18v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M12 26h24l-3 10a6 6 0 0 1-6 4H21a6 6 0 0 1-6-4l-3-10Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}
