# Changelog

## 1.1.1 - 2027-01-02

### Fixes
- A radius under 200 m is the one applied, and a wrong one is 2 km everywhere
- A distance that is empty or negative is no longer shown as one

## 1.1.0 - 2027-01-01

### Features
- **The header moves**: the posters of the board flutter under their pin, and the lamp of the barrier blinks while there are roadworks.
- **`animations: false`**: stops everything that moves in one card, its animations and its transitions, and keeps its states and its buttons. In YAML and in the visual editor, for the full card and the mini card. Nothing changes without it, and the reduced motion setting of the system still stops them everywhere.

## 1.0.0 - 2026-12-31

### Features
- **Neighbourhood card (`custom:neighbourhood-card`)** with three layouts: feed (`feed`), radar (`radar`), dates (`calendar`).
- **Neighbourhood Mini card (`custom:neighbourhood-mini-card`)**: the illustrated header alone, and a button that unfolds the full card; a click anywhere else folds it back.
- **Four categories**: notices, shops, roadworks and events.
- **Only what is near**: what lies beyond the radius is left out.
- The illustrated header shows a notice board with the notices of each category around, and a barrier when there are roadworks.
- **Visual editor** for both cards, light and dark themes, 22 languages.
