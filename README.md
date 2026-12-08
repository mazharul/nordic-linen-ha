# Nordic Linen for Home Assistant

[![hacs_badge](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://github.com/hacs/integration)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![GitHub Release](https://img.shields.io/github/v/release/mazharul/nordic-linen-ha)](https://github.com/mazharul/nordic-linen-ha/releases)

A warm, tactile **Day & Night Home Assistant theme**, **modular 11-view wall-tablet dashboard** with state-driven animated SVG icons, **hardware-agnostic solar & battery adapters**, and **one-click Home Assistant Automation Blueprints**.

Everything is cleanly decoupled so you can adopt **just the theme**, **just a single automation blueprint**, **just a few dashboard views**, or the **complete tablet experience**.

---

## Dashboard Preview

### Adaptive Day & Night Home Panel

| Nordic Linen Light (Day) | Nordic Linen Dark (Night) |
| :---: | :---: |
| ![Nordic Linen Home — Light Mode](docs/screenshots/home-light.png) | ![Nordic Linen Home — Dark Mode](docs/screenshots/home-dark.png) |

### Energy, Battery & Multi-Zone Climate Views

| Solar & Power Flow (Light) | Home Battery & Arbitrage (Dark) |
| :---: | :---: |
| ![Solar & Live Power Flow](docs/screenshots/solar-light.png) | ![Home Battery Telemetry](docs/screenshots/battery-dark.png) |

![Multi-Zone Ducted Climate Control](docs/screenshots/climate-light.png)

---

## Pick What You Want

| Module | What you get | Install time |
|---|---|---|
| **Theme Only** | Standalone `nordic-linen` Light, Dark, and sunrise/sunset Auto theme (`themes/nordic_linen.yaml`) | ~30 sec (HACS) |
| **Automation Blueprints** | 5 UI-configurable blueprints with entity pickers (tablet battery care, solar EV surplus, super off-peak EV + battery lock, bin night, weather warnings) | ~1 min (1-click badge) |
| **Energy Adapters** | Drop-in `sensor.nl_*` contract so Solar & Battery views work with FoxESS, Tesla Powerwall, Sungrow, Fronius, GoodWe, Enphase, SolarEdge, Sigenergy, SolaX, and more | ~2 min |
| **Full Tablet Dashboard** | Modular 11-view Lovelace YAML dashboard (`!include views/*.yaml`) — comment out any view you don't need | ~10 min |

---

## One-Click Automation Blueprints

Click any badge below to import directly into your Home Assistant instance (no YAML editing required):

| Blueprint | What it does | Import |
|---|---|---|
| **Wall Tablet Smart Charging** | 20–80% smart-plug battery care cycle with Android Doze sleep watchdog + max-charge failsafe | [![Open your Home Assistant instance and show the blueprint import dialog.](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2Fmazharul%2Fnordic-linen-ha%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fnordic_linen%2Ftablet_smart_charging.yaml) |
| **Solar Surplus EV Charging** | Dynamically scales EV charging amps from excess solar with zero grid import and home-battery priority | [![Open your Home Assistant instance and show the blueprint import dialog.](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2Fmazharul%2Fnordic-linen-ha%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fnordic_linen%2Fsolar_ev_surplus_charging.yaml) |
| **Super Off-Peak EV Charge + Battery Lock** | Charges EV during cheap overnight tariff while locking your home battery in Backup mode so it won't drain into the car | [![Open your Home Assistant instance and show the blueprint import dialog.](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2Fmazharul%2Fnordic-linen-ha%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fnordic_linen%2Fsuper_off_peak_ev_charge.yaml) |
| **Bin Night Reminder** | Weekly + fortnightly alternating bin night reminder with configurable evening time & mobile notifications | [![Open your Home Assistant instance and show the blueprint import dialog.](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2Fmazharul%2Fnordic-linen-ha%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fnordic_linen%2Fbin_night_reminder.yaml) |
| **Weather Warning Alert (BOM)** | Instant severe weather warning alert + morning digest reminder | [![Open your Home Assistant instance and show the blueprint import dialog.](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2Fmazharul%2Fnordic-linen-ha%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fnordic_linen%2Fbom_weather_warning_alert.yaml) |

---

## Works With Your Inverter & Battery

All energy cards across Home, Solar, and Battery views read from a single hardware-agnostic contract (`sensor.nl_*`). Pick the adapter preset that matches your hardware and copy it to `/config/packages/energy_adapter.yaml`:

| Preset File | Supported Hardware | Notes |
|---|---|---|
| [`adapters/foxess.yaml`](adapters/foxess.yaml) | FoxESS (Modbus / Cloud) | Direct mapping for FoxESS inverters & batteries |
| [`adapters/generic_signed.yaml`](adapters/generic_signed.yaml) | Tesla Powerwall, Sungrow, Fronius, GoodWe, Victron | Auto W→kW conversion & signed power splitting (+/-) |
| [`adapters/generic_split.yaml`](adapters/generic_split.yaml) | Enphase, SolarEdge, Sigenergy, SolaX, Huawei | Auto W→kW conversion for separate import/export & charge/discharge sensors |

See [`adapters/README.md`](adapters/README.md) for the full `sensor.nl_*` specification.

---

## Modular Dashboard Views

`dashboards/ui-tablet.yaml` is a lightweight 16-line manifest. Enable or disable any room/domain by commenting out a single `!include` line:

1. `01_home.yaml` — Hero weather + hourly forecast, animated SVG status cards (Climate, Solar, Battery, EV, Vacuum, Bins, Cameras, Media), quick pills
2. `02_climate.yaml` — Multi-zone ducted AC control, smart night AC & solar pre-cooling controls
3. `03_vacuum.yaml` — Robot vacuum room shortcuts, mop/dock status, maintenance wear bars
4. `04_car.yaml` — EV studio card, SoC/range, climate/lock/sentry controls, solar surplus & off-peak charging
5. `05_cameras.yaml` — Live security camera grid + motion/doorbell overview
6. `06_media.yaml` — Local photo frame widget, living room TV, media stack links
7. `07_doorbell.yaml` — Full-screen doorbell live view & quick controls
8. `08_doorbell_history.yaml` — Visitor snapshot gallery (`www/doorbell-gallery.js`)
9. `09_solar.yaml` — Live solar/grid/load power flow + 24h ApexCharts production & consumption graphs
10. `10_battery.yaml` — Home battery SoC gauge, charge/discharge telemetry, health/temp, scheduler controls
11. `11_energy_insights.yaml` — Daily/monthly tariff cost breakdown, savings tracker, and projections

---

## Quick Start

- **Full step-by-step setup guide:** [`docs/INSTALLATION.md`](docs/INSTALLATION.md)
- **Complete entity placeholder map (all 11 views):** [`docs/ENTITY_MAP.md`](docs/ENTITY_MAP.md)

### Required HACS Frontend Cards (for Full Dashboard)

- [`button-card`](https://github.com/custom-cards/button-card)
- [`card-mod`](https://github.com/thomasloven/lovelace-card-mod)
- [`apexcharts-card`](https://github.com/RomRider/apexcharts-card)
- [`mushroom`](https://github.com/piitaya/lovelace-mushroom)
- [`layout-card`](https://github.com/thomasloven/lovelace-layout-card)

---

## Repository Layout

```text
├── hacs.json                              # HACS Theme repository metadata
├── themes/nordic_linen.yaml               # Standalone Day / Night / Auto theme
├── packages/
│   ├── theme_switcher.yaml                # Drop-in sunrise/sunset Auto theme switcher
│   └── energy_adapter.example.yaml        # Starter hardware-agnostic energy adapter
├── adapters/                              # Brand presets (FoxESS, Powerwall/Sungrow, Enphase/SolarEdge)
├── blueprints/automation/nordic_linen/    # 5 UI-configurable HA Automation Blueprints
├── dashboards/
│   ├── ui-tablet.yaml                     # Modular 16-line dashboard manifest
│   └── views/01_home.yaml .. 11_*.yaml    # 11 self-contained Lovelace views
├── www/                                   # Fonts loader, doorbell gallery card, EV placeholder SVG
└── docs/                                  # Installation guide & auto-generated Entity Map
```

---

## License

MIT — see [`LICENSE`](LICENSE).
