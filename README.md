# ha-neighbourhood-card

<!-- ha-marketplace:exclude-start -->
[![Marketplace](https://img.shields.io/badge/Marketplace-Custom-41BDF5.svg)](https://www.home-assistant.io/integrations/marketplace/)
[![HACS Validation](https://github.com/juju35/ha-neighbourhood-card/actions/workflows/hacs.yml/badge.svg)](https://github.com/juju35/ha-neighbourhood-card/actions/workflows/hacs.yml)
[![Validate](https://github.com/juju35/ha-neighbourhood-card/actions/workflows/validate.yml/badge.svg)](https://github.com/juju35/ha-neighbourhood-card/actions/workflows/validate.yml)
[![Lint](https://github.com/juju35/ha-neighbourhood-card/actions/workflows/lint.yml/badge.svg)](https://github.com/juju35/ha-neighbourhood-card/actions/workflows/lint.yml)
[![Release](https://img.shields.io/github/v/release/juju35/ha-neighbourhood-card)](https://github.com/juju35/ha-neighbourhood-card/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/juju35/ha-neighbourhood-card/blob/main/LICENSE)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-FFDD00?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/julienstep9)
<!-- ha-marketplace:exclude-end -->

<p align="center"><img src="https://raw.githubusercontent.com/juju35/ha-neighbourhood-card/main/images/icon.svg" alt="Neighbourhood Card" width="120"></p>

<p align="center">💛 <b>Free and open source.</b> Support my work with a coffee or a <a href="https://github.com/juju35/ha-neighbourhood-card">star on GitHub ⭐</a><br>
<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="36"></a></p>

Bring local notices, new shops, roadworks and upcoming events together within a chosen radius.

[![Open your Home Assistant instance and open a repository inside the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-neighbourhood-card&category=plugin)

| Card | Type | What it shows |
|---|---|---|
| Neighbourhood | `custom:neighbourhood-card` | The illustrated header, then one of three layouts: `feed`, `radar`, `calendar` |
| Neighbourhood Mini | `custom:neighbourhood-mini-card` | The header alone; a button unfolds the full card |

## Features

- **Four categories**: notices, shops, roadworks and events
- **Only what is near**: what lies beyond the radius is left out
- The illustrated header shows a notice board with the notices of each category around, and a barrier when there are roadworks
- Visual editor for both cards
- Light and dark themes
- 22 languages, those of Home Assistant; English is used for the others
- No external dependency: the scenes and the icons are drawn in SVG

### Neighbourhood

- **Feed (`feed`)**: Everything within the radius, the nearest first, with filters by category.
- **Radar (`radar`)**: Every category together, without the filters.
- **Dates (`calendar`)**: The same with their dates.

### Neighbourhood Mini

- The same header, alone, 90 px high
- A detail button that unfolds the full card, and folds it back, as does a click anywhere else

## Supported integrations

None is needed: everything is written in the options of the card.

## Prerequisites

- Home Assistant 2024.8.0 or newer.
- Nothing else is required: the card reads no entity and no service, its items are written in the options.

<!-- ha-marketplace:exclude-start -->
## Installation

### Via the Marketplace (recommended)

Click the button below to add the repository directly:

[![Open your Home Assistant instance and open a repository inside the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-neighbourhood-card&category=plugin)

Then click **Install** and restart Home Assistant.

Or manually:

1. Go to **Settings → Marketplace → Add from link**
2. Paste `https://github.com/juju35/ha-neighbourhood-card`
3. Select **Dashboard** and click **Add**
4. Click **Install** (resource URL: `/local/community/ha-neighbourhood-card/neighbourhood-card.js`)

### Manual

1. Download `neighbourhood-card.js` and the `neighbourhood-card.i18n.*.js` translation files from the [latest release](https://github.com/juju35/ha-neighbourhood-card/releases/latest)
2. Copy them all to `/config/www/`
3. Go to **Settings → Dashboards → ⋮ → Resources** → Add `/local/neighbourhood-card.js` as **JavaScript Module**
4. Clear your browser cache and refresh
<!-- ha-marketplace:exclude-end -->

## Configuration

### Visual editor

Both cards have a visual editor. The options marked **YAML only** below are written in the code editor.

### Minimal

```yaml
type: custom:neighbourhood-card
```

### Full example

```yaml
type: custom:neighbourhood-card
layout: feed
radius_km: 2.5
items:
  - title: Maple Avenue closed
    category: roadworks
    distance_km: 0.5
    date: Tue–Thu
    detail: Water main repair
  - title: Corner Bookshop
    category: shops
    distance_km: 0.9
    date: Open now
    detail: Independent books
  - title: Night Market
    category: events
    distance_km: 1.6
    date: Fri 18:00
    detail: Canal promenade
```

### Options reference

| Option | Card | Default | Description |
|---|---|---|---|
| `title` | both | `Neighbourhood` | Title of the card |
| `layout` | both | `feed` | `feed`, `radar` or `calendar` |
| `radius_km` | both | `2` | Radius around home, in kilometres |
| `items` | both | — | **YAML only.** What to show (see below) |
| `illustration` | both | `true` | The illustrated header; `false` for a classic header with a round icon |
| `animations` | both | `true` | The posters of the board flutter under their pin, and the lamp of the barrier blinks while there are roadworks. `false` stops everything that moves in this card, as the reduced motion setting of the system does for all of them |
| `illustration_theme` | both | `auto` | `auto` (night with a dark theme, day with a light theme), `day` or `night` |
| `zoom` | mini | `true` | Detail button at the top right: unfolds the full card and back (`false` removes it) |

### Keys of an item (`items`)

| Key | Default | Description |
|---|---|---|
| `title` | — | Title |
| `category` | `notices` | `notices`, `shops`, `roadworks` or `events` |
| `distance_km` | — | Distance; without it, the item is always shown |
| `date`, `detail` | — | Shown as written |

## Screenshots

### Animations

The posters flutter under their pin, the lamp blinks while there are roadworks:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-neighbourhood-card/main/screenshots/posters.gif" alt="the posters flutter under their pin, the lamp blinks while there are roadworks, light" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-neighbourhood-card/main/screenshots/posters-dark.gif" alt="the posters flutter under their pin, the lamp blinks while there are roadworks, dark" width="380"> |

### Neighbourhood

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-neighbourhood-card/main/screenshots/feed.png" alt="Neighbourhood, feed, light" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-neighbourhood-card/main/screenshots/feed-dark.png" alt="Neighbourhood, feed, dark" width="380"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-neighbourhood-card/main/screenshots/radar.png" alt="Neighbourhood, radar, light" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-neighbourhood-card/main/screenshots/radar-dark.png" alt="Neighbourhood, radar, dark" width="380"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-neighbourhood-card/main/screenshots/calendar.png" alt="Neighbourhood, dates, light" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-neighbourhood-card/main/screenshots/calendar-dark.png" alt="Neighbourhood, dates, dark" width="380"> |

### Neighbourhood Mini

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-neighbourhood-card/main/screenshots/mini.png" alt="Neighbourhood Mini, light" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-neighbourhood-card/main/screenshots/mini-dark.png" alt="Neighbourhood Mini, dark" width="380"> |

## How it works

The items are sorted by distance, and those without one come last.

The card is redrawn only when something it shows has changed: the other updates of Home Assistant cost nothing, and the page never scrolls by itself.

## Development

```bash
npm ci
npm run build
npm run check
npm test
```

The screenshots are rendered by the **Screenshots** workflow (`npm run screenshots`): do not commit them by hand.

### Releasing

1. Bump `version` in `package.json` and run `npm install` for `package-lock.json`
2. Add a `## <version> - <date>` section at the top of [CHANGELOG.md](https://github.com/juju35/ha-neighbourhood-card/blob/main/CHANGELOG.md)
3. Merge to `main`, then run the **Release** workflow by hand (`gh workflow run release.yml`)

## Translations

The cards follow the language of Home Assistant. Currently supported:

| Language | Code |
|---|---|
| Français | `fr` |
| English | `en` |
| Deutsch | `de` |
| Español | `es` |
| Српски (Serbian, Cyrillic) | `sr` |
| Srpski (Serbian, Latin) | `sr-Latn` |
| Italiano | `it` |
| Nederlands | `nl` |
| Português (Portugal) | `pt` |
| Polski | `pl` |
| Română | `ro` |
| Dansk | `da` |
| Svenska | `sv` |
| Български | `bg` |
| Русский | `ru` |
| Українська | `uk` |
| Magyar | `hu` |
| Slovenčina | `sk` |
| Čeština | `cs` |
| Slovenščina | `sl` |
| Latviešu | `lv` |
| Ελληνικά | `el` |

Contributions for additional languages are welcome!

## License

[MIT](https://github.com/juju35/ha-neighbourhood-card/blob/main/LICENSE)

## Support

If you find this project useful, you can support its development:

<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="50"></a>
