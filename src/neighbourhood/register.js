import { pickerDefine } from "../card-picker.js";
import { NeighbourhoodCard } from "./card.js";
import { NeighbourhoodCardEditor } from "./editor.js";
import { NeighbourhoodMiniCard } from "./mini.js";

const NEIGHBOURHOOD_CARD_VERSION = "__VERSION__";

pickerDefine("neighbourhood-card-editor", NeighbourhoodCardEditor);
for (const [type, Card] of [
  ["neighbourhood-card", NeighbourhoodCard],
  ["neighbourhood-mini-card", NeighbourhoodMiniCard],
]) {
  pickerDefine(type, Card);
  (window.customCards ??= []).push({
    type,
    version: NEIGHBOURHOOD_CARD_VERSION,
    name: type === "neighbourhood-card" ? "Neighbourhood" : "Neighbourhood Mini",
    preview: true,
    description: "Bring local notices, new shops, roadworks and events together within a radius",
    documentationURL: "https://github.com/juju35/ha-neighbourhood-card",
  });
}

console.info(`%c HA-NEIGHBOURHOOD-CARD %c v${NEIGHBOURHOOD_CARD_VERSION} `, "background:#0284c7;color:#fff;font-weight:700", "");
