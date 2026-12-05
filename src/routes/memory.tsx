import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Bot, Building2, BusFront, CalendarDays, Database, Leaf, ScanLine } from "lucide-react";
import { StateBadge } from "@/components/eco/ui";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import {
  MEMORY_YEARS,
  SAMPLE_MEMORY_LAYERS,
  SAMPLE_MEMORY_SNAPSHOTS,
  type SampleMemoryLayer,
  type SampleMemoryLayerId,
  type SampleMemorySnapshot,
  type SampleMemoryYear,
} from "@/lib/data/sample-memory";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/memory")({
  head: () => seo("City Memory", "Explore how environmental, infrastructure, mobility, event and observation layers change over time."),
  component: Memory,
});

const LAYER_ICONS = {
  environment: Leaf,
  infrastructure: Building2,
  mobility: BusFront,
  events: CalendarDays,
  observations: ScanLine,
} as const;

const TRACE_COLORS = ["var(--eco)", "var(--signal-blue)", "var(--hypothesis)"] as const;
const PLOT_X = 48;
const YEAR_STEP = 88;

function yearX(year: number) {
  return PLOT_X + MEMORY_YEARS.indexOf(year as SampleMemoryYear) * YEAR_STEP;
}

function tracePath(values: number[], lane: number) {
  return values.map((value, index) => {
    const x = PLOT_X + index * YEAR_STEP;
    const y = lane * 105 + 92 - value * 0.72;
    return `${index === 0 ? "M" : "L"}${x},${y}`;
  }).join(" ");
}

function MemoryCard({ title, meta, children, className }: { title: string; meta?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <section className={cn("glass overflow-hidden rounded-xl", className)}>
      <header className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
        <span className="label-mono text-muted-foreground">{title}</span>
        {meta}
      </header>
      {children}
    </section>
  );
}

function SnapshotThumbnail({ snapshot }: { snapshot: SampleMemorySnapshot }) {
  const color = snapshot.layer === "environment" ? "var(--eco)" : snapshot.layer === "infrastructure" ? "var(--signal-blue)" : "var(--hypothesis)";
  return (
    <svg viewBox="0 0 100 68" className="h-[68px] w-[92px] shrink-0 rounded-md border border-border bg-background/60" aria-hidden="true">
      <defs>
        <pattern id={`memory-grid-${snapshot.id}`} width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M10 0H0V10" fill="none" stroke="var(--border)" strokeWidth="0.45" />
        </pattern>
      </defs>
      <rect width="100" height="68" fill={`url(#memory-grid-${snapshot.id})`} />
      <path d="M8 47L20 14L50 7L85 19L92 45L65 61L29 58Z" fill={color} fillOpacity="0.09" stroke={color} strokeOpacity="0.75" />
      <path d="M18 46L31 21L51 17L77 26L79 44L58 52L34 51Z" fill="none" stroke={color} strokeWidth="1.2" strokeOpacity="0.65" />
      <path d="M7 53C31 40 55 54 94 30M22 8C40 29 58 30 88 57" fill="none" stroke={color} strokeWidth="0.8" strokeOpacity="0.5" />
      {[[29, 30], [54, 24], [69, 41], [42, 46]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2" fill={color} />)}
    </svg>
  );
}

function MemoryCanvas({ layer, year }: { layer: SampleMemoryLayer; year: SampleMemoryYear }) {
  const selectedX = yearX(year);
  return (
    <div className="min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-3">
        <div>
          <h2 className="font-display text-sm font-medium">Spatial drift &amp; layer change</h2>
          <p className="mt-1 text-[11px] text-muted-foreground">{layer.summary}</p>
        </div>
        <span className="label-mono rounded-full border border-eco/40 bg-eco/10 px-2 py-1 text-eco">{year} · Sample</span>
      </div>
      <div className="grid-bg bg-background/20 px-1 py-2 sm:px-3">
        <svg viewBox="0 0 800 375" className="block h-auto w-full" role="img" aria-label={`Illustrative ${layer.label.toLowerCase()} traces from 2018 to 2026, with ${year} selected`}>
          <title>{`Sample ${layer.label} spatial and temporal changes`}</title>
          <desc>Fictional emerald, cyan and purple traces. This is not live or historical city data.</desc>
          {[0, 1, 2].map((lane) => (
            <g key={lane}>
              <rect x="30" y={8 + lane * 105} width="740" height="88" rx="8" fill="var(--background)" fillOpacity="0.34" stroke="var(--border)" />
              <line x1="30" x2="770" y1={96 + lane * 105} y2={96 + lane * 105} stroke="var(--border)" />
            </g>
          ))}
          {MEMORY_YEARS.map((y) => <line key={y} x1={yearX(y)} x2={yearX(y)} y1="8" y2="313" stroke="var(--border)" strokeOpacity="0.65" />)}
          <path d="M42 84L108 35L178 55L246 22L320 71L391 44L470 72L555 31L639 58L751 24" fill="none" stroke="var(--signal-blue)" strokeOpacity="0.08" />
          {layer.traces.map((trace, traceIndex) => {
            const color = TRACE_COLORS[traceIndex] ?? "var(--eco)";
            return (
              <g key={traceIndex}>
                <path d={tracePath(trace, traceIndex)} fill="none" stroke={color} strokeOpacity="0.14" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
                <path d={tracePath(trace, traceIndex)} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ filter: `drop-shadow(0 0 4px ${color})` }} />
                {trace.map((value, index) => {
                  const x = PLOT_X + index * YEAR_STEP;
                  const y = traceIndex * 105 + 92 - value * 0.72;
                  const active = MEMORY_YEARS[index] === year;
                  return <circle key={MEMORY_YEARS[index]} cx={x} cy={y} r={active ? 5 : 2.3} fill={active ? color : "var(--background)"} stroke={color} strokeWidth={active ? 2 : 1.2} />;
                })}
              </g>
            );
          })}
          <line x1={selectedX} x2={selectedX} y1="8" y2="320" stroke="var(--eco)" strokeWidth="1.5" strokeOpacity="0.8" />
          <circle cx={selectedX} cy="322" r="5" fill="var(--background)" stroke="var(--eco)" strokeWidth="2" />
          {MEMORY_YEARS.map((y) => <text key={y} x={yearX(y)} y="354" textAnchor="middle" fill={y === year ? "var(--eco)" : "var(--muted-foreground)"} fontSize="12" fontFamily="var(--font-mono)">{y}</text>)}
          <text x="45" y="29" fill="var(--muted-foreground)" fontSize="9" letterSpacing="1.2">LAND COVER</text>
          <text x="45" y="134" fill="var(--muted-foreground)" fontSize="9" letterSpacing="1.2">NETWORKS</text>
          <text x="45" y="239" fill="var(--muted-foreground)" fontSize="9" letterSpacing="1.2">ACTIVITY</text>
        </svg>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border px-4 py-2.5 text-[10px] text-subtle">
        <span>Illustrative system view · not live data</span>
        <span className="flex items-center gap-3"><span className="text-eco">● Environment</span><span className="text-signal-blue">● Spatial</span><span className="text-hypothesis">● Relationship</span></span>
      </div>
    </div>
  );
}

function Memory() {
  const [connectOpen, setConnectOpen] = useState(false);
  const [year, setYear] = useState<SampleMemoryYear>(2021);
  const [layerId, setLayerId] = useState<SampleMemoryLayerId>("environment");
  const layer = SAMPLE_MEMORY_LAYERS.find((item) => item.id === layerId)!;
  const selectedSnapshot = SAMPLE_MEMORY_SNAPSHOTS.find((item) => item.year === year);
  const yearIndex = MEMORY_YEARS.indexOf(year);

  return (
    <div className="space-y-5 pb-4">
      <div className="flex flex-col gap-5 border-b border-border pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="label-mono text-eco-mid">City Memory</div>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">City Memory</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">&lt;EcoGuardian doesn’t only watch today’s city. It remembers how the city has changed over time.&gt;</p>
        </div>
        <div className="flex shrink-0 flex-col items-start gap-2 lg:items-end">
          <span className="label-mono rounded-full border border-eco/50 bg-eco/10 px-3 py-1 text-eco">Sample memory • 2018–2026</span>
          <div role="group" aria-label="City Memory mode" className="flex rounded-lg border border-border bg-background/50 p-1">
            <button aria-pressed={!connectOpen} onClick={() => setConnectOpen(false)} className={cn("rounded-md px-3 py-1.5 text-xs transition", !connectOpen ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground")}>Sample Memory</button>
            <button aria-pressed={connectOpen} onClick={() => setConnectOpen(true)} className={cn("rounded-md px-3 py-1.5 text-xs transition", connectOpen ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground")}>Connect Data</button>
          </div>
        </div>
      </div>

      <section className="glass rounded-xl px-3 py-4 sm:px-5" aria-label="Sample historical timeline">
        <div className="flex items-center justify-between gap-3">
          <span className="label-mono text-muted-foreground">Historical time axis</span>
          <span className="label-mono rounded-full border border-eco/50 bg-eco/10 px-2.5 py-1 text-eco">Viewing: {year}</span>
        </div>
        <div className="relative mt-5">
          <div className="absolute left-[5.5%] right-[5.5%] top-[7px] h-px bg-gradient-to-r from-eco via-signal-blue to-hypothesis opacity-60" />
          <div className="absolute left-[5.5%] top-[7px] h-px bg-eco transition-all duration-300" style={{ width: `${(yearIndex / (MEMORY_YEARS.length - 1)) * 89}%` }} />
          <div className="relative grid grid-cols-9">
            {MEMORY_YEARS.map((y) => (
              <button key={y} aria-pressed={year === y} aria-label={`View sample memory for ${y}`} onClick={() => setYear(y)} className="group flex min-w-0 flex-col items-center gap-2.5">
                <span className={cn("relative grid place-items-center rounded-full border bg-background transition-all", year === y ? "h-4 w-4 border-eco shadow-[0_0_16px_var(--eco)]" : "mt-1 h-2.5 w-2.5 border-signal-blue group-hover:border-eco")}>
                  {year === y && <span className="h-1.5 w-1.5 rounded-full bg-eco" />}
                </span>
                <span className={cn("font-mono text-[9px] transition sm:text-xs", year === y ? "text-eco" : "text-muted-foreground group-hover:text-foreground")}>{y}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,65fr)_minmax(0,35fr)]">
        <div className="min-w-0">
          <MemoryCard title="Temporal layers" meta={<span className="label-mono text-subtle">Interactive sample</span>}>
            <div className="grid md:grid-cols-[168px_minmax(0,1fr)]">
              <div className="flex gap-2 overflow-x-auto border-b border-border p-3 md:flex-col md:overflow-visible md:border-b-0 md:border-r md:p-3">
                {SAMPLE_MEMORY_LAYERS.map((item) => {
                  const Icon = LAYER_ICONS[item.id];
                  const active = item.id === layerId;
                  return (
                    <button key={item.id} aria-pressed={active} onClick={() => setLayerId(item.id)} className={cn("flex min-w-max items-center gap-2.5 rounded-md border-l-2 px-3 py-2.5 text-left text-xs transition md:min-w-0 md:w-full", active ? "border-eco bg-eco/10 text-eco" : "border-transparent text-muted-foreground hover:bg-background/50 hover:text-foreground")}>
                      <Icon className={cn("h-4 w-4 shrink-0", item.tone === "eco" ? "text-eco" : item.tone === "signal-blue" ? "text-signal-blue" : "text-hypothesis")} />
                      <span className="label-mono">{item.label}</span>
                    </button>
                  );
                })}
                <p className="mt-auto hidden border-t border-border pt-3 text-[10px] leading-relaxed text-subtle md:block">Select a layer to compare its fictional historical traces.</p>
              </div>
              <MemoryCanvas layer={layer} year={year} />
            </div>
          </MemoryCard>
        </div>

        <aside className="min-w-0 space-y-4">
          <MemoryCard title="Historical memory snapshots" meta={<span className="label-mono text-subtle">03 samples</span>}>
            <div className="space-y-3 p-3">
              {SAMPLE_MEMORY_SNAPSHOTS.map((snapshot) => {
                const selected = snapshot.year === year;
                const related = snapshot.layer === layerId;
                return (
                  <button key={snapshot.id} aria-current={selected} onClick={() => { setYear(snapshot.year); setLayerId(snapshot.layer); }} className={cn("grid w-full grid-cols-[minmax(0,1fr)_92px] items-center gap-3 rounded-lg border-l-2 border bg-background/35 p-3 text-left transition", selected ? "border-eco/40 border-l-eco bg-eco/5" : related ? "border-border border-l-signal-blue hover:bg-background/55" : "border-border border-l-hypothesis/60 hover:bg-background/55")}>
                    <span className="min-w-0">
                      <span className={cn("font-mono text-xs", selected ? "text-eco" : "text-muted-foreground")}>{snapshot.year}</span>
                      <span className="mt-1 block text-sm font-medium leading-snug text-foreground">{snapshot.title}</span>
                      <span className="mt-2 block"><StateBadge state={snapshot.state} /></span>
                    </span>
                    <SnapshotThumbnail snapshot={snapshot} />
                  </button>
                );
              })}
            </div>
            {selectedSnapshot && <p className="border-t border-border px-4 py-3 text-xs leading-relaxed text-muted-foreground">{selectedSnapshot.detail}</p>}
          </MemoryCard>

          <MemoryCard title="City Intelligence Assistant" meta={<Bot className="h-4 w-4 text-signal-blue" />}>
            <div className="p-4">
              <p className="text-sm leading-relaxed text-foreground/90">For the <span className="text-eco">{year} {layer.label.toLowerCase()}</span> view, the sample assistant {layer.assistant.focus}.</p>
              <div className="label-mono mt-4 text-muted-foreground">Cross-layer correlations</div>
              <ul className="mt-2 space-y-2">
                {layer.assistant.correlations.map((item, index) => <li key={item} className="flex gap-2 text-xs leading-relaxed text-foreground/85"><span className={cn("mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full", index === 0 ? "bg-signal-blue" : "bg-hypothesis")} />{item}</li>)}
              </ul>
              <div className="mt-4 rounded-md border border-signal-blue/30 bg-signal-blue/5 p-3">
                <div className="label-mono text-signal-blue">Review question</div>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{layer.assistant.question}</p>
              </div>
              <p className="mt-3 text-[10px] leading-relaxed text-subtle">Sample assistant output. Correlations are illustrative and require human validation.</p>
            </div>
          </MemoryCard>
        </aside>
      </div>

      <p className="max-w-3xl text-[10px] leading-relaxed text-subtle">Experimental research prototype. All years, traces, snapshots and assistant notes on this page are fictional samples — not live or historical city data. Signals are not predictions and require human validation.</p>

      <Sheet open={connectOpen} onOpenChange={setConnectOpen}>
        <SheetContent>
          <SheetHeader><SheetTitle>Connect historical data</SheetTitle><SheetDescription>Build City Memory from your own historical records. Until then, this workspace displays a fictional sample memory only.</SheetDescription></SheetHeader>
          <div className="mt-6 space-y-3 px-4">
            {["Earth observation archives", "Infrastructure & public works records", "Mobility & event history", "Sensor & field observations"].map((source) => <div key={source} className="flex items-center gap-3 rounded-lg border border-border p-3 text-sm"><Database className="h-4 w-4 text-signal-blue" />{source}</div>)}
            <Link to="/data" className="premium-glow mt-4 inline-flex w-full items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Go to Data sources</Link>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
