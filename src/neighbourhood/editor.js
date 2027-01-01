import { words } from "./base.js";

const EDITOR_DEFAULTS = {
  layout: "feed",
  illustration: true,
  animations: true,
  illustration_theme: "auto",
  radius_km: 2,
  zoom: true,
};

export class NeighbourhoodCardEditor extends HTMLElement {
  set hass(h) {
    this._hass = h;
    if (this.form) this.form.hass = h;
    if (this._lastLang !== h?.language) this.render();
  }

  setConfig(c) {
    this._config = c;
    this.render();
  }

  // Only what differs from the defaults is written in the card's YAML.
  _changed(value) {
    const config = { ...this._config, ...value };
    for (const [key, v] of Object.entries(config)) {
      if (!(key in this._config) && (v === "" || v == null || v === EDITOR_DEFAULTS[key])) delete config[key];
    }
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }

  render() {
    if (!this._hass || !this._config) return;
    this._lastLang = this._hass.language;
    const t = words(this._hass);
    if (!this.form) {
      this.form = document.createElement("ha-form");
      this.append(this.form);
      this.form.addEventListener("value-changed", (e) => {
        e.stopPropagation();
        this._changed(e.detail.value);
      });
    }
    this.form.hass = this._hass;
    this.form.data = { ...EDITOR_DEFAULTS, ...this._config };
    this.form.computeLabel = (field) => t[`ed_${field.name}`] || t[field.name] || field.name;
    const select = (name, values, prefix) => ({
      name,
      selector: { select: { options: values.map((value) => ({ value, label: t[prefix + value] || value })) } },
    });
    this.form.schema = [
      { name: "title", selector: { text: {} } },
      select("layout", ["feed", "radar", "calendar"], "layout_"),
      { name: "radius_km", selector: { number: { min: 0.2, max: 50, step: 0.1 } } },
      { name: "illustration", selector: { boolean: {} } },
      { name: "animations", selector: { boolean: {} } },
      select("illustration_theme", ["auto", "day", "night"], "theme_"),
      ...(this.mini ? [{ name: "zoom", selector: { boolean: {} } }] : []),
    ];
  }
}
