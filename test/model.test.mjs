import assert from "node:assert/strict";
import { test } from "node:test";
import { mod } from "./source.mjs";

const { filterItems, normalizeConfig } = mod;

test("filters local items by radius and category", () => {
  const cfg = {
    radius_km: 1.5,
    items: [
      { title: "Bakery", category: "shops", distance_km: 0.6 },
      { title: "Roadwork", category: "roadworks", distance_km: 1.2 },
      { title: "Far Event", category: "events", distance_km: 3.0 },
    ],
  };
  assert.equal(filterItems(cfg, "all").length, 2);
  assert.equal(filterItems(cfg, "roadworks")[0].tone, "alert");
  assert.equal(normalizeConfig({ layout: "bad" }).layout, "feed");
});

test("the radius shown is the radius used even below 200 metres", () => {
  const cfg = normalizeConfig({ radius_km: 0.1, items: [{ distance_km: 0.15 }, { distance_km: " " }] });
  assert.equal(cfg.radius_km, 0.1);
  assert.deepEqual(filterItems(cfg).map((item) => item.distanceKm), [null]);
});
