import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search, ArrowUpRight } from "lucide-react";
import { AfricaMap } from "@/components/africa-map";
import {
  CountryStats,
  ExportButton,
  PageHeading,
  PanelHeading,
  PopulationChart,
  SourceNote,
  YearSelect,
} from "@/components/dashboard-parts";
import {
  countries,
  countryAt,
  downloadCsv,
  metricValue,
  number,
  observations,
  type Metric,
} from "@/lib/demographics";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/explorer")({
  validateSearch: (search: Record<string, unknown>) => ({
    country:
      typeof search["country"] === "string" &&
      countries.some((c) => c.ISO3_Code === search["country"])
        ? search["country"]
        : "GAB",
  }),
  head: () =>
    pageHead(
      "Africa Explorer",
      "Explore an interactive map of all 54 African countries and their population and urbanization trends.",
    ),
  component: Explorer,
});
function Explorer() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [year, setYear] = useState(2025);
  const [metric, setMetric] = useState<Metric>("urban");
  const [query, setQuery] = useState("");
  const row = countryAt(search.country, year);
  const filtered = observations
    .filter((r) => r.year === year && r.Location.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => metricValue(b, metric) - metricValue(a, metric));
  const select = (iso: string) => navigate({ search: { country: iso }, replace: true });
  return (
    <div className="page-content">
      <PageHeading
        eyebrow="54 COUNTRIES. COUNTLESS PERSPECTIVES."
        title="Africa Explorer"
        description="Explore the demographic story behind each country."
      >
        <YearSelect value={year} onChange={setYear} />
        <ExportButton onClick={() => downloadCsv(filtered, `africa-countries-${year}.csv`)} />
      </PageHeading>
      <div className="explorer-grid">
        <section className="data-panel explorer-map">
          <PanelHeading title="Africa’s demographic landscape" subtitle={`UN WUP 2025 · ${year}`} />
          <div className="segmented">
            {(["urban", "population", "growth"] as const).map((m) => (
              <Button
                key={m}
                variant="ghost"
                className={metric === m ? "segment-active" : ""}
                onClick={() => setMetric(m)}
              >
                {m === "urban" ? "Urban share" : m === "population" ? "Population" : "Growth"}
              </Button>
            ))}
          </div>
          <AfricaMap year={year} metric={metric} selected={search.country} onSelect={select} />
          <SourceNote>
            Boundaries: Natural Earth via datasets/geo-countries. 54/54 study countries represented;
            boundaries imply no political endorsement.
          </SourceNote>
        </section>
        {row && (
          <section className="data-panel country-detail">
            <PanelHeading
              title={row.Location}
              subtitle={`${row.ISO3_Code} · Country profile · ${year}`}
            />
            <CountryStats row={row} />
            <PanelHeading
              title="Population trajectory"
              subtitle="Population in millions · UN WUP"
            />
            <PopulationChart year={year} iso={row.ISO3_Code} />
            <div className="method-callout">
              <strong>World Bank WDI · Separate definition</strong>
              <span>Urban share: {number(row.wdi_urban_population_percent)}%</span>
              <p>
                Based on national definitions. Not interchangeable with the WUP
                degree-of-urbanization classification.
              </p>
            </div>
          </section>
        )}
      </div>
      <section className="data-panel country-list">
        <PanelHeading title="Country directory" subtitle={`${filtered.length} countries · ${year}`}>
          <label className="search-input">
            <Search size={16} />
            <input
              aria-label="Search countries"
              placeholder="Search a country…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
        </PanelHeading>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Country</th>
                <th>Total population</th>
                <th>WUP urban share</th>
                <th>WDI urban share</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => (
                <tr key={r.ISO3_Code}>
                  <td>
                    <Button variant="link" onClick={() => select(r.ISO3_Code)}>
                      {r.Location}
                    </Button>
                    <span className="table-iso">{r.ISO3_Code}</span>
                  </td>
                  <td>{number(r.wup_total_persons, 0)}</td>
                  <td>{number(metricValue(r, "urban"))}%</td>
                  <td>{number(r.wdi_urban_population_percent)}%</td>
                  <td>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={`Explore ${r.Location}`}
                      onClick={() => {
                        select(r.ISO3_Code);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                    >
                      <ArrowUpRight />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="empty-state">No countries match “{query}”.</div>
          )}
        </div>
      </section>
    </div>
  );
}
