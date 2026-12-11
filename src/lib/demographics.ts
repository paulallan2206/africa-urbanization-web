import observations from "@/data/observations.json";
import annual from "@/data/annual.json";
import countries from "@/data/countries.json";

export { observations, annual, countries };
export type Observation = (typeof observations)[number];
export type Country = (typeof countries)[number];
export type Metric = "population" | "urban" | "growth";
export const years = Array.from({ length: 26 }, (_, i) => 2000 + i);
export const growth = (start: number, end: number) => (end / start - 1) * 100;
export const cagr = (start: number, end: number, periods = 25) =>
  ((end / start) ** (1 / periods) - 1) * 100;
export const urbanShare = (row: Observation) =>
  ((row.wup_cities_persons + row.wup_towns_persons) / row.wup_total_persons) * 100;
export const countryAt = (iso: string, year: number) =>
  observations.find((r) => r.ISO3_Code === iso && r.year === year);
export const africaAt = (year: number) => annual.find((r) => r.year === year);
export function metricValue(row: Observation, metric: Metric) {
  if (metric === "urban") return urbanShare(row);
  if (metric === "growth") {
    const start = countryAt(row.ISO3_Code, 2000);
    return start ? growth(start.wup_total_persons, row.wup_total_persons) : 0;
  }
  return row.wup_total_persons;
}
export function ranking(
  iso: string,
  key: "population_growth_percent" | "urban_share_wup_2025" | "urban_share_change_wup_pp",
) {
  const country = countries.find((c) => c.ISO3_Code === iso);
  return country ? 1 + countries.filter((c) => c[key] > country[key]).length : undefined;
}
export const number = (value: number, decimals = 2) =>
  value.toLocaleString("en-US", {
    maximumFractionDigits: decimals,
    minimumFractionDigits: decimals,
  });
export const compact = (value: number) =>
  value >= 1e9
    ? `${number(value / 1e9)}B`
    : value >= 1e6
      ? `${number(value / 1e6)}M`
      : `${number(value / 1e3)}K`;
export function downloadCsv(rows: Record<string, string | number | null>[], filename: string) {
  const first = rows[0];
  if (!first) return;
  const keys = Object.keys(first);
  const escape = (value: string | number | null | undefined) =>
    `"${String(value ?? "").replaceAll('"', '""')}"`;
  const csv = [
    keys.join(","),
    ...rows.map((row) => keys.map((k) => escape(row[k])).join(",")),
  ].join("\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
