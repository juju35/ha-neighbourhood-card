import { NeighbourhoodCard } from "./card.js";

export class NeighbourhoodMiniCard extends NeighbourhoodCard {
  constructor() {
    super();
    this.mini = true;
    this.open = false;
  }
}
