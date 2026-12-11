import { describe, expect, it } from "vitest";
import {
  africaAt,
  countryAt,
  growth,
  cagr,
  ranking,
  urbanShare,
  observations,
  countries,
} from "@/lib/demographics";
import geo from "@/data/africa-geo.json";

describe("Research data integrity", () => {
  it("covers 54 countries and 26 years without duplicate country-years", () => {
    expect(countries).toHaveLength(54);
    expect(observations).toHaveLength(1404);
    expect(new Set(observations.map((r) => `${r.ISO3_Code}-${r.year}`)).size).toBe(1404);
    expect(new Set(observations.map((r) => r.year)).size).toBe(26);
  });
  it("preserves Africa population endpoints", () => {
    expect((africaAt(2000)?.wup_population_total ?? 0) / 1e6).toBeCloseTo(829.38, 2);
    expect((africaAt(2025)?.wup_population_total ?? 0) / 1e6).toBeCloseTo(1548.04, 2);
  });
  it("matches Africa population growth of 86.65 percent", () => {
    expect(
      growth(africaAt(2000)?.wup_population_total ?? 1, africaAt(2025)?.wup_population_total ?? 0),
    ).toBeCloseTo(86.65, 2);
  });
  it("matches urban growth of 108.86 percent without double-counting components", () => {
    expect(
      growth(africaAt(2000)?.wup_urban_population ?? 1, africaAt(2025)?.wup_urban_population ?? 0),
    ).toBeCloseTo(108.86, 2);
  });
  it("matches rural growth of 44.91 percent", () => {
    expect(
      growth(africaAt(2000)?.wup_rural_population ?? 1, africaAt(2025)?.wup_rural_population ?? 0),
    ).toBeCloseTo(44.91, 2);
  });
  it("matches weighted Africa urban shares of 65.27 and 73.03 percent", () => {
    const start = africaAt(2000);
    const end = africaAt(2025);
    if (!start || !end) throw new Error("Missing continental endpoints");
    expect((start.wup_urban_population / start.wup_population_total) * 100).toBeCloseTo(65.27, 2);
    expect((end.wup_urban_population / end.wup_population_total) * 100).toBeCloseTo(73.03, 2);
  });
  it("preserves Gabon population endpoints", () => {
    expect(countryAt("GAB", 2000)?.wup_total_persons).toBe(1275572);
    expect(countryAt("GAB", 2025)?.wup_total_persons).toBe(2593130);
  });
  it("matches Gabon population growth of 103.29 percent", () => {
    expect(growth(1275572, 2593130)).toBeCloseTo(103.29, 2);
  });
  it("matches Gabon CAGR of 2.88 percent", () => {
    expect(cagr(1275572, 2593130)).toBeCloseTo(2.88, 2);
  });
  it("matches Gabon WUP urban share endpoints", () => {
    const start = countryAt("GAB", 2000);
    const end = countryAt("GAB", 2025);
    if (!start || !end) throw new Error("Missing Gabon endpoints");
    expect(urbanShare(start)).toBeCloseTo(78.21, 2);
    expect(urbanShare(end)).toBeCloseTo(83.59, 2);
  });
  it("ranks Gabon 15th for population growth", () => {
    expect(ranking("GAB", "population_growth_percent")).toBe(15);
  });
  it("ranks Gabon 10th for 2025 urban share", () => {
    expect(ranking("GAB", "urban_share_wup_2025")).toBe(10);
  });
  it("ranks Gabon 33rd for urban share gain", () => {
    expect(ranking("GAB", "urban_share_change_wup_pp")).toBe(33);
  });
  it("keeps WDI Gabon urban share at 92.09 percent separately from WUP", () => {
    const row = countryAt("GAB", 2025);
    if (!row) throw new Error("Missing Gabon");
    expect(row.wdi_urban_population_percent).toBeCloseTo(92.09, 2);
    expect(row.wdi_urban_population_percent).not.toBeCloseTo(urbanShare(row), 2);
  });
  it("represents all 54 study countries on the map", () => {
    const mapped = new Set(geo.features.map((f) => f.properties.iso));
    expect(countries.filter((c) => !mapped.has(c.ISO3_Code))).toEqual([]);
  });
});
