# Entity Reference Map

Every view in `dashboards/views/` is self-contained. Use this map to see which
entities each view expects and replace placeholders with your own Home Assistant
entity IDs.

- **Canonical Energy Sensors (`sensor.nl_*`)** are provided automatically once you
  install one preset from `adapters/` into `/config/packages/energy_adapter.yaml`.
- **All other entities** can be search-and-replaced per view, or you can comment out
  any `!include views/<view>.yaml` line in `dashboards/ui-tablet.yaml` to hide a view.

## `01_home.yaml` (53 entities)

**Canonical Energy Adapter Entities** *(auto-populated by `adapters/`)*:

- `sensor.nl_battery_charge_power`
- `sensor.nl_battery_discharge_power`
- `sensor.nl_battery_soc`
- `sensor.nl_grid_export_power`
- `sensor.nl_grid_import_power`
- `sensor.nl_home_load_power`
- `sensor.nl_solar_power`

**Dashboard Entities** *(customize or remove to match your home)*:

- `binary_sensor.bom_weather_warning_active`
- `binary_sensor.front_door_ding`
- `binary_sensor.front_door_motion`
- `binary_sensor.inverter_scheduler_enabled`
- `binary_sensor.qrevo_l_pro_dock_dirty_water_box`
- `binary_sensor.qrevo_l_pro_dock_mop_drying`
- `binary_sensor.qrevo_l_pro_water_shortage`
- `button.living_room_qrevo_l_pro_deep`
- `button.living_room_qrevo_l_pro_full_downstairs`
- `button.living_room_qrevo_l_pro_guest_bedroom`
- `button.living_room_qrevo_l_pro_kitchen_and_living`
- `climate.home`
- `climate.my_ev_climate`
- `cover.garage_door`
- `input_boolean.kids_internet_cutoff`
- `input_boolean.solar_precooling_active`
- `input_boolean.tesla_night_charge_super_off_peak`
- `input_select.tablet_theme`
- `media_player.living_room_android_tv`
- `person.home_owner`
- `script.cycle_tablet_theme`
- `select.inverter_work_mode`
- `sensor.bin_collection_next`
- `sensor.doorbell_snapshots`
- `sensor.energy_monthly_insights`
- `sensor.front_door_battery`
- `sensor.home_weather_fire_danger_0`
- `sensor.home_weather_rain_chance_0`
- `sensor.home_weather_temp`
- `sensor.home_weather_temp_max_0`
- `sensor.home_weather_temp_min_0`
- `sensor.home_weather_uv_category_0`
- `sensor.home_weather_uv_max_index_0`
- `sensor.home_weather_warnings`
- `sensor.my_ev_battery_last_known`
- `sensor.my_ev_battery_level`
- `sensor.my_ev_battery_range`
- `sensor.my_ev_range_last_known`
- `sensor.qrevo_l_pro_battery`
- `sensor.wall_tablet_battery`
- `sensor.wall_tablet_battery_last_known`
- `sensor.weather_hourly_forecast`
- `switch.my_ev_charge`
- `switch.tablet_wall_plug`
- `vacuum.qrevo_l_pro`
- `weather.home`

## `02_climate.yaml` (20 entities)

**Dashboard Entities** *(customize or remove to match your home)*:

- `climate.bed_2_activity_bed_2_activity`
- `climate.beds_1_3_4_beds_1_3_4`
- `climate.guest_bed_guest_bed`
- `climate.home`
- `climate.kitchen_living_kitchen_living`
- `cover.bed_2_activity_bed_2_activity_zone_position`
- `cover.beds_1_3_4_beds_1_3_4_zone_position`
- `cover.guest_bed_guest_bed_zone_position`
- `cover.kitchen_living_kitchen_living_zone_position`
- `input_boolean.ac_peak_battery_guard`
- `input_boolean.night_ac_beds_1_3_4`
- `input_boolean.night_ac_guest_bed`
- `input_boolean.smart_night_ac_enabled`
- `input_boolean.smart_night_ac_paused`
- `input_number.night_ac_off_temp`
- `input_number.night_ac_on_temp`
- `switch.home_away_mode`
- `switch.home_continuous_fan`
- `switch.home_quiet_mode`
- `switch.home_turbo_mode`

## `03_vacuum.yaml` (28 entities)

**Dashboard Entities** *(customize or remove to match your home)*:

- `binary_sensor.qrevo_l_pro_charging`
- `binary_sensor.qrevo_l_pro_dock_dirty_water_box`
- `binary_sensor.qrevo_l_pro_dock_mop_drying`
- `binary_sensor.qrevo_l_pro_water_shortage`
- `button.living_room_qrevo_l_pro_deep`
- `button.living_room_qrevo_l_pro_full_downstairs`
- `button.living_room_qrevo_l_pro_guest_bedroom`
- `button.living_room_qrevo_l_pro_kitchen_and_living`
- `button.living_room_qrevo_l_pro_kitchen_vac_then_mop`
- `button.living_room_qrevo_l_pro_vac_followed_by_mop`
- `input_select.vacuum_map_view`
- `select.living_room_qrevo_l_pro_cleaning_mode`
- `select.qrevo_l_pro_mop_intensity`
- `sensor.qrevo_l_pro_battery`
- `sensor.qrevo_l_pro_cleaning_area`
- `sensor.qrevo_l_pro_cleaning_time`
- `sensor.qrevo_l_pro_current_room`
- `sensor.qrevo_l_pro_dock_mop_drying_remaining_time`
- `sensor.qrevo_l_pro_filter_time_left`
- `sensor.qrevo_l_pro_main_brush_time_left`
- `sensor.qrevo_l_pro_sensor_time_left`
- `sensor.qrevo_l_pro_side_brush_time_left`
- `sensor.qrevo_l_pro_total_cleaning_area`
- `sensor.qrevo_l_pro_total_cleaning_count`
- `switch.living_room_qrevo_l_pro_dock_dust_emptying`
- `switch.living_room_qrevo_l_pro_dock_mop_drying`
- `switch.living_room_qrevo_l_pro_dock_mop_washing`
- `vacuum.qrevo_l_pro`

## `04_car.yaml` (32 entities)

**Dashboard Entities** *(customize or remove to match your home)*:

- `binary_sensor.my_ev_charge_cable`
- `climate.my_ev_climate`
- `cover.garage_door`
- `cover.my_ev_boot`
- `cover.my_ev_charge_port_door`
- `cover.my_ev_froot`
- `cover.my_ev_windows`
- `device_tracker.my_ev_location`
- `input_boolean.tesla_night_charge_super_off_peak`
- `input_boolean.tesla_solar_excess_charging`
- `input_number.tesla_max_solar_amps`
- `lock.my_ev_lock`
- `number.my_ev_charge_limit`
- `sensor.home_outdoor_temperature`
- `sensor.my_ev_battery_last_known`
- `sensor.my_ev_battery_level`
- `sensor.my_ev_battery_range`
- `sensor.my_ev_charge_energy_added`
- `sensor.my_ev_charge_energy_added_last_known`
- `sensor.my_ev_charge_limit_last_known`
- `sensor.my_ev_charger_current`
- `sensor.my_ev_charger_power`
- `sensor.my_ev_inside_temp_last_known`
- `sensor.my_ev_inside_temperature`
- `sensor.my_ev_outside_temp_last_known`
- `sensor.my_ev_outside_temperature`
- `sensor.my_ev_range_last_known`
- `sensor.tesla_ideal_charge_amps`
- `sensor.tesla_solar_surplus_power`
- `switch.my_ev_charge`
- `switch.my_ev_defrost`
- `switch.my_ev_sentry_mode`

## `05_cameras.yaml` (10 entities)

**Dashboard Entities** *(customize or remove to match your home)*:

- `automation.ring_doorbell_cast_to_tv`
- `binary_sensor.front_door_ding`
- `binary_sensor.front_door_motion`
- `camera.front_door_live_view`
- `cover.garage_door`
- `number.front_door_volume`
- `sensor.doorbell_snapshots`
- `sensor.front_door_battery`
- `sensor.front_door_last_activity`
- `switch.front_door_motion_detection`

## `06_media.yaml` (2 entities)

**Dashboard Entities** *(customize or remove to match your home)*:

- `media_player.living_room_android_tv`
- `media_player.living_room_tv`

## `07_doorbell.yaml` (3 entities)

**Dashboard Entities** *(customize or remove to match your home)*:

- `automation.ring_doorbell_cast_to_tv`
- `camera.front_door_live_view`
- `cover.garage_door`

## `08_doorbell_history.yaml` (1 entities)

**Dashboard Entities** *(customize or remove to match your home)*:

- `sensor.doorbell_snapshots`

## `09_solar.yaml` (41 entities)

**Canonical Energy Adapter Entities** *(auto-populated by `adapters/`)*:

- `sensor.nl_battery_charge_power`
- `sensor.nl_battery_discharge_power`
- `sensor.nl_battery_soc`
- `sensor.nl_grid_export_power`
- `sensor.nl_grid_import_power`
- `sensor.nl_home_load_power`
- `sensor.nl_solar_power`

**Dashboard Entities** *(customize or remove to match your home)*:

- `binary_sensor.my_ev_charge_cable`
- `input_number.tariff_peak_rate`
- `input_number.tariff_solar_fit`
- `sensor.daily_battery_charge_energy_offpeak`
- `sensor.daily_battery_charge_energy_peak`
- `sensor.daily_battery_discharge_energy`
- `sensor.daily_energy_export`
- `sensor.daily_energy_import_offpeak`
- `sensor.daily_energy_import_peak`
- `sensor.daily_house_consumption`
- `sensor.daily_solar_production`
- `sensor.energy_active_tariff`
- `sensor.energy_bill_mtd`
- `sensor.energy_bill_projected_monthly`
- `sensor.energy_cost_today`
- `sensor.energy_monthly_savings`
- `sensor.energy_net_cost_14d`
- `sensor.energy_production_today`
- `sensor.energy_production_today_remaining`
- `sensor.energy_production_tomorrow`
- `sensor.monthly_battery_charge_energy_offpeak`
- `sensor.monthly_battery_charge_energy_peak`
- `sensor.monthly_battery_discharge_energy`
- `sensor.monthly_energy_export`
- `sensor.monthly_energy_import_offpeak`
- `sensor.monthly_energy_import_peak`
- `sensor.monthly_house_consumption`
- `sensor.monthly_solar_production`
- `sensor.my_ev_battery_last_known`
- `sensor.my_ev_battery_level`
- `sensor.my_ev_charger_power`
- `sensor.weather_forecast_rain_today`
- `sensor.weather_forecast_rain_tomorrow`
- `switch.my_ev_charge`

## `10_battery.yaml` (38 entities)

**Canonical Energy Adapter Entities** *(auto-populated by `adapters/`)*:

- `sensor.nl_battery_capacity`
- `sensor.nl_battery_charge_power`
- `sensor.nl_battery_current`
- `sensor.nl_battery_discharge_power`
- `sensor.nl_battery_soc`
- `sensor.nl_battery_soh`
- `sensor.nl_battery_temperature`
- `sensor.nl_battery_throughput`
- `sensor.nl_battery_voltage`
- `sensor.nl_battery_work_mode`

**Dashboard Entities** *(customize or remove to match your home)*:

- `binary_sensor.inverter_scheduler_enabled`
- `button.inverter_refresh_data`
- `input_boolean.smart_charge_use_dynamic_target`
- `input_boolean.smart_night_battery_charge`
- `input_number.home_daily_energy_target`
- `input_number.smart_charge_target_soc`
- `number.inverter_scheduler_min_soc`
- `number.inverter_scheduler_target_soc`
- `select.inverter_scheduler_work_mode`
- `select.inverter_work_mode`
- `sensor.daily_battery_charge_energy_offpeak`
- `sensor.daily_battery_charge_energy_peak`
- `sensor.daily_battery_discharge_energy`
- `sensor.energy_production_today`
- `sensor.energy_production_tomorrow`
- `sensor.house_daily_consumption_7d_average`
- `sensor.house_night_baseload_power`
- `sensor.monthly_battery_charge_energy_offpeak`
- `sensor.monthly_battery_charge_energy_peak`
- `sensor.monthly_battery_discharge_energy`
- `sensor.smart_charge_net_savings`
- `sensor.smart_charge_night_cost`
- `sensor.smart_charge_night_energy`
- `sensor.smart_charge_status_verdict`
- `sensor.weather_forecast_rain_today`
- `sensor.weather_forecast_rain_tomorrow`
- `time.inverter_scheduler_end_time`
- `time.inverter_scheduler_start_time`

## `11_energy_insights.yaml` (2 entities)

**Dashboard Entities** *(customize or remove to match your home)*:

- `script.energy_refresh_insights`
- `sensor.energy_monthly_insights`
