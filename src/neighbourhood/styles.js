// Graphic charter styles for ha-neighbourhood-card: 90 px banner, 40 px badge, 10 px tiles, transparent outline buttons.

export const NB_CSS = `
:host {
  display: block;
  --nb-accent: #0284c7;
  --nb-ok: #15803d;
  --nb-amber: #d97706;
  --nb-alert: #dc2626;
  --nb-idle: #64748b;
  --nb-tile: rgba(120, 120, 140, 0.08);
  --nb-border: rgba(120, 120, 140, 0.18);
}
ha-card { overflow: hidden; border-radius: 14px; color: var(--primary-text-color, #1e242c); }
ha-card.dark { --nb-tile: rgba(255, 255, 255, 0.06); --nb-border: rgba(255, 255, 255, 0.12); }
.banner { position: relative; height: 90px; display: flex; align-items: center; padding: 0 14px; box-sizing: border-box; overflow: hidden; }
.banner.plain { background: linear-gradient(135deg, rgba(2, 132, 199, 0.15), rgba(14, 165, 233, 0.06)); }
.scene { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }
.scrim { position: absolute; inset: 0; background: linear-gradient(90deg, rgba(255, 255, 255, 0.92) 0%, rgba(255, 255, 255, 0.72) 55%, rgba(255, 255, 255, 0.14) 100%); pointer-events: none; }
.banner.night .scrim { background: linear-gradient(90deg, rgba(15, 23, 42, 0.92) 0%, rgba(15, 23, 42, 0.72) 55%, rgba(15, 23, 42, 0.16) 100%); color: #f1f5f9; }
.banner.night .name, .banner.night .sub { color: #f8fafc; }
.head { position: relative; z-index: 1; display: flex; align-items: center; gap: 11px; min-width: 0; flex: 1; padding-right: 28px; }
.badge { width: 40px; height: 40px; border-radius: 999px; display: flex; align-items: center; justify-content: center; flex: 0 0 40px; background: rgba(2, 132, 199, 0.15); color: #0284c7; }
.banner.night .badge { background: rgba(56, 189, 248, 0.2); color: #bae6fd; }
.titles { min-width: 0; flex: 1; }
.trow { display: flex; align-items: center; gap: 8px; min-width: 0; }
.name { font-size: 15px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.sub { font-size: 12px; opacity: 0.78; margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.pill { display: inline-flex; align-items: center; gap: 5px; font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 999px; background: rgba(2, 132, 199, 0.15); color: var(--nb-accent); flex: 0 0 auto; }
.tone-alert .pill { background: rgba(220, 38, 38, 0.16); color: var(--nb-alert); }
.dot { width: 6px; height: 6px; border-radius: 999px; background: currentColor; }
.zoom { position: absolute; top: 8px; right: 8px; z-index: 2; width: 24px; height: 24px; padding: 0; border-radius: 999px; border: 1px solid rgba(120, 120, 140, 0.28); background: rgba(255, 255, 255, 0.75); backdrop-filter: blur(4px); color: #1e242c; display: flex; align-items: center; justify-content: center; cursor: pointer; }
.banner.night .zoom { background: rgba(15, 23, 42, 0.72); color: #f8fafc; border-color: rgba(255, 255, 255, 0.25); }
.body { padding: 12px 14px 14px; display: flex; flex-direction: column; gap: 10px; }
.filters { display: flex; gap: 6px; flex-wrap: wrap; }
.list { display: flex; flex-direction: column; gap: 8px; }
.tile { background: var(--nb-tile); border: 1px solid var(--nb-border); border-radius: 10px; padding: 9px 10px; }
.kv { display: flex; justify-content: space-between; align-items: center; gap: 8px; font-size: 12px; }
.kv strong { font-size: 13px; }
.sbadge { font-size: 11px; font-weight: 700; padding: 1px 7px; border-radius: 999px; background: rgba(100, 116, 139, 0.14); color: var(--nb-idle); }
.tone-ok .sbadge { background: rgba(21, 128, 61, 0.14); color: var(--nb-ok); }
.tone-amber .sbadge { background: rgba(217, 119, 6, 0.14); color: var(--nb-amber); }
.tone-alert .sbadge { background: rgba(220, 38, 38, 0.14); color: var(--nb-alert); }
button { background: transparent; border: 1px solid var(--nb-border); color: inherit; border-radius: 8px; padding: 4px 9px; font-size: 11px; font-weight: 600; cursor: pointer; }
button.active { border-color: var(--nb-accent); color: var(--nb-accent); }
button:hover { background: color-mix(in srgb, var(--nb-accent) 8%, transparent); }
.empty { text-align: center; padding: 16px 8px; font-size: 12px; opacity: 0.72; }
`;
