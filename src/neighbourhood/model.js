// Data model for ha-neighbourhood-card: radius filtering, category tags, and proximity rings.

const radiusKm = (value) => {
  const km = Number(value);
  return Number.isFinite(km) && km > 0 ? km : 2;
};

const LAYOUTS = new Set(["feed", "radar", "calendar"]);
const CATEGORIES = new Set(["notices", "shops", "roadworks", "events"]);

const rows = (v) => (Array.isArray(v) ? v.filter((x) => x && typeof x === "object") : []);

export function filterItems(config = {}, category = "all") {
  const radius = radiusKm(config.radius_km);
  return rows(config.items)
    .map((it, idx) => {
      const cat = CATEGORIES.has(it.category) ? it.category : "notices";
      const dist = it.distance_km == null || String(it.distance_km).trim() === "" || Number(it.distance_km) < 0 || !Number.isFinite(Number(it.distance_km)) ? null : Number(it.distance_km);
      const tone = cat === "roadworks" ? "alert" : cat === "events" ? "amber" : cat === "shops" ? "ok" : "idle";
      return {
        id: it.id || `nb-${idx}`,
        title: it.title || "Notice",
        category: cat,
        distanceKm: dist,
        date: it.date || "",
        detail: it.detail || "",
        tone,
      };
    })
    .filter((it) => (it.distanceKm == null || it.distanceKm <= radius) && (category === "all" || it.category === category))
    .sort((a, b) => (a.distanceKm ?? Infinity) - (b.distanceKm ?? Infinity) || 0);
}

export function normalizeConfig(config = {}) {
  const layout = LAYOUTS.has(config.layout) ? config.layout : "feed";
  const theme = ["auto", "day", "night"].includes(config.illustration_theme) ? config.illustration_theme : "auto";
  return {
    ...config,
    layout,
    radius_km: radiusKm(config.radius_km),
    illustration: config.illustration !== false,
    illustration_theme: theme,
    zoom: config.zoom !== false,
    items: rows(config.items),
  };
}
