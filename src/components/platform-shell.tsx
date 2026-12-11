import { Link, useRouterState } from "@tanstack/react-router";
import { type ReactNode, useState } from "react";
import {
  ArrowUpRight,
  BarChart3,
  BookOpen,
  ChevronRight,
  Compass,
  Globe2,
  LayoutDashboard,
  Menu,
  PanelLeftClose,
  ScanLine,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const navigation = [
  { to: "/", label: "Overview", icon: LayoutDashboard },
  { to: "/explorer", label: "Africa Explorer", icon: Compass },
  { to: "/comparison", label: "Country Comparison", icon: BarChart3 },
  { to: "/gabon", label: "Gabon Focus", icon: ScanLine },
  { to: "/methodology", label: "Methodology & Sources", icon: BookOpen },
] as const;
export function PlatformShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  const active = navigation.find((n) => n.to === pathname);
  return (
    <div className="platform">
      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <Link to="/" className="brand">
          <span className="brand-mark">
            <Globe2 size={24} />
          </span>
          <span>
            AFRICA<span className="brand-sub">URBAN INSIGHTS</span>
          </span>
        </Link>
        <div className="sidebar-label">RESEARCH WORKSPACE</div>
        <nav aria-label="Main navigation">
          {navigation.map((item) => (
            <Button
              asChild
              variant="ghost"
              key={item.to}
              className={`nav-item ${pathname === item.to ? "nav-active" : ""}`}
            >
              <Link to={item.to} search={item.to === "/explorer" ? { country: "GAB" } : {}} onClick={() => setOpen(false)}>
                <item.icon size={18} />
                <span>{item.label}</span>
                {pathname === item.to && <ChevronRight className="nav-arrow" />}
              </Link>
            </Button>
          ))}
        </nav>
        <div className="sidebar-study">
          <span className="study-dot" />
          2000 — 2025<span>54 countries. One continent.</span>
        </div>
        <div className="sidebar-bottom">
          <div className="source-mini">
            <Globe2 size={18} />
            <div>
              Built on trusted data<span>UN WUP 2025 · World Bank</span>
            </div>
          </div>
          <a
            href="https://github.com/paulallan2206/africa-urbanization-population-insights"
            target="_blank"
            rel="noreferrer"
            className="repository-link"
          >
            View research repository <ArrowUpRight size={14} />
          </a>
          <div className="author">
            <span className="author-avatar">PS</span>
            <div>
              Paul Allan Junior Meye Sika<span>Research & data engineering</span>
            </div>
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="close-sidebar"
          aria-label="Close navigation"
          onClick={() => setOpen(false)}
        >
          <X />
        </Button>
      </aside>
      {open && <div className="sidebar-scrim" onClick={() => setOpen(false)} />}
      <div className="main-column">
        <header className="topbar">
          <div className="breadcrumb">
            <Button
              size="icon"
              variant="ghost"
              className="mobile-menu"
              aria-label="Open navigation"
              onClick={() => setOpen(true)}
            >
              <Menu />
            </Button>
            <Globe2 size={16} />
            <span>Africa Urban Insights</span>
            <ChevronRight size={13} />
            <strong>{active?.label}</strong>
          </div>
          <div className="topbar-right">
            <span className="verified-dot" /> Research edition <span className="topbar-divider" />
            <span>2000–2025</span>
            <PanelLeftClose size={16} />
          </div>
        </header>
        <main>{children}</main>
        <footer className="page-footer">
          <span>Africa Urbanization & Population Insights</span>
          <span>UN WUP 2025 · 54 countries · 1,404 observations</span>
        </footer>
      </div>
    </div>
  );
}
