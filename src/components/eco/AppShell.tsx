import { Link, useRouterState } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { Clock, Compass, Database, FileSearch, LayoutGrid, Menu, Radar, TriangleAlert } from "lucide-react";
import ecoGuardianLogo from "@/assets/ecoguardian-logo.png";
import { configQuery } from "@/lib/data/api";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Overview", icon: LayoutGrid },
  { to: "/watch", label: "City Watch", icon: Compass },
  { to: "/memory", label: "City Memory", icon: Clock },
  { to: "/discoveries", label: "Discoveries", icon: Radar },
  { to: "/warnings", label: "Early Warnings", icon: TriangleAlert },
  { to: "/evidence", label: "Evidence", icon: FileSearch },
  { to: "/data", label: "Data", icon: Database },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const { data: config } = useQuery(configQuery);
  const connected = config?.connected ?? false;

  return (
    <div className="flex min-h-screen flex-col topo-bg">
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background/80 px-4 backdrop-blur-xl sm:px-5">
        <Link to="/" className="flex items-center gap-3">
          <img src={ecoGuardianLogo} alt="EcoGuardian AI logo" width={519} height={741} className="h-12 w-9 shrink-0 object-contain" />
          <div className="leading-tight">
            <div className="label-mono text-foreground">EcoGuardian AI</div>
            <div className="hidden text-[11px] text-muted-foreground sm:block">City Intelligence & Discovery</div>
          </div>
        </Link>
        <div className="flex items-center gap-3">
          {connected && config?.cityName && (
            <span className="label-mono text-muted-foreground">{config.cityName}</span>
          )}
          <span className="label-mono hidden rounded border border-border px-2.5 py-1 text-muted-foreground lg:inline-flex">Research prototype</span>
          <span className={cn("label-mono flex items-center gap-2 rounded border px-2.5 py-1", connected ? "border-eco-mid/50 text-eco" : "border-warn/40 text-warn")}>
            <span className={cn("h-1.5 w-1.5 rounded-full", connected ? "bg-eco" : "bg-warn")} />
             {connected ? "Data connected" : "Data not connected"}
          </span>
        </div>
      </header>
      <div className="flex flex-1">
          <aside className="sidebar-glass sticky top-16 hidden h-[calc(100vh-4rem)] w-60 shrink-0 flex-col px-3 py-6 backdrop-blur-lg shadow-[12px_0_40px_color-mix(in_oklab,var(--background)_28%,transparent)] md:flex">
           <div className="label-mono px-3 pb-4 text-muted-foreground/70">City intelligence</div>
          <nav className="flex flex-col gap-0.5">
            {NAV.map(({ to, label, icon: Icon }) => {
              const active = to === "/" ? path === "/" : path.startsWith(to);
              return (
                  <Link key={to} to={to} resetScroll className={cn("group relative flex items-center gap-3 rounded-md border-l-[3px] px-3 py-2.5 text-sm transition duration-300", active ? (to === "/memory" || to === "/evidence" || to === "/warnings" ? "border-eco bg-eco/10 text-eco" : "border-signal-blue bg-sidebar-active text-signal-blue") : "border-transparent text-sidebar-text hover:bg-[rgb(255_255_255/8%)] hover:text-foreground")}>
                   <Icon className={cn("h-4 w-4", active && (to === "/memory" || to === "/evidence" || to === "/warnings" ? "text-eco" : "text-signal-blue"))} />
                  {label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-auto rounded-md border border-border p-3 text-[11px] leading-relaxed text-muted-foreground">
            Experimental research system. Signals are not predictions and require human validation.
          </div>
        </aside>
        <main className="min-w-0 flex-1">
           <nav aria-label="Mobile navigation" className="flex gap-1 overflow-x-auto border-b border-border bg-background/55 px-3 py-2 backdrop-blur md:hidden">
             <span className="grid h-8 w-8 shrink-0 place-items-center text-muted-foreground" title="Navigation"><Menu className="h-4 w-4" /></span>
            {NAV.map(({ to, label }) => (
              <Link key={to} to={to} resetScroll className="whitespace-nowrap rounded px-2.5 py-1 text-xs text-muted-foreground [&.active]:bg-sidebar-active [&.active]:text-signal-blue">{label}</Link>
            ))}
          </nav>
           <div className={cn("mx-auto px-4 py-5 sm:px-6 sm:py-7 lg:px-8", path === "/" ? "max-w-[1640px]" : "max-w-[1400px]")}>{children}</div>
        </main>
      </div>
    </div>
  );
}
