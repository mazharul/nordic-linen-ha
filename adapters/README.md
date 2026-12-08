# Inverter & Battery Adapters

Drop the preset matching your solar inverter & home battery into
`packages/energy_adapter.yaml` and replace the source entity IDs at the top.

Every Solar, Battery, and Energy view speaks only to the canonical `sensor.nl_*`
contract, so swapping hardware never requires editing dashboard YAML.

| Preset | Best For |
|---|---|
| `foxess.yaml` | FoxESS Cloud / Modbus (split charge/discharge, kW native) |
| `generic_signed.yaml` | Tesla Powerwall, Sungrow, Fronius, GoodWe, SMA (single `+/-` battery & grid power sensors, supports W or kW) |
| `generic_split.yaml` | Enphase, SolarEdge, Sigenergy, Solax (separate charge/discharge and import/export sensors) |

## Canonical Sensor Contract

| Canonical Entity | Unit | Semantics |
|---|---|---|
| `sensor.nl_solar_power` | `kW` | Instantaneous PV generation (`>= 0`) |
| `sensor.nl_home_load_power` | `kW` | Instantaneous total house load (`>= 0`) |
| `sensor.nl_grid_import_power` | `kW` | Power drawn from grid (`>= 0`) |
| `sensor.nl_grid_export_power` | `kW` | Power exported to grid (`>= 0`) |
| `sensor.nl_battery_soc` | `%` | Battery state of charge (`0–100`) |
| `sensor.nl_battery_charge_power` | `kW` | Power charging into battery (`>= 0`) |
| `sensor.nl_battery_discharge_power` | `kW` | Power discharging from battery (`>= 0`) |
| `sensor.nl_battery_voltage` | `V` | Pack DC voltage (optional) |
| `sensor.nl_battery_current` | `A` | Pack DC current (optional) |
| `sensor.nl_battery_temperature` | `°C` | Pack cell temperature (optional) |
| `sensor.nl_battery_soh` | `%` | State of health (`100` fallback if unsupported) |
| `sensor.nl_battery_capacity` | `kWh` | Usable nameplate battery capacity |
| `sensor.nl_battery_throughput` | `kWh` | Lifetime battery energy throughput |
| `sensor.nl_battery_work_mode` | text | Normalized mode (`SelfUse`, `Backup`, `ForceCharge`, etc.) |
