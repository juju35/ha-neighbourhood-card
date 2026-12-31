// 90 px illustrated banner scenes (day/night, 3 layouts) and SVG icon paths.

export const NB_ICONS = {
  home: "M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z",
  expand: "M10 4H4v6h2V6h4V4zm10 6V4h-6v2h4v4h2zm-6 10h6v-6h-2v4h-4v2zM4 14v6h6v-2H6v-4H4z",
  collapse: "M8 4v4H4v2h6V4H8zm8 0v6h6V8h-4V4h-2zm-6 10H4v2h4v4h2v-6zm8 0v6h2v-4h4v-2h-6z",
};

export const svgPath = (d, size = 18) =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="currentColor" aria-hidden="true"><path d="${d}"/></svg>`;

export function zoomButton(open, t) {
  const icon = open ? NB_ICONS.collapse : NB_ICONS.expand;
  const label = t(open ? "zoom_out" : "zoom_in");
  return `<button class="zoom" type="button" title="${label}" aria-label="${label}" aria-expanded="${open}">${svgPath(icon, 15)}</button>`;
}

export function neighbourhoodScene({ layout, night, uid }) {
  const skyTop = night ? "#0f172a" : "#e0f2fe";
  const skyBot = night ? "#1e293b" : "#bae6fd";
  const ground = night ? "#1e293b" : "#0284c7";

  let motif = "";
  if (layout === "radar") {
    motif = `
      <circle cx="400" cy="52" r="14" fill="none" stroke="#0284c7" stroke-width="1.5" opacity="0.7"/>
      <circle cx="400" cy="52" r="28" fill="none" stroke="#0284c7" stroke-width="1.5" opacity="0.45"/>
      <circle cx="400" cy="52" r="4" fill="#d97706"/>`;
  } else if (layout === "calendar") {
    motif = `
      <rect x="350" y="30" width="70" height="44" rx="6" fill="#fff" opacity="0.85" stroke="#0284c7" stroke-width="1.5"/>
      <rect x="350" y="30" width="70" height="12" rx="4" fill="#0284c7"/>
      <circle cx="372" cy="56" r="4" fill="#d97706"/><circle cx="396" cy="56" r="4" fill="#15803d"/>`;
  } else {
    motif = `
      <polygon points="320,48 345,28 370,48" fill="#0369a1"/><rect x="326" y="48" width="38" height="26" fill="#0284c7"/>
      <polygon points="382,44 412,24 442,44" fill="#0ea5e9"/><rect x="388" y="44" width="48" height="30" fill="#0369a1"/>`;
  }

  return `<svg class="scene" viewBox="0 0 520 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="${uid}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${skyTop}"/><stop offset="100%" stop-color="${skyBot}"/></linearGradient></defs>
    <rect width="520" height="90" fill="url(#${uid}-sky)"/>
    <rect y="74" width="520" height="16" fill="${ground}" opacity="0.45"/>
    ${motif}
  </svg>`;
}
