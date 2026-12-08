# Installation Guide — Nordic Linen for Home Assistant

Choose the installation track that matches what you want to use.

---

## Track 1: Theme Only (30 seconds via HACS)

1. Open **HACS → Frontend** (or **Themes**) in Home Assistant.
2. Click the **⋮** menu → **Custom repositories**.
3. Add `https://github.com/mazharul/nordic-linen-ha` with category **Theme** and click **Download**.
4. Ensure your `configuration.yaml` loads themes:
   ```yaml
   frontend:
     themes: !include_dir_merge_named themes
   ```
5. Reload themes (**Developer Tools → YAML → Themes**), then pick `nordic-linen`, `nordic-linen-light`, or `nordic-linen-dark` in your user profile.

### Optional: Auto Sunrise/Sunset Theme Sync Across All Devices

Copy [`packages/theme_switcher.yaml`](../packages/theme_switcher.yaml) into `/config/packages/theme_switcher.yaml` and enable packages in `configuration.yaml`:

```yaml
homeassistant:
  packages: !include_dir_named packages
```

This adds `input_select.tablet_theme`, `script.cycle_tablet_theme`, and automatic sunrise/sunset switching across every connected tablet, phone, and browser.

---

## Track 2: Automation Blueprints Only

Click any **Import Blueprint** badge in the main [`README.md`](../README.md), or manually copy any file from `blueprints/automation/nordic_linen/` into `/config/blueprints/automation/nordic_linen/`.

Then go to **Settings → Automations & Scenes → Blueprints**, choose a blueprint, and select your own entities in the UI picker.

---

## Track 3: Energy Adapter (Required for Solar & Battery Views)

1. Enable packages in `configuration.yaml`:
   ```yaml
   homeassistant:
     packages: !include_dir_named packages
   ```
2. Copy the preset closest to your inverter/battery into `/config/packages/energy_adapter.yaml`:
   - **FoxESS:** `adapters/foxess.yaml`
   - **Tesla Powerwall / Sungrow / Fronius / GoodWe / Victron:** `adapters/generic_signed.yaml`
   - **Enphase / SolarEdge / Sigenergy / SolaX:** `adapters/generic_split.yaml`
3. Replace the source entity IDs at the top of `/config/packages/energy_adapter.yaml` with your real inverter entities.
4. Reload **Template Entities** (or restart HA once if this is your first `packages:` directory) and confirm `sensor.nl_solar_power` and `sensor.nl_battery_soc` show live values.

---

## Track 4: Full Modular Tablet Dashboard

1. **Install required HACS frontend cards:**
   - `button-card`
   - `card-mod`
   - `apexcharts-card`
   - `mushroom`
   - `layout-card`
   - *(Optional, Australia only)* [`bremor/bureau_of_meteorology`](https://github.com/bremor/bureau_of_meteorology) via HACS for BOM weather & warning sensors.
2. **Copy frontend assets** from `www/` into `/config/www/` and register the JS resources under **Settings → Dashboards → Resources** (or in `configuration.yaml` under `lovelace.resources`):
   - `/local/organic-fonts.js` (JavaScript Module)
   - `/local/doorbell-gallery.js` (JavaScript Module — only needed if using `08_doorbell_history.yaml`)
3. **Copy the modular dashboard:**
   - Copy `dashboards/ui-tablet.yaml` and `dashboards/views/` into `/config/dashboards/`.
4. **Register the YAML dashboard** in `configuration.yaml`:
   ```yaml
   lovelace:
     dashboards:
       nordic-linen-tablet:
         mode: yaml
         title: Home Panel
         icon: mdi:tablet-dashboard
         show_in_sidebar: true
         filename: dashboards/ui-tablet.yaml
   ```
5. **Enable only the views you want:** Open `/config/dashboards/ui-tablet.yaml` and comment out any `!include views/*.yaml` line for devices you don't own (for example, `04_car.yaml` or `03_vacuum.yaml`).
6. **Map your entities:** Use [`docs/ENTITY_MAP.md`](ENTITY_MAP.md) to search-and-replace placeholder entities (`weather.home`, `person.home_owner`, `vacuum.qrevo_l_pro`, `climate.home`, etc.) in the views you keep.
7. Restart Home Assistant once to register the new dashboard, then edit individual views anytime with instant browser refresh!
