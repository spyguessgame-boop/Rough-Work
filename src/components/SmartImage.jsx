import { useMemo, useState } from "react";

/* =====================================================================
   SmartImage — never shows a broken image.
   If the remote URL fails or is empty, swaps in a locally generated
   SVG cover (flat dark tile + monogram + dot grid — no gradient, no
   emoji), so the layout stays intact whatever happens to remote hosts.
   ===================================================================== */

function makeCover(seed, caption = "") {
  const initials =
    (seed || "AI")
      .replace(/[^\p{L}\p{N} ]/gu, " ")
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "AI";

  let dots = "";
  for (let x = 24; x <= 576; x += 48) {
    for (let y = 24; y <= 376; y += 48) {
      dots += `<circle cx='${x}' cy='${y}' r='2' fill='#3f3f42'/>`;
    }
  }

  const captionText = caption
    ? `<text x='300' y='330' text-anchor='middle' font-family='-apple-system,system-ui,sans-serif' font-size='16' fill='#8e8e93' letter-spacing='2'>${caption.toUpperCase().slice(0, 26)}</text>`
    : "";

  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 400'><rect width='600' height='400' fill='#272729'/>${dots}<text x='300' y='188' text-anchor='middle' font-family='-apple-system,system-ui,sans-serif' font-size='110' font-weight='600' fill='#f5f5f7' letter-spacing='-4'>${initials}</text>${captionText}</svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export default function SmartImage({
  src,
  alt = "",
  seed = "",
  caption = "",
  className = "",
  coverClassName = ""
}) {
  const [failed, setFailed] = useState(false);
  const fallback = useMemo(() => makeCover(seed || alt, caption), [seed, alt, caption]);

  if (!src || failed) {
    return (
      <img
        src={fallback}
        alt={alt}
        className={className || coverClassName}
        aria-hidden={alt ? undefined : "true"}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
