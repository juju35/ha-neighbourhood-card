// The illustrated header (90 px, by day and by night) and the icons.
import { AUTUMN, cloud, disc, line, moon, paving, place, planks, rect, rnd, round, sceneSvg, shadow, shape, srand, times, tree } from "./scene-kit.js";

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

// The notice board on the square. `categories`: those of the items shown; each has its notices on the board, and the
// roadworks their barrier in the street.
const drawNeighbourhood = ({ night, categories }) => {
  srand(81);
  const awning = (x, y, w, a, b) => { const k = Math.round(w / 5), s = w / k; return times(k, (i) => shape(`M${round(x + i * s)} ${y}h${round(s)}l${round(i < k / 2 ? 0 : 0)} 6a${round(s / 2)} 2 0 0 1 ${round(-s)} 0Z`, i % 2 ? a : b)) +
    rect(x - 1, y - 1.2, w + 2, 1.6, "#7a5638"); };
  const board = shadow(0, 0, 70, 0.28) + planks(-66, -72, 7, 72, 2, ["#8a5a33", "#96653c", "#6a4325"]) + planks(59, -72, 7, 72, 2, ["#8a5a33", "#96653c", "#6a4325"]) +
    shape("M-76-69L0-82L76-69V-64L0-76.6L-76-64Z", "#a5523a") + line(times(18, (i) => `M${-72 + i * 8.4} ${round(-69.4 + (i < 9 ? -1.43 * i : -1.43 * (17 - i)) + 1)}v4.6`), "#7c3a26", 0.5) +
    rect(-59, -63, 118, 50, "#6a4325") + rect(-57, -61, 114, 46, "#cfa56e") + times(60, () => disc(rnd(-55, 55), rnd(-59, -17), 0.45, "#a97f4c"));
  const pinned = (x, y, w, h, c, rot, body, pc = "#d23b2e") => place(x, y, `<g class="poster" style="transform-origin:${w / 2}px 1.4px;animation-delay:${-((x + 60) % 7) / 2}s">` + rect(0.8, 1.2, w, h, "#4a3017", 0.5, 'opacity=".35"') +
    rect(0, 0, w, h, c, 0.5) + body + disc(w / 2, 1.4, 1.5, pc) + disc(w / 2 - 0.5, 0.9, 0.5, "#ffffff") + "</g>", 1, rot);
  const has = (category) => categories.includes(category);
  const posters = [
    ["events", () => pinned(-53, -58, 30, 39, "#fffdf5", -2, rect(3, 5, 24, 13, "#2f5d8a") + shape("M3 18L10 9L16 14L21 8L27 18Z", "#f0c95a") +
      times(5, (i) => disc(5 + i * 5, 7.4, 1.1, ["#d9482f", "#f6efe0", "#6da352"][i % 3])) + line("M5 22.6H25", "#a33e2c", 2.4) +
      line("M5 27H25M7 30.4H23M5 33.8H19", "#9aa0a6", 1))],
    ["roadworks", () => pinned(-18, -59, 26, 22, "#ffd76a", 2, shape("M13 4.4L21 17.4H5Z", "#e0862a") + shape("M13 7.6L18.4 16H7.6Z", "#ffd76a") +
      rect(12.2, 9.6, 1.6, 3.6, "#39424b") + disc(13, 14.6, 0.9, "#39424b") + line("M6 19.6H20", "#8a6a2a", 1))],
    ["notices", () => pinned(13, -58, 21, 27, "#e8f1f4", -3, disc(10.5, 11.4, 6.4, "#c98a45") + shape("M6.4 8L5-.0L9.6 4.8ZM14.6 8L16 2L11.4 4.8Z", "#a86f32") +
      disc(8.2, 10.6, 0.9, "#221c1a") + disc(12.8, 10.6, 0.9, "#221c1a") + shape("M9.4 13.4h2.2l-1.1 1.3Z", "#221c1a") +
      line("M5 20.6H16", "#39424b", 1.6) + line("M7 23.8H14", "#98a3ab", 0.9), "#2f9e59")],
    ["notices", () => pinned(-17, -34, 27, 17, "#dff0d2", -1, line("M4 6H23M4 9.4H20M4 12.8H16", "#5d8a4e", 1), "#3d8fc4")],
    ["shops", () => pinned(12, -31, 21, 15, "#f7d6e0", 2, shape("M7 6H14L15.4 12.6H5.6Z", "#b0607c") + line("M8.6 6.6V5.2A1.9 1.9 0 0 1 12.4 5.2V6.6", "#b0607c", 0.9), "#e0b04a")],
    ["events", () => pinned(37, -58, 18, 41, "#f4ead0", 1, rect(3, 5, 12, 9, "#6d4c8c") + line("M6 12V7.4L12 6.4V11", "#f4ead0", 0.8) +
      disc(5.2, 12, 1, "#f4ead0") + disc(11.2, 11, 1, "#f4ead0") + line("M4 18.6H14", "#6d4c8c", 1.8) + line("M3 25H15M3 28.4H13M3 31.8H15", "#a79d82", 0.9) +
      line("M4 36h1.6v4M8 36h1.6v4M12 36h1.6v4", "#a79d82", 0.5))],
  ]
    .map(([category, poster]) => (has(category) ? poster() : ""))
    .join("");
  const stall = shadow(0, 0, 24) + line("M-20 0V-38M20 0V-38", "#7a5638", 1.8) + planks(-22, -17, 44, 15, 8, ["#b98a58", "#a87948", "#7f5831"]) +
    [["#d9482f", -19], ["#f0a53c", -6], ["#6da352", 7]].map(([c, x]) => rect(x, -21, 12, 4.4, "#8a5a33", 0.6) +
    times(8, (i) => disc(x + 1.8 + (i % 4) * 2.8, -21.4 - Math.floor(i / 4) * 2, 1.6, c) + disc(x + 1.4 + (i % 4) * 2.8, -22 - Math.floor(i / 4) * 2, 0.5, "#ffffff", 'opacity=".6"'))).join("") +
    awning(-24, -40, 48, "#2f7a5a", "#fff6e6");
  const barrier = place(484, 82, shadow(0, 0, 13) + line("M-10 0V-18M10 0V-18M-14 0h8M6 0h8", "#4a525c", 1.8) +
    rect(-15, -21, 30, 8, "#fff6e6", 1) + times(4, (i) => shape(`M${-14 + i * 8}-13L${-9.6 + i * 8}-21h4L${-10 + i * 8}-13Z`, "#d9482f")) +
    disc(0, -23.4, 2.6, "#8a5a1c") + `<g class="halo">${disc(0, -23.4, 6.5, "#f0a53c", 'opacity=".35"')}</g><g class="blink">${disc(0, -23.4, 2.6, "#f0a53c")}</g>`);
  return {
    sky: ["#c5e4f0", "#f7eed9"],
    back: cloud(330, 11, 0.55) + cloud(506, 12, 0.5) + shape("M0 64Q140 50 290 58T520 54V84H0Z", "#b5cfa8") + times(19, (i) => { const h = 20 +
      ((i * 7) % 4) * 4; return place(214 + i * 17, 78, rect(0, -h, 16, h, ["#e6d9c2", "#d9c3ae", "#dfe2de", "#e3cdb4"][i % 4]) +
      shape(`M-1 ${-h}L8 ${-h - 9}L17 ${-h}Z`, i % 2 ? "#b88470" : "#8d98a3") + rect(3, -h + 4, 3.4, 4.4, "#8fa9b5") +
      rect(9.6, -h + 4, 3.4, 4.4, "#8fa9b5") + rect(3, -h + 12, 3.4, 4.4, "#8fa9b5")); }),
    front: tree(500, 82, 54, AUTUMN) + place(402, 82, board) + place(402, 82, posters) + `<g class="wide">${place(298, 82, stall)}</g>` +
      (has("roadworks") ? barrier : ""),
    ground: paving("#b6a994", "#8c806c"),
    glow: night ? moon(276, 12) + (has("roadworks") ? `<g class="halo">${disc(484, 58.6, 7, "#ffb13c", 'opacity=".3"')}</g><g class="blink">${disc(484, 58.6, 2.4, "#ffb13c")}</g>` : "") + rect(217, 62, 3.4, 4.4, "#ffd98a") +
      rect(240.6, 50, 3.4, 4.4, "#ffd98a") : "",
  };
};

export const neighbourhoodScene = (state) => sceneSvg(drawNeighbourhood, state);
