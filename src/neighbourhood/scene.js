// 90 px illustrated banner scenes (day/night, 3 layouts) and SVG icon paths.

export const NB_ICONS = {
  home: "M0,21V10L7.5,5L15,10V21H10V14H5V21H0M24,2V21H17V8.93L16,8.27V6H14V6.93L10,4.27V2H24M21,14H19V16H21V14M21,10H19V12H21V10M21,6H19V8H21V6Z",
  expand: "M10,21V19H6.41L10.91,14.5L9.5,13.09L5,17.59V14H3V21H10M14.5,10.91L19,6.41V10H21V3H14V5H17.59L13.09,9.5L14.5,10.91Z",
  collapse: "M19.5,3.09L15,7.59V4H13V11H20V9H16.41L20.91,4.5L19.5,3.09M4,13V15H7.59L3.09,19.5L4.5,20.91L9,16.41V20H11V13H4Z",
};

export const svgPath = (d, cls = "icon") => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;

export function zoomButton(open, t) {
  const label = t(open ? "zoom_out" : "zoom_in");
  return `<button class="zoom" type="button" title="${label}" aria-label="${label}" aria-expanded="${open}">${svgPath(open ? NB_ICONS.collapse : NB_ICONS.expand)}</button>`;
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

  return `<svg class="scene" viewBox="0 0 520 90" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
    <defs><linearGradient id="${uid}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${skyTop}"/><stop offset="100%" stop-color="${skyBot}"/></linearGradient></defs>
    <rect width="520" height="90" fill="url(#${uid}-sky)"/>
    <g transform="translate(0,8)">${motif}</g>
    <rect y="82" width="520" height="8" fill="${ground}"/>
    <path d="M0 85.5 H520 M40 82 V85.5 M130 82 V85.5 M220 82 V85.5 M310 82 V85.5 M400 82 V85.5 M490 82 V85.5 M85 85.5 V90 M175 85.5 V90 M265 85.5 V90 M355 85.5 V90 M445 85.5 V90" stroke="rgba(0,0,0,0.18)" stroke-width=".7" fill="none"/>
    <rect y="82" width="520" height="1" fill="rgba(255,255,255,0.22)"/>
  </svg>`;
}
