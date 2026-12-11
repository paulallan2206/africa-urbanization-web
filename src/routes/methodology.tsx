import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  Layers3,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeading, PanelHeading } from "@/components/dashboard-parts";
import { pageHead } from "@/lib/page-head";

const base = "https://github.com/paulallan2206/africa-urbanization-population-insights";
const snapshot = "5955c7de0b812205216229e78c4a3f53d4c79f97";
const raw = `https://raw.githubusercontent.com/paulallan2206/africa-urbanization-population-insights/${snapshot}`;
export const Route = createFileRoute("/methodology")({
  head: () =>
    pageHead(
      "Methodology & Sources",
      "Source provenance, dataset inventory, demographic definitions and limitations for the Africa Urbanization & Population Insights research.",
    ),
  component: Methodology,
});
function Methodology() {
  return (
    <div className="page-content methodology">
      <PageHeading
        eyebrow="THE RESEARCH BEHIND THE NUMBERS"
        title="Methodology & Sources"
        description="Transparent sources. Reproducible analysis. Clear limitations."
      >
        <Button asChild variant="outline">
          <a
            href={`${raw}/outputs/reports/africa_urbanization_final_report.pdf`}
            target="_blank"
            rel="noreferrer"
          >
            <Download />
            Download report
          </a>
        </Button>
      </PageHeading>
      <div className="methodology-summary">
        <div>
          <CheckCircle2 />
          <strong>54</strong>
          <span>African countries</span>
        </div>
        <div>
          <Layers3 />
          <strong>26</strong>
          <span>Years · 2000–2025</span>
        </div>
        <div>
          <FileSpreadsheet />
          <strong>1,404</strong>
          <span>Country-year observations</span>
        </div>
      </div>
      <section className="method-section">
        <PanelHeading title="Two sources. Distinct methodologies." />
        <div className="source-grid">
          <article>
            <span className="small-tag">PRIMARY SOURCE</span>
            <h3>UN World Urbanization Prospects 2025</h3>
            <p>UN DESA, Population Division · WUP2025-F01 · POP/DB/WUP/Rev.2025/F01</p>
            <dl>
              <dt>Classification</dt>
              <dd>Degree of urbanization: Cities, Towns and Rural</dd>
              <dt>Population units</dt>
              <dd>Raw workbook: thousands; platform: persons</dd>
              <dt>License</dt>
              <dd>CC BY 3.0 IGO</dd>
            </dl>
            <a href="https://population.un.org/wup/" target="_blank" rel="noreferrer">
              Visit UN WUP <ArrowUpRight size={14} />
            </a>
          </article>
          <article>
            <span className="small-tag">SUPPLEMENTARY SOURCE</span>
            <h3>World Bank Development Indicators</h3>
            <p>WDI · SP.POP.TOTL, SP.URB.TOTL, SP.RUR.TOTL, SP.URB.TOTL.IN.ZS</p>
            <dl>
              <dt>Classification</dt>
              <dd>Urban areas as defined by national statistical offices</dd>
              <dt>Population units</dt>
              <dd>Persons; urban share in percent</dd>
              <dt>Coverage</dt>
              <dd>All 54 countries and all 26 study years</dd>
            </dl>
            <a href="https://data.worldbank.org/" target="_blank" rel="noreferrer">
              Visit World Bank <ArrowUpRight size={14} />
            </a>
          </article>
        </div>
      </section>
      <section className="method-section">
        <PanelHeading title="Definitions & calculations" />
        <div className="definitions">
          <div>
            <h3>WUP urban population</h3>
            <p>
              Cities + Towns. “Cities and Towns” is an aggregate and is never added again to the
              components. Continental trends use the repository’s aggregate; country shares follow
              its Cities + Towns calculation. Minor source rounding differences are preserved.
            </p>
          </div>
          <div>
            <h3>Urban population share</h3>
            <p>
              Urban population ÷ total population × 100. Continental shares are population-weighted,
              not averages of country percentages. WUP and WDI shares are labeled separately
              throughout.
            </p>
          </div>
          <div>
            <h3>Growth & rankings</h3>
            <p>
              Growth = (end ÷ start − 1) × 100. CAGR = ((end ÷ start)^(1 ÷ years) − 1) × 100. Urban
              share gains are percentage points. Rankings are descending, with minimum-rank ties;
              Gabon rankings refer to the full 2000–2025 period.
            </p>
          </div>
        </div>
      </section>
      <section className="method-section">
        <PanelHeading
          title="Dataset inventory"
          subtitle="Source files inspected before implementation"
        />
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Resource</th>
                <th>Format / rows</th>
                <th>Key columns & purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Integrated demographics</td>
                <td>CSV · 1,404</td>
                <td>
                  <code>ISO3_Code, Location, ISO2_Code, year</code> + five WUP population components
                  and four WDI indicators. Primary country-year layer.
                </td>
              </tr>
              <tr>
                <td>WUP Africa</td>
                <td>CSV · 7,020</td>
                <td>
                  ISO codes, geography metadata, year, category, population_thousands. Five
                  categories per country-year.
                </td>
              </tr>
              <tr>
                <td>World Bank Africa</td>
                <td>CSV · 5,616</td>
                <td>
                  ISO3_Code, country_name, year, indicator_code, indicator_name, value. Four WDI
                  indicators.
                </td>
              </tr>
              <tr>
                <td>Annual summary</td>
                <td>CSV · 26</td>
                <td>
                  year; WUP total, urban, rural, cities, towns; WDI total, urban, rural, share;
                  total check. Continental trends.
                </td>
              </tr>
              <tr>
                <td>Country summary</td>
                <td>CSV · 54</td>
                <td>
                  ISO3, Location; endpoint populations and WUP shares, WDI 2025 share,
                  absolute/relative growth, CAGR and share gain. Rankings.
                </td>
              </tr>
              <tr>
                <td>Key indicators & top-ten tables</td>
                <td>4 CSV files</td>
                <td>
                  Zone, indicator, endpoint values, change and units; country rankings for growth,
                  urban share and gain.
                </td>
              </tr>
              <tr>
                <td>Source & quality metadata</td>
                <td>12 CSV / JSON files</td>
                <td>
                  Country inventory, coverage, consistency, discrepancies, quality checks and WUP
                  provenance. The missing-observations CSV is empty.
                </td>
              </tr>
              <tr>
                <td>Raw research & reports</td>
                <td>XLSX · 4 JSON · 5 notebooks</td>
                <td>
                  WUP workbook; WDI metadata and observations; preparation and analytical
                  methodology. Seven figures, two Markdown reports and a PDF.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="method-section">
        <PanelHeading title="Quality checks & limitations" />
        <div className="quality-grid">
          <div>
            <h3>
              <CheckCircle2 size={18} />
              Validated coverage
            </h3>
            <p>
              54 countries × 26 years. No duplicate country-year keys and no missing numeric
              indicators in the integrated dataset. All supplied Africa and Gabon reference findings
              match the repository to the stated precision.
            </p>
          </div>
          <div>
            <h3>
              <BookOpen size={18} />
              Interpretation matters
            </h3>
            <p>
              Estimates may change with source revisions. Source differences are retained, not
              “corrected.” Urban growth cannot be attributed solely to migration; natural increase
              and territorial reclassification also contribute. Relative rankings do not describe
              absolute population size.
            </p>
          </div>
        </div>
        <p className="provenance">
          Snapshot: <code>{snapshot}</code> · WUP retrieved December 9, 2026. Cartographic
          boundaries: Natural Earth via datasets/geo-countries; 54/54 countries represented. Small
          island countries may require zooming. Borders do not imply political endorsement.
        </p>
        <Button asChild variant="outline">
          <a href={base} target="_blank" rel="noreferrer">
            Open research repository <ArrowUpRight />
          </a>
        </Button>
        <Button asChild variant="link">
          <a
            href={`${raw}/data/processed/africa_urbanization_integrated_2000_2025.csv`}
            target="_blank"
            rel="noreferrer"
          >
            Download source dataset <Download />
          </a>
        </Button>
      </section>
    </div>
  );
}
