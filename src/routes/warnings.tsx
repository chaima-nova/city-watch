import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { CalendarClock, CheckSquare, FileSearch, Maximize2, ShieldCheck, WifiOff } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { getWarningScenario, SAMPLE_WARNING_SCENARIOS, WARNING_DOMAINS, WARNING_METRICS, type WarningDomain, type WarningScenarioId } from "@/lib/data/sample-warnings";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/warnings")({
  head: () => seo("Early Warning", "Surface emerging cross-domain signals without pretending to know the future."),
  component: Warnings,
});

const R = 26;
const C = 2 * Math.PI * R;

function Ring({ value }: { value: number }) {
  return (
    <svg viewBox="0 0 64 64" className="h-14 w-14 -rotate-90" role="img" aria-label={`${value}% historical similarity, sample value`}>
      <circle cx="32" cy="32" r={R} fill="none" stroke="var(--border)" strokeWidth="5" />
      <circle cx="32" cy="32" r={R} fill="none" stroke="var(--eco)" strokeWidth="5" strokeLinecap="round" strokeDasharray={`${(value / 100) * C} ${C}`} style={{ filter: "drop-shadow(0 0 4px var(--eco))" }} />
    </svg>
  );
}

function WarningMap({ scenarioId, active, onSelect }: { scenarioId: WarningScenarioId; active: WarningDomain | null; onSelect: (d: WarningDomain | null) => void }) {
  const s = getWarningScenario(scenarioId);
  const color = (id: WarningDomain) => WARNING_DOMAINS.find((d) => d.id === id)?.color ?? "var(--eco)";
  return (
    <div className="glass relative overflow-hidden rounded-xl">
      <svg viewBox="0 0 800 360" className="block h-auto w-full bg-background/40" role="img" aria-label={`Illustrative multi-domain anomaly map for ${s.area}`}>
        <defs>
          <pattern id="warn-grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="var(--border)" strokeOpacity=".45" strokeWidth=".6" /></pattern>
          {WARNING_DOMAINS.map((d) => <radialGradient key={d.id} id={`glow-${d.id}`}><stop offset="0" stopColor={d.color} stopOpacity=".75" /><stop offset="1" stopColor={d.color} stopOpacity="0" /></radialGradient>)}
        </defs>
        <rect width="800" height="360" fill="url(#warn-grid)" />
        {[[0, 300, 800, 60], [80, 0, 520, 360], [0, 120, 800, 230], [300, 0, 720, 360], [0, 40, 560, 360]].map(([a, b, c, d], i) => <line key={i} x1={a} y1={b} x2={c} y2={d} stroke="var(--muted-foreground)" strokeOpacity=".22" strokeWidth={i === 0 ? 7 : 2} />)}
        <path d="M0 110C120 140 160 60 300 92S470 190 560 150 700 70 800 105" fill="none" stroke="var(--signal-blue)" strokeOpacity=".55" strokeWidth="5" />
        <line x1="40" y1="330" x2="780" y2="40" stroke="var(--eco)" strokeWidth="2" strokeDasharray="5 6" style={{ filter: "drop-shadow(0 0 5px var(--eco))" }} />
        {s.zones.map((z) => (
          <g key={z.id} className="cursor-pointer transition-opacity duration-300" opacity={active && active !== z.id ? 0.18 : 1} onClick={() => onSelect(active === z.id ? null : z.id)}>
            <polygon points={z.polygon} fill={color(z.id)} fillOpacity=".07" stroke={color(z.id)} strokeOpacity=".8" strokeWidth={active === z.id ? 2.5 : 1.2} />
            <circle cx={z.x} cy={z.y} r="62" fill={`url(#glow-${z.id})`} />
            <circle cx={z.x} cy={z.y} r="5" fill={color(z.id)} />
          </g>
        ))}
        <text x="24" y="340" fill="var(--muted-foreground)" fontSize="11" fontFamily="var(--font-mono)">{s.area.toUpperCase()} · ILLUSTRATIVE</text>
      </svg>
      <div className="absolute right-3 top-3 flex items-center gap-2 rounded-lg border border-border bg-background/80 px-3 py-2 backdrop-blur">
        <div><div className="font-display text-xl font-semibold text-eco">{WARNING_METRICS.historicalSimilarity}%</div><div className="text-[10px] leading-tight text-muted-foreground">Historical<br />Similarity</div></div>
        <Ring value={WARNING_METRICS.historicalSimilarity} />
      </div>
      <div className="flex flex-wrap gap-2 border-t border-border p-3" role="group" aria-label="Map layers">
        {WARNING_DOMAINS.map((d) => (
          <button key={d.id} type="button" aria-pressed={active === d.id} onClick={() => onSelect(active === d.id ? null : d.id)} className={cn("rounded-full border px-3 py-1 text-[11px] transition", active === d.id ? "border-eco bg-eco/10 text-foreground" : "border-border text-muted-foreground hover:text-foreground")}>
            <span className="mr-1.5 inline-block h-2 w-2 rounded-full" style={{ background: d.color }} />{d.short}
          </button>
        ))}
      </div>
      {active && <p className="border-t border-border px-4 py-2 text-xs text-muted-foreground">{s.zones.find((z) => z.id === active)?.note}</p>}
    </div>
  );
}

function TrendChart({ scenarioId, active }: { scenarioId: WarningScenarioId; active: WarningDomain | null }) {
  const pts = getWarningScenario(scenarioId).trends;
  const x = (h: number) => 44 + (h / 24) * 730;
  const y = (v: number) => 210 - ((v - 20) / 70) * 180;
  const path = (k: WarningDomain) => pts.map((p, i) => {
    if (i === 0) return `M${x(p.hour)},${y(p[k])}`;
    const q = pts[i - 1] ?? p; const mx = (x(q.hour) + x(p.hour)) / 2;
    return `C${mx},${y(q[k])} ${mx},${y(p[k])} ${x(p.hour)},${y(p[k])}`;
  }).join(" ");
  return (
    <section className="glass rounded-xl p-4">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
        <span className="label-mono text-muted-foreground">Cross-domain trends · sample 24h</span>
        {WARNING_DOMAINS.map((d) => <span key={d.id} className="text-[11px] text-muted-foreground"><span className="mr-1 inline-block h-2 w-2 rounded-full" style={{ background: d.color }} />{d.label}</span>)}
      </div>
      <svg viewBox="0 0 800 240" className="mt-2 block h-auto w-full" role="img" aria-label="Illustrative cross-domain indicator trends">
        {[20, 40, 60, 80].map((v) => <g key={v}><line x1="44" x2="774" y1={y(v)} y2={y(v)} stroke="var(--border)" strokeOpacity=".6" /><text x="10" y={y(v) + 4} fill="var(--subtle)" fontSize="11">{v}</text></g>)}
        {pts.map((p) => <text key={p.hour} x={x(p.hour)} y="234" textAnchor="middle" fill="var(--subtle)" fontSize="11">{String(p.hour).padStart(2, "0")}</text>)}
        {WARNING_DOMAINS.map((d) => (
          <g key={d.id} opacity={active && active !== d.id ? 0.18 : 1} className="transition-opacity duration-300">
            <path d={path(d.id)} fill="none" stroke={d.color} strokeWidth="2.4" style={{ filter: `drop-shadow(0 0 4px ${d.color})` }} />
            {pts.map((p) => <circle key={p.hour} cx={x(p.hour)} cy={y(p[d.id])} r="3.5" fill="var(--background)" stroke={d.color} strokeWidth="2" />)}
          </g>
        ))}
      </svg>
    </section>
  );
}

function Tile({ icon: Icon, label, value, tone = "text-eco" }: { icon: typeof CalendarClock; label: string; value: React.ReactNode; tone?: string }) {
  return (
    <div className="glass rounded-xl p-4">
      <div className="flex items-center gap-2 text-sm text-muted-foreground"><Icon className="h-4 w-4 shrink-0" />{label}</div>
      <div className={cn("mt-1 font-display text-2xl font-semibold sm:text-3xl", tone)}>{value}</div>
    </div>
  );
}

function Warnings() {
  const [id, setId] = useState<WarningScenarioId>("EW-01");
  const [layer, setLayer] = useState<WarningDomain | null>(null);
  const [drawer, setDrawer] = useState<"evidence" | "validation" | null>(null);
  const [queued, setQueued] = useState<WarningScenarioId[]>([]);
  const s = getWarningScenario(id);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex max-w-full gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Sample warning scenarios">
          {SAMPLE_WARNING_SCENARIOS.map((sc) => (
            <button key={sc.id} role="tab" aria-selected={sc.id === id} onClick={() => { setId(sc.id); setLayer(null); }} className={cn("shrink-0 rounded-full border px-4 py-2 text-xs transition", sc.id === id ? "border-eco/70 bg-eco/10 text-foreground shadow-[0_0_18px_color-mix(in_oklab,var(--eco)_25%,transparent)]" : "border-border bg-card/50 text-muted-foreground hover:text-foreground")}>
              <span className="text-muted-foreground">{sc.id}</span> {sc.short} <span className="hidden xl:inline">({sc.domains})</span>
            </button>
          ))}
        </div>
        <span className="label-mono flex items-center gap-2 rounded border border-eco/50 bg-eco/10 px-3 py-1.5 text-eco"><span className="h-1.5 w-1.5 rounded-full bg-eco" />Sample scenario • Active</span>
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.55fr)_minmax(340px,1fr)]">
        <div className="min-w-0 space-y-4">
          <div>
            <div className="label-mono text-eco-mid">Early warning</div>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight">Early Warning</h1>
            <p className="mt-1 text-sm text-muted-foreground">«Surface emerging signals without pretending to know the future.»</p>
            <p className="mt-2 text-xs text-subtle">{s.id}: {s.title} — {s.area} · {s.domains} · Illustrative example — not live data</p>
          </div>
          <WarningMap scenarioId={id} active={layer} onSelect={setLayer} />
          <TrendChart scenarioId={id} active={layer} />
        </div>

        <div className="min-w-0 space-y-4 xl:pt-1">
          <div className="grid grid-cols-2 gap-3">
            <Tile icon={CalendarClock} label="Lead Time" value={WARNING_METRICS.leadTime} />
            <Tile icon={ShieldCheck} label="Historical Similarity" value={`${WARNING_METRICS.historicalSimilarity}%`} />
            <Tile icon={Maximize2} label="Affected Zone" value={<>{WARNING_METRICS.affectedZone} km²</>} />
            <Tile icon={WifiOff} label="Data Completeness" tone="text-warn" value={<>{WARNING_METRICS.completeness}% <span className="text-base">· {WARNING_METRICS.sensorGaps} sensor gaps</span></>} />
          </div>
          <section className="glass grid gap-4 rounded-xl p-4 sm:grid-cols-2">
            <div>
              <h2 className="label-mono text-muted-foreground">What EcoGuardian knows</h2>
              <ul className="mt-3 space-y-2 text-sm">{s.observations.map((o) => <li key={o} className="flex gap-2"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-eco" />{o}</li>)}</ul>
            </div>
            <div>
              <h2 className="label-mono text-muted-foreground">What EcoGuardian does not know</h2>
              <ul className="mt-3 space-y-2 text-sm">{s.unknowns.map((o) => <li key={o} className="flex gap-2"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-warn" />{o}</li>)}</ul>
            </div>
          </section>
          <section className="glass rounded-xl p-4">
            <h2 className="label-mono text-muted-foreground">Signal details</h2>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              {[["Signal status", "Emerging signal"], ["Affected area", s.area], ["Validation", queued.includes(id) ? "Review requested" : "Not validated"]].map(([k, v]) => (
                <div key={k} className="rounded-lg border border-border px-3 py-2"><div className="text-[11px] text-muted-foreground">{k}</div><div className="text-sm">{v}</div></div>
              ))}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-border pt-4">
              <button onClick={() => setDrawer("evidence")} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-border bg-card/50 text-sm transition hover:border-signal-blue/50"><FileSearch className="h-4 w-4" />View Evidence</button>
              <button onClick={() => setDrawer("validation")} className="premium-glow inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-primary text-sm font-semibold text-primary-foreground transition hover:brightness-105"><CheckSquare className="h-4 w-4" />Human Validation</button>
            </div>
          </section>
          <p className="text-[11px] text-subtle">Fictional sample scenario. Signals are not predictions and require human validation.</p>
        </div>
      </div>

      <Sheet open={drawer !== null} onOpenChange={(o) => !o && setDrawer(null)}>
        <SheetContent className="glass w-full overflow-y-auto sm:max-w-md">
          <SheetHeader>
            <SheetTitle>{drawer === "evidence" ? "Evidence" : "Human Validation"} · {s.id}</SheetTitle>
            <SheetDescription>{s.title} — {s.area}. Illustrative example — not live data.</SheetDescription>
          </SheetHeader>
          {drawer === "evidence" ? (
            <div className="mt-6 space-y-3">
              {s.evidence.map((e) => <div key={e.domain} className="rounded-lg border border-border p-3"><div className="label-mono text-signal-blue">{e.domain}</div><div className="mt-1 text-xs text-muted-foreground">{e.source}</div><p className="mt-2 text-sm">{e.finding}</p></div>)}
              <Link to="/evidence" className="inline-flex text-sm text-eco hover:underline">Open Evidence Explorer →</Link>
            </div>
          ) : (
            <div className="mt-6 space-y-4 text-sm">
              <p className="text-muted-foreground">A reviewer must examine contributing observations, sensor gaps and unknowns before this signal can be treated as validated.</p>
              <ul className="space-y-2">{["Check sensor gaps", "Review cross-domain evidence", "Record uncertainty and decision"].map((x) => <li key={x} className="rounded border border-border px-3 py-2">{x}</li>)}</ul>
              <button disabled={queued.includes(id)} onClick={() => setQueued((q) => [...q, id])} className="w-full rounded-md bg-primary px-4 py-2.5 font-semibold text-primary-foreground disabled:opacity-50">
                {queued.includes(id) ? "Review requested (preview only)" : "Request human review"}
              </button>
              <p className="text-[11px] text-subtle">Preview only — no request is sent or stored.</p>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
