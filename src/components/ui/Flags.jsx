/* Bandeiras simplificadas em SVG (os emojis de bandeira não aparecem no Windows). */

export function FlagMZ() {
  return (
    <svg viewBox="0 0 36 36" aria-hidden="true">
      <clipPath id="fmz">
        <circle cx="18" cy="18" r="18" />
      </clipPath>
      <g clipPath="url(#fmz)">
        <rect width="36" height="12" fill="#007168" />
        <rect y="12" width="36" height="12" fill="#fff" />
        <rect y="13.4" width="36" height="9.2" fill="#000" />
        <rect y="24" width="36" height="12" fill="#FCE100" />
        <path d="M0 0 L17 18 L0 36 Z" fill="#D21034" />
        <path
          d="M6.6 14.2l1.05 3.2h3.37l-2.73 1.98 1.05 3.2-2.74-1.98-2.73 1.98 1.04-3.2-2.73-1.98h3.38z"
          fill="#FCE100"
        />
      </g>
    </svg>
  );
}

export function FlagGB() {
  return (
    <svg viewBox="0 0 36 36" aria-hidden="true">
      <clipPath id="fgb">
        <circle cx="18" cy="18" r="18" />
      </clipPath>
      <g clipPath="url(#fgb)">
        <rect width="36" height="36" fill="#012169" />
        <path d="M0 0L36 36M36 0L0 36" stroke="#fff" strokeWidth="7" />
        <path d="M0 0L36 36M36 0L0 36" stroke="#C8102E" strokeWidth="2.6" />
        <path d="M18 0V36M0 18H36" stroke="#fff" strokeWidth="10" />
        <path d="M18 0V36M0 18H36" stroke="#C8102E" strokeWidth="6" />
      </g>
    </svg>
  );
}
