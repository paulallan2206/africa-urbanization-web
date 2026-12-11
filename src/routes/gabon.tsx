import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Building2, Globe2, TrendingUp, Users } from "lucide-react";
import {
  Kpi,
  PageHeading,
  PanelHeading,
  PopulationChart,
  SourceNote,
  YearSelect,
  ExportButton,
} from "@/components/dashboard-parts";
import {
  africaAt,
  countryAt,
  downloadCsv,
  growth,
  number,
  observations,
  ranking,
  urbanShare,
  cagr,
} from "@/lib/demographics";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/gabon")({
  head: () =>
    pageHead(
      "Gabon Focus",
      "A detailed demographic profile of Gabon: population, urbanization, African rankings and distinct WUP and WDI measures.",
    ),
  component: Gabon,
});
function Gabon() {
  const [year, setYear] = useState(2025);
  const row = countryAt("GAB", year);
  const start = countryAt("GAB", 2000);
  const africa = africaAt(year);
  if (!row || !start || !africa) return null;
  return (
    <div className="page-content">
      <PageHeading
        eyebrow="COUNTRY INTELLIGENCE · GAB"
        title="Gabon Focus"
        description="A small nation with a distinctive demographic footprint."
      >
        <YearSelect value={year} onChange={setYear} />
        <ExportButton
          onClick={() =>
            downloadCsv(
              observations.filter((r) => r.ISO3_Code === "GAB" && r.year <= year),
              `gabon-2000-${year}.csv`,
            )
          }
        />
      </PageHeading>
      <div className="gabon-band">
        <span className="gabon-flag">
          <i />
          <i />
          <i />
        </span>
        <div>
          <strong>Gabon</strong>
          <span>Central Africa · UN WUP 2025</span>
        </div>
        <span className="gabon-band-end">2000–{year}</span>
      </div>
      <div className="kpi-grid">
        <Kpi
          label="Total population"
          value={`${number(row.wup_total_persons / 1e6)}M`}
          change={`+${number(growth(start.wup_total_persons, row.wup_total_persons))}%`}
          note="since 2000"
          icon={Users}
        />
        <Kpi
          label="Population CAGR"
          value={`${number(year > 2000 ? cagr(start.wup_total_persons, row.wup_total_persons, year - 2000) : 0)}%`}
          change="Annualized"
          note={`2000–${year}`}
          icon={TrendingUp}
          tone="teal"
        />
        <Kpi
          label="WUP urban share"
          value={`${number(urbanShare(row))}%`}
          change={`+${number(urbanShare(row) - urbanShare(start))} pp`}
          note="since 2000"
          icon={Building2}
          tone="violet"
        />
        <Kpi
          label="WDI urban share"
          value={`${number(row.wdi_urban_population_percent)}%`}
          change="WDI"
          note="national definitions"
          icon={Globe2}
          tone="cyan"
        />
      </div>
      <div className="gabon-grid">
        <section className="data-panel">
          <PanelHeading
            title="Gabon’s population evolution"
            subtitle={`2000–${year} · Population in millions`}
          />
          <PopulationChart iso="GAB" year={year} />
          <SourceNote />
        </section>
        <section className="data-panel">
          <PanelHeading
            title="Gabon in the African rankings"
            subtitle="Full-period rankings · 2000–2025 · 54 countries"
          />
          <div className="ranking-cards">
            {(
              [
                ["Population growth", "population_growth_percent"],
                ["Urban share in 2025", "urban_share_wup_2025"],
                ["Urban share gain", "urban_share_change_wup_pp"],
              ] as const
            ).map(([label, key]) => (
              <div key={key}>
                <span>{label}</span>
                <strong>
                  {ranking("GAB", key)}
                  <small> / 54</small>
                </strong>
              </div>
            ))}
          </div>
          <SourceNote>Rankings refer to 2025 and remain fixed when the year changes.</SourceNote>
        </section>
      </div>
      <section className="data-panel">
        <PanelHeading
          title="Gabon & the continental context"
          subtitle={`WUP urbanization in ${year}`}
        />
        <div className="urban-comparison">
          <div>
            <span>Gabon · WUP</span>
            <strong>{number(urbanShare(row))}%</strong>
            <progress max={100} value={urbanShare(row)} />
          </div>
          <div>
            <span>Africa · WUP (population-weighted)</span>
            <strong>
              {number((africa.wup_urban_population / africa.wup_population_total) * 100)}%
            </strong>
            <progress
              max={100}
              value={(africa.wup_urban_population / africa.wup_population_total) * 100}
            />
          </div>
          <div className="method-callout">
            <strong>Different definitions. Different measures.</strong>
            <p>
              Gabon’s WDI urban share is {number(row.wdi_urban_population_percent)}%. WDI follows
              national definitions; WUP uses the degree-of-urbanization classification. Neither
              replaces the other.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
