import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  ComparisonChart,
  ExportButton,
  PageHeading,
  PanelHeading,
  SourceNote,
  YearSelect,
} from "@/components/dashboard-parts";
import { Button } from "@/components/ui/button";
import { countries, countryAt, downloadCsv, growth, number, urbanShare } from "@/lib/demographics";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/comparison")({
  head: () =>
    pageHead(
      "Country Comparison",
      "Compare population growth and urbanization across African countries using consistent UN WUP 2025 indicators.",
    ),
  component: Comparison,
});
function Comparison() {
  const [selected, setSelected] = useState(["GAB", "NGA", "CMR"]);
  const [year, setYear] = useState(2025);
  const [metric, setMetric] = useState<"population" | "urban" | "index">("index");
  const [query, setQuery] = useState("");
  const rows = selected.flatMap((iso) => {
    const row = countryAt(iso, year);
    return row ? [row] : [];
  });
  return (
    <div className="page-content">
      <PageHeading
        eyebrow="DEMOGRAPHICS, SIDE BY SIDE"
        title="Country Comparison"
        description="Put national trajectories into a shared continental context."
      >
        <YearSelect value={year} onChange={setYear} />
        <ExportButton onClick={() => downloadCsv(rows, `country-comparison-${year}.csv`)} />
      </PageHeading>
      <section className="comparison-selection">
        <PanelHeading
          title="Selected countries"
          subtitle={`${selected.length} selected · up to 5 countries`}
        />
        <input
          className="country-search"
          aria-label="Filter country choices"
          placeholder="Find a country…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="country-choices">
          {countries
            .filter((c) => c.Location.toLowerCase().includes(query.toLowerCase()))
            .sort((a, b) => a.Location.localeCompare(b.Location))
            .map((c) => (
              <label
                key={c.ISO3_Code}
                className={selected.includes(c.ISO3_Code) ? "choice-selected" : ""}
              >
                <input
                  type="checkbox"
                  checked={selected.includes(c.ISO3_Code)}
                  disabled={!selected.includes(c.ISO3_Code) && selected.length >= 5}
                  onChange={() =>
                    setSelected((s) =>
                      s.includes(c.ISO3_Code)
                        ? s.filter((i) => i !== c.ISO3_Code)
                        : [...s, c.ISO3_Code],
                    )
                  }
                />
                {c.Location}
              </label>
            ))}
        </div>
      </section>
      <section className="data-panel">
        <PanelHeading title="Comparative trajectories" subtitle={`2000–${year} · UN WUP 2025`} />
        <div className="segmented comparison-tabs">
          {(["index", "population", "urban"] as const).map((m) => (
            <Button
              key={m}
              variant="ghost"
              className={metric === m ? "segment-active" : ""}
              onClick={() => setMetric(m)}
            >
              {m === "index"
                ? "Population index"
                : m === "population"
                  ? "Population (millions)"
                  : "Urban share (%)"}
            </Button>
          ))}
        </div>
        {selected.length ? (
          <ComparisonChart isos={selected} year={year} metric={metric} />
        ) : (
          <div className="empty-state">No countries selected.</div>
        )}
        <SourceNote>
          {metric === "index"
            ? "Population index: 2000 = 100. Relative growth, not population size."
            : "Source: UN WUP 2025. WUP urban share = (Cities + Towns) / Total × 100."}
        </SourceNote>
      </section>
      <section className="data-panel comparison-table">
        <PanelHeading title="At a glance" subtitle={`Country indicators in ${year}`} />
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Country</th>
                <th>Population</th>
                <th>Growth since 2000</th>
                <th>WUP urban share</th>
                <th>WDI urban share · separate</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const start = countryAt(r.ISO3_Code, 2000);
                return (
                  <tr key={r.ISO3_Code}>
                    <td>
                      <strong>{r.Location}</strong>
                    </td>
                    <td>{number(r.wup_total_persons, 0)}</td>
                    <td>
                      {start ? number(growth(start.wup_total_persons, r.wup_total_persons)) : "—"}%
                    </td>
                    <td>{number(urbanShare(r))}%</td>
                    <td>{number(r.wdi_urban_population_percent)}%</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
