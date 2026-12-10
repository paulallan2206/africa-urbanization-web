# Repository audit

Snapshot: `5955c7de0b812205216229e78c4a3f53d4c79f97`

54 countries × 26 years = 1,404 unique country-year rows. Population fields in the integrated CSV are persons; raw WUP is thousands. All numeric integrated indicators are present. Missing ISO2 annotations are not missing population observations.

## CSV inventory

### data/metadata/african_countries_inventory.csv

54 rows. Columns: `country`, `iso3`, `region`, `income_level`

### data/metadata/integrated_data_quality_report.csv

8 rows. Columns: `controle`, `resultat`, `statut`

### data/metadata/world_bank_consistency_report.csv

1,404 rows. Columns: `iso3`, `year`, `SP.POP.TOTL`, `SP.URB.TOTL`, `SP.URB.TOTL.IN.ZS`, `SP.RUR.TOTL`, `urban_rural_sum`, `population_gap`, `urban_share_calculated`, `urban_share_gap`

### data/metadata/world_bank_coverage_report.csv

4 rows. Columns: `indicator_code`, `observations_received`, `countries_with_data`, `expected_countries`, `countries_missing`, `years_covered`, `missing_values`, `coverage_percent`, `status`

### data/metadata/world_bank_indicator_inventory.csv

4 rows. Columns: `code`, `requested_name`, `official_name`, `unit`, `source`, `source_note`, `source_organization`

### data/metadata/world_bank_missing_observations.csv

Empty missing-observations file: no missing records reported.

### data/metadata/world_bank_preliminary_quality_report.csv

4 rows. Columns: `indicator`, `missing_values`, `zero_values`, `negative_values`, `minimum`, `maximum`

### data/metadata/wup_quality_report.csv

9 rows. Columns: `controle`, `resultat`, `statut`

### data/metadata/wup_wdi_discrepancies_by_country.csv

54 rows. Columns: `ISO3_Code`, `Location`, `observations`, `observations_with_gap`, `max_gap_persons`, `mean_gap_persons`, `max_gap_percent`

### data/metadata/wup_wdi_population_comparison.csv

1,404 rows. Columns: `ISO3_Code`, `Location`, `year`, `wup_total_persons`, `wdi_population_total_persons`, `difference_persons`, `absolute_difference`, `difference_percent`

### data/processed/africa_urbanization_integrated_2000_2025.csv

1,404 rows. Columns: `ISO3_Code`, `Location`, `ISO2_Code`, `year`, `wup_cities_persons`, `wup_cities_and_towns_persons`, `wup_rural_persons`, `wup_total_persons`, `wup_towns_persons`, `wdi_population_total_persons`, `wdi_rural_population_persons`, `wdi_urban_population_persons`, `wdi_urban_population_percent`

### data/processed/world_bank_africa_2000_2025.csv

5,616 rows. Columns: `ISO3_Code`, `country_name`, `year`, `indicator_code`, `indicator_name`, `value`

### data/processed/wup_africa_2000_2025.csv

7,020 rows. Columns: `Index`, `Location`, `Notes`, `LocID`, `ISO3_Code`, `ISO2_Code`, `SDMX_Code`, `LocType`, `LocTypeName`, `ParentID`, `year`, `category`, `population_thousands`

### outputs/tables/annual_population_urbanization_summary.csv

26 rows. Columns: `year`, `wup_population_total`, `wup_urban_population`, `wup_rural_population`, `wup_cities_population`, `wup_towns_population`, `wdi_population_total`, `wdi_urban_population`, `wdi_rural_population`, `wdi_urban_population_percent`, `wup_total_check`

### outputs/tables/country_demographic_summary.csv

54 rows. Columns: `ISO3_Code`, `Location`, `population_2000`, `population_2025`, `urban_share_wup_2000`, `urban_share_wup_2025`, `urban_share_wdi_2025`, `population_growth_absolute`, `population_growth_percent`, `population_cagr_percent`, `urban_share_change_wup_pp`

### outputs/tables/final_key_indicators_summary.csv

4 rows. Columns: `Zone`, `Indicateur`, `Valeur_2000`, `Valeur_2025`, `Evolution`, `Unite`

### outputs/tables/top10_population_growth.csv

10 rows. Columns: `ISO3_Code`, `Location`, `population_growth_percent`, `population_cagr_percent`

### outputs/tables/top10_urban_share_2025.csv

10 rows. Columns: `ISO3_Code`, `Location`, `urban_share_wup_2025`

### outputs/tables/top10_urban_share_progression.csv

10 rows. Columns: `ISO3_Code`, `Location`, `urban_share_wup_2000`, `urban_share_wup_2025`, `urban_share_change_wup_pp`

## Other resources

WUP raw XLSX: Rural, Towns, Cities, Cities and Towns, Total sheets; values in thousands. Four WDI raw JSONs: API pagination metadata plus indicator/country/date/value records. WUP source JSON documents source, units, license and retrieval date. Five notebooks document discovery, preparation, EDA, visualization and report generation. Seven PNG figures, two Markdown reports and one PDF report are available.

## Definitions and validation

Use the existing Cities and Towns aggregate for continent trends, matching the analytical report. Country WUP urban share uses Cities + Towns, matching country_demographic_summary; tiny one-person source rounding differences are preserved, not corrected. Do not add the aggregate to its components. Population CAGR = ((end/start)^(1/25)-1)×100. Rankings use descending minimum-rank ties. WDI uses national urban definitions, not the WUP degree-of-urbanization classification.

All stated Africa and Gabon reference findings match the dataset when rounded as in the brief. WDI 2025 Gabon urban share is 92.087667%, displayed separately. No claims about causal migration mechanisms are made.

## Architecture

Five leaf routes share a navigation shell. Bundled JSON is directly derived from CSV at the pinned repository snapshot; no backend is needed. Pure selectors power charts, map, tables and exports. Geography is a separate cartographic source, never an indicator source.