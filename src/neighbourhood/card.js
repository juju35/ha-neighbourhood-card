import { CardBase, esc } from "./base.js";
import { NB_ICONS, neighbourhoodScene, svgPath, zoomButton } from "./scene.js";
import { NB_CSS } from "./styles.js";
import { filterItems, normalizeConfig } from "./model.js";

export class NeighbourhoodCard extends CardBase {
  static prefix = "nb";
  static css = NB_CSS;

  static getStubConfig() {
    return {
      layout: "feed",
      radius_km: 2.0,
      items: [
        { title: "Oak St Roadworks", category: "roadworks", distance_km: 0.4, date: "Mon–Fri", detail: "Single-lane detour" },
        { title: "Artisan Bakery Opening", category: "shops", distance_km: 0.7, date: "Saturday", detail: "New sourdough shop" },
        { title: "Farmers Market", category: "events", distance_km: 1.3, date: "Sunday 09:00", detail: "Town square" },
      ],
    };
  }

  static getConfigElement() {
    return document.createElement("neighbourhood-card-editor");
  }

  _normalize(config) {
    return normalizeConfig(config);
  }

  _configured() {
    this._cat ??= "all";
  }

  _act(target) {
    const cat = target.closest("[data-cat]")?.dataset.cat;
    if (!cat) return;
    this._cat = cat;
    this._render();
  }

  _km(it) {
    return it.distanceKm == null ? "" : `${it.distanceKm.toLocaleString(this._hass?.language || "en")} km`;
  }

  getCardSize() {
    return this.mini && !this.open ? 2 : 5;
  }

  _itemTile(it) {
    return `<div class="tile tone-${it.tone}">
      <div class="kv"><strong>${esc(it.title)}</strong><span class="sbadge">${esc(this._t(`cat_${it.category}`))}</span></div>
      <div class="kv" style="margin-top:4px"><span>${esc([it.detail, it.date].filter(Boolean).join(" · "))}</span><span>${this._km(it)}</span></div>
    </div>`;
  }

  _feedBody(items) {
    const cats = ["all", "notices", "shops", "roadworks", "events"];
    const bar = `<div class="filters">${cats
      .map((c) => `<button type="button" data-cat="${c}" aria-pressed="${this._cat === c}">${esc(this._t(`cat_${c}`))}</button>`)
      .join("")}</div>`;
    if (!items.length) return `${bar}<div class="empty">${esc(this._t("empty"))}</div>`;
    return `${bar}<div class="list">${items.map((it) => this._itemTile(it)).join("")}</div>`;
  }

  _radarBody(items) {
    if (!items.length) return `<div class="empty">${esc(this._t("empty"))}</div>`;
    return `<div class="list">${items.map((it) => this._itemTile(it)).join("")}</div>`;
  }

  _calendarBody(items) {
    if (!items.length) return `<div class="empty">${esc(this._t("empty"))}</div>`;
    return `<div class="list">${items
      .map(
        (it) => `<div class="tile tone-${it.tone}">
          <div class="kv"><strong>${esc(it.title)}</strong><span class="sbadge">${esc(it.date || "—")}</span></div>
          <div class="kv" style="margin-top:4px"><span>${esc(this._t(`cat_${it.category}`))}</span><span>${this._km(it)}</span></div>
        </div>`,
      )
      .join("")}</div>`;
  }

  _render() {
    if (!this._config) return;
    const cfg = this._config;
    const hass = this._hass || { language: "en", states: {}, themes: { darkMode: false } };
    const dark = Boolean(hass.themes?.darkMode);
    const night = cfg.illustration_theme === "auto" ? dark : cfg.illustration_theme === "night";
    const items = filterItems(cfg, cfg.layout === "feed" ? this._cat : "all");
    // The board shows every category around, whatever the filter.
    const categories = [...new Set(filterItems(cfg).map((i) => i.category))].sort();
    const hasAlert = items.some((i) => i.category === "roadworks");
    const tone = hasAlert ? "alert" : "ok";

    const title = cfg.title || this._t("card_title");
    const sub = `${items.length} ${this._t("items_short")} · ${cfg.radius_km} km`;
    const pillTxt = `${cfg.radius_km} km`;

    const header = `<header class="banner${night ? " night" : ""}${cfg.illustration ? "" : " plain"} tone-${tone}">
      ${cfg.illustration ? `${neighbourhoodScene({ night, uid: this._uid, categories })}<div class="scrim"></div>` : ""}
      <div class="head">
        <div class="badge">${svgPath(NB_ICONS.home)}</div>
        <div class="titles">
          <div class="trow"><span class="name">${esc(title)}</span><span class="pill"><span class="dot"></span>${esc(pillTxt)}</span></div>
          <div class="sub">${esc(sub)}</div>
        </div>
      </div>
      ${this.mini && cfg.zoom ? zoomButton(this.open, (k) => this._t(k)) : ""}
    </header>`;

    let body = "";
    if (!this.mini || this.open) {
      const inner =
        cfg.layout === "radar"
          ? this._radarBody(items)
          : cfg.layout === "calendar"
            ? this._calendarBody(items)
            : this._feedBody(items);
      body = `<div class="body">${inner}</div>`;
    }

    this._fill(`${dark ? "dark" : ""} tone-${tone}`.trim(), `${header}${body}`);
  }
}
