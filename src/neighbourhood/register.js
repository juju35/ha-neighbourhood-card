import { pickerDefine } from "../card-picker.js";
import { NeighbourhoodCard } from "./card.js";
import { NeighbourhoodMiniCard } from "./mini.js";
import { NeighbourhoodCardEditor } from "./editor.js";

if (!customElements.get("neighbourhood-card-editor")) {
  customElements.define("neighbourhood-card-editor", NeighbourhoodCardEditor);
}
pickerDefine("neighbourhood-card", NeighbourhoodCard, "Neighbourhood", "Bring local notices, new shops, roadworks and events together within a radius.");
pickerDefine("neighbourhood-mini-card", NeighbourhoodMiniCard, "Neighbourhood (Mini)", "Compact neighbourhood header with expandable local feed.", false);
