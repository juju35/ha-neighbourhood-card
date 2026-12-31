import { NB_ICONS, neighbourhoodScene, svgPath, zoomButton } from "./scene.js";
import { NB_CSS } from "./styles.js";
import { filterItems, normalizeConfig } from "./model.js";
import { STRINGS } from "./i18n/strings.js";

export const nbWords = (h) => STRINGS[h?.language] || STRINGS[h?.language?.split("-")[0]] || STRINGS.en;

export const esc = (v) =>
  String(v ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

let uidSeq = 0;

export class NeighbourhoodCard extends HTMLElement {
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

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._uid = `nb${++uidSeq}`;
    this._content = null;
    this._hassSig = null;
    this._cat = "all";
    this.open = false;
  }

  setConfig(config) {
    this._config = normalizeConfig(config);
    this._content = null;
    if (this._config.zoom === false) this.open = false;
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._config) return;
    const ids = [];
    const sig = [hass?.language, Boolean(hass?.themes?.darkMode), ...ids.map((id) => hass?.states?.[id])];
    if (this._hassSig && sig.length === this._hassSig.length && sig.every((v, i) => v === this._hassSig[i])) return;
    this._hassSig = sig;
    this._render();
  }

  get hass() {
    return this._hass;
  }

  getCardSize() {
    return this.mini && !this.open ? 2 : 5;
  }

  connectedCallback() {
    this._render();
  }

  disconnectedCallback() {
  }

  _fill(className, html) {
    const content = `${className}\n${html}`;
    if (content === this._content) return false;
    this._content = content;
    let card = this.shadowRoot.querySelector("ha-card");
    if (!card) {
      this.shadowRoot.innerHTML = `<style>${NB_CSS}</style><ha-card class="${className}">${html}</ha-card>`;
      card = this.shadowRoot.querySelector("ha-card");
      card.addEventListener("click", (ev) => {
        const zoom = ev.target.closest(".zoom");
        if (zoom) {
          ev.stopPropagation();
          this.open = !this.open;
          this._render();
          if (ev.detail === 0) this.shadowRoot.querySelector(".zoom")?.focus({ preventScroll: true });
          return;
        }
        const f = ev.target.closest("button[data-cat]");
        if (f) {
          this._cat = f.dataset.cat;
          this._render();
        }
      });
      return true;
    }
    card.className = className;
    card.innerHTML = html;
    return true;
  }

  _t(key) {
    return nbWords(this._hass)[key] ?? STRINGS.en[key] ?? key;
  }

  _itemTile(it) {
    return `<div class="tile tone-${it.tone}">
      <div class="kv"><strong>${esc(it.title)}</strong><span class="sbadge">${esc(this._t(`cat_${it.category}`))}</span></div>
      <div class="kv" style="margin-top:4px"><span>${esc(it.detail || it.date)}</span><span>${it.distanceKm} km</span></div>
    </div>`;
  }

  _feedBody(items) {
    const cats = ["all", "notices", "shops", "roadworks", "events"];
    const bar = `<div class="filters">${cats
      .map((c) => `<button type="button" data-cat="${c}" class="${this._cat === c ? "active" : ""}">${esc(this._t(`cat_${c}`))}</button>`)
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
          <div class="kv" style="margin-top:4px"><span>${esc(this._t(`cat_${it.category}`))}</span><span>${it.distanceKm} km</span></div>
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
    const hasAlert = items.some((i) => i.category === "roadworks");
    const tone = hasAlert ? "alert" : "ok";

    const title = cfg.title || this._t("card_title");
    const sub = `${items.length} ${this._t("items_short")} · ${cfg.radius_km} km`;
    const pillTxt = `${cfg.radius_km} km`;

    const header = `<header class="banner${night ? " night" : ""}${cfg.illustration ? "" : " plain"} tone-${tone}">
      ${cfg.illustration ? `${neighbourhoodScene({ layout: cfg.layout, night, uid: this._uid })}<div class="scrim"></div>` : ""}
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
