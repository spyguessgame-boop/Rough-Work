/* =====================================================================
   ICON SYSTEM — hand-drawn SVG icons (no emojis, no external libraries).
   Consistent language: 24px grid, 1.6 stroke, round caps/joins,
   currentColor. Filled marks where a silhouette reads better.
   Add new icons here, then reference them by name in portfolio.js.
   ===================================================================== */

const S = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};

const F = {
  fill: "currentColor",
  stroke: "none"
};

/* A rounded-square tile with letters inside — used for techs whose
   brand mark is basically wordmark typography (C, C++, JS, Express). */
const Tile = ({ label, size = 10 }) => (
  <g>
    <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" {...S} strokeWidth={1.4} />
    <text
      x="12"
      y="12.5"
      textAnchor="middle"
      dominantBaseline="central"
      fontSize={size}
      fontWeight="700"
      letterSpacing="-0.02em"
      fontFamily="-apple-system, BlinkMacSystemFont, system-ui, 'Segoe UI', sans-serif"
      fill="currentColor"
      stroke="none"
    >
      {label}
    </text>
  </g>
);

/* Shield + letter (HTML5 / CSS3 style) */
const ShieldTile = ({ label }) => (
  <g>
    <path d="M12 2.5l7.2 2.9v5.4c0 4.9-3 8.1-7.2 10.7-4.2-2.6-7.2-5.8-7.2-10.7V5.4z" {...S} />
    <text
      x="12"
      y="11.5"
      textAnchor="middle"
      dominantBaseline="central"
      fontSize="10"
      fontWeight="700"
      fontFamily="-apple-system, BlinkMacSystemFont, system-ui, 'Segoe UI', sans-serif"
      fill="currentColor"
      stroke="none"
    >
      {label}
    </text>
  </g>
);

const ICONS = {
  /* ------------------------------------------------ generic UI */

  menu: (
    <g {...S}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </g>
  ),
  close: (
    <g {...S}>
      <path d="M6 6l12 12M18 6L6 18" />
    </g>
  ),
  arrowRight: (
    <g {...S}>
      <path d="M4 12h15M13.5 6l6 6-6 6" />
    </g>
  ),
  arrowLeft: (
    <g {...S}>
      <path d="M20 12H5M10.5 6l-6 6 6 6" />
    </g>
  ),
  external: (
    <g {...S}>
      <path d="M13.5 4h6.5v6.5M20 4l-8.5 8.5" />
      <path d="M19 13.5V19a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 19V7.5A1.5 1.5 0 0 1 6 6h5.5" />
    </g>
  ),
  download: (
    <g {...S}>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <path d="M7 10l5 5 5-5M12 15V3" />
    </g>
  ),
  calendar: (
    <g {...S}>
      <rect x="3" y="5" width="18" height="16" rx="2.5" />
      <path d="M8 3v4M16 3v4M3 10.5h18" />
    </g>
  ),
  clock: (
    <g {...S}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5.2l3.4 2" />
    </g>
  ),
  spark: (
    <g {...S}>
      <path d="M12 2c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z" />
    </g>
  ),

  /* ------------------------------------------------------- contact */

  mail: (
    <g {...S}>
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
      <path d="M3.5 7l8.5 6 8.5-6" />
    </g>
  ),
  phone: (
    <g {...S}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </g>
  ),
  pin: (
    <g {...S}>
      <path d="M20.5 10.5c0 5.5-8.5 11-8.5 11s-8.5-5.5-8.5-11a8.5 8.5 0 0 1 17 0z" />
      <circle cx="12" cy="10.3" r="3" />
    </g>
  ),
  globe: (
    <g {...S}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.6 2.5 4.2 5.6 4.2 9s-1.6 6.5-4.2 9c-2.6-2.5-4.2-5.6-4.2-9S9.4 5.5 12 3z" />
    </g>
  ),

  /* -------------------------------------------------------- social */

  github: (
    <g {...F}>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </g>
  ),
  linkedin: (
    <g {...F}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.105 0-2-.896-2-2 0-1.106.896-2 2-2 1.104 0 2.001.896 2.001 2 0 1.104-.897 2-2.001 2zM6.119 20.452H4.555V9h1.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
    </g>
  ),
  instagram: (
    <g {...S}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="0.6" fill="currentColor" stroke="none" />
    </g>
  ),
  medium: (
    <g {...S}>
      <path d="M4 18.5V5.5l8 8.5 8-8.5v13" />
    </g>
  ),
  huggingface: (
    <g {...S}>
      <circle cx="12" cy="12" r="9.2" />
      <circle cx="8.7" cy="10" r="1" fill="currentColor" stroke="none" />
      <circle cx="15.3" cy="10" r="1" fill="currentColor" stroke="none" />
      <path d="M8.2 14.2c.9 1.7 2.2 2.6 3.8 2.6s2.9-.9 3.8-2.6" />
      <path d="M5.4 17.8c-1.1 0-1.9-.5-2.3-1.2M18.6 17.8c1.1 0 1.9-.5 2.3-1.2" />
    </g>
  ),

  /* ------------------------------------------------- learning marks */

  book: (
    <g {...S}>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </g>
  ),
  rocket: (
    <g {...S}>
      <path d="M12 2.4c2.6 1.7 4.1 4.6 4.1 7.7l-1.5 2.8H9.4l-1.5-2.8c0-3.1 1.5-6 4.1-7.7z" />
      <circle cx="12" cy="7.6" r="1.6" />
      <path d="M9.3 13.4l-2.1 3.3 2.2-.6M14.7 13.4l2.1 3.3-2.2-.6M12 17.6v3.4" />
    </g>
  ),
  bolt: (
    <g {...S}>
      <path d="M13 2.5L4.5 13.6h6.1L9.6 21.5l8.9-11.1h-6.1L13 2.5z" />
    </g>
  ),
  cap: (
    <g {...S}>
      <path d="M1.8 8.9L12 4l10.2 4.9L12 13.8 1.8 8.9z" />
      <path d="M5.8 10.8v4.5c0 1.6 2.8 2.9 6.2 2.9s6.2-1.3 6.2-2.9v-4.5" />
      <path d="M22.2 9v5.6" />
    </g>
  ),
  flask: (
    <g {...S}>
      <path d="M10 2.5v6.3l-5.3 9.8a2.2 2.2 0 0 0 2 3.4h10.6a2.2 2.2 0 0 0 2-3.4L14 8.8V2.5" />
      <path d="M8.5 2.5h7" />
    </g>
  ),

  /* --------------------------------------------------- tech brand marks */

  c: <Tile label="C" />,
  cpp: <Tile label="C++" size={8} />,
  js: <Tile label="JS" size={9} />,
  ex: <Tile label="ex" size={9} />,
  shield5: <ShieldTile label="5" />,
  shield3: <ShieldTile label="3" />,

  python: (
    <g {...S}>
      <path d="M11.5 3.5h-4A4 4 0 0 0 3.5 7.5v3a4 4 0 0 0 4 4H10v-3.2c0-1.7 1.4-3.1 3.1-3.1h3.4V7.5a4 4 0 0 0-4-4h-1z" />
      <path d="M12.5 20.5h4a4 4 0 0 0 4-4v-3a4 4 0 0 0-4-4H14v3.2c0 1.7-1.4 3.1-3.1 3.1H7.7v.7a4 4 0 0 0 4 4h.8z" />
    </g>
  ),
  hexagon: (
    <g {...S}>
      <path d="M12 2.5l8.3 4.75v9.5L12 21.5l-8.3-4.75v-9.5z" />
    </g>
  ),
  flame: (
    <g {...S}>
      <path d="M12 2.6C9.3 6 6.5 8.9 6.5 13a5.5 5.5 0 0 0 11 0c0-2.3-1.2-4.2-2.6-5.8C13.5 6 12.7 4.3 12 2.6z" />
      <path d="M12 17.5a4 4 0 0 1-4-4" opacity="0.45" />
    </g>
  ),
  eye: (
    <g {...S}>
      <path d="M2.5 12S5.9 6.2 12 6.2 21.5 12 21.5 12 18.1 17.8 12 17.8 2.5 12 2.5 12z" />
      <circle cx="12" cy="12" r="2.8" />
    </g>
  ),
  cube: (
    <g {...S}>
      <path d="M12 2.8l8.2 4.7v9L12 21.2l-8.2-4.7v-9z" />
      <path d="M12 12l8.2-4.5M12 12L3.8 7.5M12 12v9.2" />
    </g>
  ),
  chart: (
    <g {...S}>
      <path d="M6 20v-7M10.5 20V7M15 20v-4.5M19.5 20V10" />
      <path d="M3 20.5h18" />
    </g>
  ),
  trending: (
    <g {...S}>
      <path d="M2.5 16.5l5.8-5.8 3.7 3.7 8.9-9.4" />
      <path d="M15.5 4.5h5.4v5.4" />
    </g>
  ),
  network: (
    <g {...S}>
      <circle cx="12" cy="12" r="2.4" />
      <circle cx="5" cy="5.5" r="2.2" />
      <circle cx="19" cy="5.5" r="2.2" />
      <circle cx="5" cy="18.5" r="2.2" />
      <circle cx="19" cy="18.5" r="2.2" />
      <path d="M9.8 10.5L6.6 7.2M14.2 10.5l3.2-3.3M9.8 13.5l-3.2 3.3M14.2 13.5l3.2 3.3M7.2 5.5h9.6M7.2 18.5h9.6" opacity="0.55" />
    </g>
  ),
  brain: (
    <g {...S}>
      <path d="M9.5 3a3.5 3.5 0 0 0-3.4 4.3A3.5 3.5 0 0 0 4 11c0 1.6.9 2.9 2.2 3.5A3.5 3.5 0 0 0 9.5 21V3z" />
      <path d="M14.5 3a3.5 3.5 0 0 1 3.4 4.3A3.5 3.5 0 0 1 20 11c0 1.6-.9 2.9-2.2 3.5A3.5 3.5 0 0 1 14.5 21V3z" />
      <path d="M12 3v18" opacity="0.4" />
    </g>
  ),
  leaf: (
    <g {...S}>
      <path d="M19.5 3.5c-9 1-14.5 8-14.5 16 0 0 0 .5.5.5C13.5 19 18.5 12 19.5 3.5z" />
      <path d="M5.2 19.8C8.5 13 13 8.5 18.5 5.5" />
    </g>
  ),
  database: (
    <g {...S}>
      <ellipse cx="12" cy="5.5" rx="7.2" ry="2.9" />
      <path d="M4.8 5.5v13c0 1.6 3.2 2.9 7.2 2.9s7.2-1.3 7.2-2.9v-13" />
      <path d="M4.8 12c0 1.6 3.2 2.9 7.2 2.9s7.2-1.3 7.2-2.9" />
    </g>
  ),
  git: (
    <g {...S}>
      <path d="M6 3v12" />
      <circle cx="18" cy="6" r="2.8" />
      <circle cx="6" cy="18" r="2.8" />
      <path d="M18 8.8a9 9 0 0 1-9 9" />
    </g>
  ),
  linux: (
    <g {...S}>
      <path d="M12 3a4.2 4.2 0 0 0-4.2 4.2c0 1.2.4 2.3 1 3.2-2.3 1.1-4 3.4-4 6.1 0 4.2 3.2 6.5 7.2 6.5s7.2-2.3 7.2-6.5c0-2.7-1.7-5-4-6.1.6-.9 1-2 1-3.2A4.2 4.2 0 0 0 12 3z" />
      <circle cx="10.3" cy="6.6" r="0.55" fill="currentColor" stroke="none" />
      <circle cx="13.7" cy="6.6" r="0.55" fill="currentColor" stroke="none" />
      <path d="M10.9 8.3l1.1.9 1.1-.9" />
      <path d="M9.4 21.4c.8.7 1.7 1 2.6 1s1.8-.3 2.6-1" />
    </g>
  ),

  /* --------------------------------------------------- human skills */

  users: (
    <g {...S}>
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </g>
  ),
  chat: (
    <g {...S}>
      <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5c-1.6 0-3.1-.4-4.4-1.2L3 20l1.2-5.1A8.5 8.5 0 1 1 21 11.5z" />
    </g>
  ),
  bulb: (
    <g {...S}>
      <path d="M12 2.5a6.8 6.8 0 0 0-3.8 12.5c.6.4.9 1.1.9 1.8V18h5.8v-1.2c0-.7.3-1.4.9-1.8A6.8 6.8 0 0 0 12 2.5z" />
      <path d="M9.5 18h5M10 21h4" />
    </g>
  ),

  /* ----------------------------------------------------- misc marks */

  code: (
    <g {...S}>
      <path d="M8 6l-5.5 6L8 18M16 6l5.5 6L16 18" />
    </g>
  ),
  terminal: (
    <g {...S}>
      <rect x="2.5" y="4" width="19" height="16" rx="2.5" />
      <path d="M6.5 9l3 3-3 3M12.5 15h4" />
    </g>
  ),
  send: (
    <g {...S}>
      <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
    </g>
  )
};

export default function Icon({ name, size = 20, className = "icon", label }) {
  const glyph = ICONS[name];
  if (!glyph) return null;
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      role={label ? "img" : "presentation"}
      aria-label={label}
      aria-hidden={label ? undefined : "true"}
      focusable="false"
    >
      {glyph}
    </svg>
  );
}

/* The site mark — a geometric monogram "T" with a blue cursor dot. */
export function LogoMark({ size = 22, color = "currentColor" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M5 6.5h14M12 6.5v9.5"
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="12" cy="19.5" r="1.9" fill="#2997ff" />
    </svg>
  );
}
