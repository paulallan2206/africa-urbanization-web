import { type ReactNode } from "react";
import { ArrowUpRight, CalendarDays, Download, Info, type LucideIcon } from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Button } from "@/components/ui/button";
import { annual, observations, years, number, compact, type Observation } from "@/lib/demographics";

export const chartColors = [
  "var(--primary)",
  "var(--violet)",
  "var(--teal)",
  "var(--cyan)",
  "var(--rose)",
];
export function YearSelect({
  value,
  onChange,
}: {
  value: number;
  onChange: (year: number) => void;
}) {
  return (
    <label className="year-select">
      <CalendarDays size={15} />
      <select
        aria-label="Select year"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      >
        {[...years].reverse().map((y) => (
          <option key={y} value={y}>
            {y}
          </option>
        ))}
      </select>
    </label>
  );
}
export function PageHeading({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <div className="page-heading">
      <div>
        <div className="eyebrow">
          <span />
          {eyebrow}
        </div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <div className="heading-actions">{children}</div>
    </div>
  );
}
export function ExportButton({ onClick }: { onClick: () => void }) {
  return (
    <Button variant="outline" onClick={onClick}>
      <Download />
      Export data
    </Button>
  );
}
export function Kpi({
  label,
  value,
  change,
  note,
  icon: Icon,
  tone = "blue",
}: {
  label: string;
  value: string;
  change: string;
  note: string;
  icon: LucideIcon;
  tone?: string;
}) {
  return (
    <div className={`kpi kpi-${tone}`}>
      <div className="kpi-top">
        <span>{label}</span>
        <span className="kpi-icon">
          <Icon size={17} />
        </span>
      </div>
      <div className="kpi-value">{value}</div>
      <div className="kpi-bottom">
        <span className="kpi-change">
          <ArrowUpRight size={13} />
          {change}
        </span>
        <span>{note}</span>
      </div>
    </div>
  );
}
export function PanelHeading({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children?: ReactNode;
}) {
  return (
    <div className="panel-heading">
      <div>
        <h2>{title}</h2>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}
export function SourceNote({ children }: { children?: ReactNode }) {
  return (
    <div className="source-note">
      <Info size={13} />
      {children ?? "Source: UN World Urbanization Prospects 2025. Population in millions."}
    </div>
  );
}
export function PopulationChart({
  year = 2025,
  iso,
  mode = "total",
}: {
  year?: number;
  iso?: string;
  mode?: "total" | "split";
}) {
  const data = iso
    ? observations
        .filter((r) => r.ISO3_Code === iso && r.year <= year)
        .map((r) => ({
          year: r.year,
          total: r.wup_total_persons / 1e6,
          urban: r.wup_cities_and_towns_persons / 1e6,
          rural: r.wup_rural_persons / 1e6,
        }))
    : annual
        .filter((r) => r.year <= year)
        .map((r) => ({
          year: r.year,
          total: r.wup_population_total / 1e6,
          urban: r.wup_urban_population / 1e6,
          rural: r.wup_rural_population / 1e6,
        }));
  return (
    <div className="population-chart">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 18, right: 18, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id={`population-fill-${iso ?? "africa"}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.16} />
              <stop offset="100%" stopColor="var(--primary)" stopOpacity={0.01} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="var(--border)" strokeDasharray="3 4" vertical={false} />
          <XAxis
            dataKey="year"
            ticks={
              year === 2000 ? [2000] : [2000, 2005, 2010, 2015, 2020, 2025].filter((y) => y <= year)
            }
            axisLine={false}
            tickLine={false}
            tickMargin={13}
            tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            width={48}
            tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
            tickFormatter={(v) => number(Number(v), iso ? 1 : 0)}
          />
          <Tooltip
            contentStyle={{
              background: "var(--card)",
              borderColor: "var(--border)",
              borderRadius: 6,
            }}
            formatter={(value: number, name: string) => [`${number(value)} million`, name]}
          />
          {mode === "total" ? (
            <Area
              isAnimationActive={false}
              type="monotone"
              dataKey="total"
              name="Total population"
              stroke="var(--primary)"
              strokeWidth={2.5}
              fill={`url(#population-fill-${iso ?? "africa"})`}
              activeDot={{ r: 5 }}
            />
          ) : (
            <>
              <Area
                isAnimationActive={false}
                type="monotone"
                dataKey="urban"
                name="Urban population"
                stroke="var(--violet)"
                strokeWidth={2.5}
                fill="var(--violet-soft)"
              />
              <Area
                isAnimationActive={false}
                type="monotone"
                dataKey="rural"
                name="Rural population"
                stroke="var(--teal)"
                strokeWidth={2.5}
                fill="var(--teal-soft)"
              />
            </>
          )}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
export function ComparisonChart({
  isos,
  year,
  metric = "population",
}: {
  isos: string[];
  year: number;
  metric?: "population" | "urban" | "index";
}) {
  const data = years
    .filter((y) => y <= year)
    .map((y) => {
      const row: Record<string, number> = { year: y };
      isos.forEach((iso) => {
        const r = observations.find((o) => o.ISO3_Code === iso && o.year === y);
        const start = observations.find((o) => o.ISO3_Code === iso && o.year === 2000);
        if (r)
          row[iso] =
            metric === "urban"
              ? ((r.wup_cities_persons + r.wup_towns_persons) / r.wup_total_persons) * 100
              : metric === "index" && start
                ? (r.wup_total_persons / start.wup_total_persons) * 100
                : r.wup_total_persons / 1e6;
      });
      return row;
    });
  return (
    <div className="comparison-chart">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 15, right: 20, left: 0, bottom: 10 }}>
          <CartesianGrid stroke="var(--border)" vertical={false} strokeDasharray="3 4" />
          <XAxis
            dataKey="year"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
            minTickGap={32}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
            width={50}
          />
          <Tooltip
            contentStyle={{ background: "var(--card)", borderColor: "var(--border)" }}
            formatter={(v: number) => number(v)}
          />
          {isos.map((iso, i) => (
            <Line
              isAnimationActive={false}
              key={iso}
              dataKey={iso}
              name={observations.find((o) => o.ISO3_Code === iso)?.Location ?? iso}
              stroke={chartColors[i % chartColors.length]}
              strokeWidth={2.5}
              dot={false}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
export function CountryStats({ row }: { row: Observation }) {
  return (
    <div className="country-stat-grid">
      <div>
        <span>Total population</span>
        <strong>{compact(row.wup_total_persons)}</strong>
      </div>
      <div>
        <span>WUP urban share</span>
        <strong>
          {number(((row.wup_cities_persons + row.wup_towns_persons) / row.wup_total_persons) * 100)}
          %
        </strong>
      </div>
      <div>
        <span>Urban population · WUP</span>
        <strong>{compact(row.wup_cities_and_towns_persons)}</strong>
      </div>
      <div>
        <span>Rural population · WUP</span>
        <strong>{compact(row.wup_rural_persons)}</strong>
      </div>
    </div>
  );
}
