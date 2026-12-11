import { useMemo, useState } from "react";
import { geoMercator, geoPath, type GeoPermissibleObjects } from "d3-geo";
import { Minus, Plus, RotateCcw } from "lucide-react";
import geography from "@/data/africa-geo.json";
import { countryAt, metricValue, compact, number, type Metric } from "@/lib/demographics";
import { Button } from "@/components/ui/button";

export function AfricaMap({
  year,
  metric = "urban",
  onSelect,
  selected,
}: {
  year: number;
  metric?: Metric;
  onSelect: (iso: string) => void;
  selected?: string;
}) {
  const [hovered, setHovered] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const paths = useMemo(() => {
    const projection = geoMercator().fitExtent(
      [
        [25, 12],
        [410, 338],
      ],
      geography as unknown as GeoPermissibleObjects,
    );
    const path = geoPath(projection);
    return geography.features.map((f) => ({
      iso: f.properties.iso,
      name: f.properties.name,
      d: path(f as unknown as GeoPermissibleObjects) ?? "",
    }));
  }, []);
  const row = hovered ? countryAt(hovered, year) : undefined;
  return (
    <div className="map-container">
      <svg
        viewBox="0 0 435 350"
        className="africa-map"
        aria-label={`Africa ${metric} map in ${year}`}
      >
        <g transform={`translate(${217.5 * (1 - zoom)},${175 * (1 - zoom)}) scale(${zoom})`}>
          {paths.map((p) => {
            const data = countryAt(p.iso, year);
            const value = data ? metricValue(data, metric) : 0;
            const level =
              metric === "urban"
                ? Math.min(4, Math.floor(value / 20))
                : metric === "population"
                  ? Math.min(4, Math.floor(value / 40e6))
                  : Math.min(4, Math.floor(value / 40));
            return (
              <path
                key={p.iso}
                d={p.d}
                className={`map-country map-level-${level} ${selected === p.iso ? "map-selected" : ""}`}
                tabIndex={0}
                role="button"
                aria-label={p.name}
                onMouseEnter={() => setHovered(p.iso)}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered(p.iso)}
                onBlur={() => setHovered(null)}
                onClick={() => onSelect(p.iso)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelect(p.iso);
                  }
                }}
              >
                <title>{`${p.name}: ${metric === "population" ? compact(value) : `${number(value)}%`}`}</title>
              </path>
            );
          })}
        </g>
      </svg>
      {row && (
        <div className="map-tooltip">
          <strong>{row.Location}</strong>
          <span>
            {metric === "population"
              ? compact(metricValue(row, metric))
              : `${number(metricValue(row, metric))}%`}{" "}
            · {year}
          </span>
        </div>
      )}
      <div className="map-controls">
        <Button
          variant="outline"
          size="icon"
          title="Zoom in"
          aria-label="Zoom in"
          onClick={() => setZoom((z) => Math.min(3, z + 0.4))}
        >
          <Plus />
        </Button>
        <Button
          variant="outline"
          size="icon"
          title="Zoom out"
          aria-label="Zoom out"
          onClick={() => setZoom((z) => Math.max(1, z - 0.4))}
        >
          <Minus />
        </Button>
        <Button
          variant="outline"
          size="icon"
          title="Reset map"
          aria-label="Reset map"
          onClick={() => setZoom(1)}
        >
          <RotateCcw />
        </Button>
      </div>
      <div className="map-legend">
        <span>
          {metric === "urban"
            ? "Urban population share"
            : metric === "population"
              ? "Population (millions)"
              : "Growth since 2000"}
        </span>
        <div className="legend-scale">
          {[0, 1, 2, 3, 4].map((i) => (
            <i key={i} className={`map-level-${i}`} />
          ))}
        </div>
        <div className="legend-labels">
          {(metric === "urban"
            ? ["0%", "20%", "40%", "60%", "80%+"]
            : metric === "population"
              ? ["0", "40", "80", "120", "160+"]
              : ["0%", "40%", "80%", "120%", "160%+"]
          ).map((v) => (
            <span key={v}>{v}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
