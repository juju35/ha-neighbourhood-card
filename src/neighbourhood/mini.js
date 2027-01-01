import { NeighbourhoodCard } from "./card.js";

export class NeighbourhoodMiniCard extends NeighbourhoodCard {
  mini = true;

  static getConfigElement() {
    const editor = NeighbourhoodCard.getConfigElement();
    editor.mini = true;
    return editor;
  }

  getGridOptions() {
    return this.open ? { columns: 12, min_columns: 6 } : { columns: 6, min_columns: 6 };
  }
}
