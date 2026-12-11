import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Globe2,
  Sprout,
  Users,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { AfricaMap } from "@/components/africa-map";
import {
  ExportButton,
  Kpi,
  PageHeading,
  PanelHeading,
  PopulationChart,
  SourceNote,
  YearSelect,
} from "@/components/dashboard-parts";
import {
  africaAt,
  annual,
  countries,
  downloadCsv,
  growth,
  number,
  observations,
} from "@/lib/demographics";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Africa Overview",
      "Population and urbanization intelligence across 54 African countries, 2000–2025, from UN WUP 2025 and World Bank WDI.",
    ),
  component: Overview,
});
function Overview() {
  const [year, setYear] = useState(2025);
  const [mode, setMode] = useState<"total" | "split">("total");
  const navigate = useNavigate();
  const current = africaAt(year);
  const start = africaAt(2000);
  if (!current || !start) return null;
  const top = observations
    .filter((r) => r.year === year)
    .sort((a, b) => b.wup_total_persons - a.wup_total_persons)
    .slice(0, 5);
  const share = (current.wup_urban_population / current.wup_population_total) * 100;
  const shareStart = (start.wup_urban_population / start.wup_population_total) * 100;
  return (
    <div className="page-content">
      <PageHeading
        eyebrow="THE CONTINENT AT A GLANCE"
        title="Africa, in perspective."
        description="A data-driven view of population growth and urban transformation."
      >
        <YearSelect value={year} onChange={setYear} />
        <ExportButton
          onClick={() =>
            downloadCsv(
              annual.filter((r) => r.year <= year),
              `africa-trends-2000-${year}.csv`,
            )
          }
        />
      </PageHeading>
      <div className="scope-bar">
        <span>
          <Globe2 size={14} />
          54 African countries
        </span>
        <span>
          <span className="scope-dot" />
          2000–{year}
        </span>
        <span>
          <span className="scope-dot" />
          UN WUP 2025
        </span>
        <span className="scope-end">
          <span className="verified-dot" />
          Validated research data
        </span>
      </div>
      <div className="kpi-grid">
        <Kpi
          label="Total population"
          value={`${number(current.wup_population_total / 1e9, 3)}B`}
          change={`+${number(growth(start.wup_population_total, current.wup_population_total))}%`}
          note="since 2000"
          icon={Users}
        />
        <Kpi
          label="Urban population"
          value={`${number(current.wup_urban_population / 1e9, 3)}B`}
          change={`+${number(growth(start.wup_urban_population, current.wup_urban_population))}%`}
          note="since 2000"
          icon={Building2}
          tone="violet"
        />
        <Kpi
          label="Rural population"
          value={`${number(current.wup_rural_population / 1e6)}M`}
          change={`+${number(growth(start.wup_rural_population, current.wup_rural_population))}%`}
          note="since 2000"
          icon={Sprout}
          tone="teal"
        />
        <Kpi
          label="Urban population share"
          value={`${number(share)}%`}
          change={`+${number(share - shareStart)} pp`}
          note="since 2000"
          icon={Globe2}
          tone="cyan"
        />
      </div>
      <div className="overview-visuals">
        <section className="data-panel trend-panel">
          <PanelHeading
            title="A continent on the rise"
            subtitle={`Population evolution, 2000–${year}`}
          >
            <span className="small-tag">UN WUP</span>
          </PanelHeading>
          <div className="chart-toolbar">
            <div className="segmented">
              <Button
                variant="ghost"
                className={mode === "total" ? "segment-active" : ""}
                onClick={() => setMode("total")}
              >
                Total population
              </Button>
              <Button
                variant="ghost"
                className={mode === "split" ? "segment-active" : ""}
                onClick={() => setMode("split")}
              >
                Urban & rural
              </Button>
            </div>
            <span className="chart-unit">Millions of people</span>
          </div>
          <PopulationChart year={year} mode={mode} />
          <div className="chart-summary">
            <span className={`line-dot ${mode === "split" ? "dot-violet" : ""}`} />
            {mode === "total" ? "Total population" : "Urban population"}
            {mode === "split" && (
              <>
                <span className="line-dot dot-teal" />
                Rural population
              </>
            )}
            <strong>
              +{number(growth(start.wup_population_total, current.wup_population_total))}%
              <span> population growth</span>
            </strong>
          </div>
          <SourceNote />
        </section>
        <section className="data-panel map-panel">
          <PanelHeading
            title="The urban landscape"
            subtitle={`Urban population share by country · ${year}`}
          >
            <Button asChild variant="ghost" size="icon" title="Open Africa Explorer">
              <Link to="/explorer" search={{ country: "GAB" }}>
                <ArrowUpRight />
              </Link>
            </Button>
          </PanelHeading>
          <AfricaMap
            year={year}
            onSelect={(iso) => navigate({ to: "/explorer", search: { country: iso } })}
          />
          <SourceNote>Source: UN WUP 2025 · Cities + Towns.</SourceNote>
        </section>
      </div>
      <div className="overview-bottom">
        <section className="data-panel">
          <PanelHeading
            title="Population powerhouses"
            subtitle={`The five most populous countries · ${year}`}
          >
            <Button asChild variant="link" size="sm">
              <Link to="/comparison">
                Compare countries <ArrowRight />
              </Link>
            </Button>
          </PanelHeading>
          <div className="rank-table">
            {top.map((row, i) => (
              <Link
                key={row.ISO3_Code}
                to="/explorer"
                search={{ country: row.ISO3_Code }}
                className="rank-row"
              >
                <span className="rank-position">{String(i + 1).padStart(2, "0")}</span>
                <span className="country-code">{row.ISO3_Code}</span>
                <strong>{row.Location}</strong>
                <div className="rank-track">
                  <span
                    style={{
                      width: `${(row.wup_total_persons / (top[0]?.wup_total_persons ?? 1)) * 100}%`,
                    }}
                  />
                </div>
                <span className="rank-value">{number(row.wup_total_persons / 1e6)}M</span>
                <ArrowUpRight size={14} />
              </Link>
            ))}
          </div>
        </section>
        <section className="insight-panel">
          <div className="insight-eyebrow">
            <TrendingUp size={16} />
            RESEARCH SPOTLIGHT
          </div>
          <h2>
            Gabon’s distinctive
            <br />
            urban trajectory.
          </h2>
          <p>
            Population growth above the continental average. One of Africa’s highest urban
            population shares.
          </p>
          <div className="spotlight-stats">
            <div>
              <strong>
                {number(
                  countries.find((c) => c.ISO3_Code === "GAB")?.population_growth_percent ?? 0,
                )}
                %
              </strong>
              <span>population growth · 2000–2025</span>
            </div>
            <div>
              <strong>
                10<span>/54</span>
              </strong>
              <span>urban share rank · 2025</span>
            </div>
          </div>
          <Button asChild variant="outline">
            <Link to="/gabon">
              Explore Gabon Focus <ArrowRight />
            </Link>
          </Button>
        </section>
      </div>
    </div>
  );
}
