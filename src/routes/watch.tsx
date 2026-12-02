import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Bot, Check, ClipboardCheck, Database, Lightbulb, MapPinned, X } from "lucide-react";
import { PageHeader, StateBadge } from "@/components/eco/ui";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import {
  SAMPLE_DISTRICTS, SAMPLE_INTERVENTIONS, SAMPLE_ITEMS, SAMPLE_LAYERS, SAMPLE_SIGNALS,
  type SampleLayer, type SampleTab,
} from "@/lib/data/sample-watch";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/watch")({
  head: () => seo("City Watch", "A spatial view of observations, changes and emerging signals."),
  component: Watch,
});

const TABS: SampleTab[] = ["observations", "anomalies", "areas", "temporal", "signals"];
const LAYER_COLOR: Record<SampleLayer, string> = {
  heat: "var(--warn)", vegetation: "var(--eco)", water: "var(--signal-blue)", mobility: "var(--hypothesis)", infrastructure: "var(--muted-foreground)",
};

function Watch() {
  const [connectOpen, setConnectOpen] = useState(false);
  const [tab, setTab] = useState<SampleTab>("signals");
  const [layers, setLayers] = useState<SampleLayer[]>(["heat", "vegetation", "mobility"]);
  const [signalId, setSignalId] = useState("s1");
  const [assistant, setAssistant] = useState<"intelligence" | "followup">("intelligence");
  const [interventionId, setInterventionId] = useState("i1");
  const [view, setView] = useState<"before" | "after">("before");
  const [decision, setDecision] = useState<Record<string, string>>({});

  const signal = SAMPLE_SIGNALS.find((s) => s.id === signalId)!;
  const intervention = SAMPLE_INTERVENTIONS.find((i) => i.id === interventionId)!;
  const visible = SAMPLE_ITEMS.filter((i) => layers.includes(i.layer));
  const toggleLayer = (l: SampleLayer) => setLayers((p) => (p.includes(l) ? p.filter((x) => x !== l) : [...p, l]));

  return (
    <div className="space-y-5 pb-4">
      <PageHeader eyebrow="City Watch" title="City Watch" subtitle="A spatial view of observations, changes and emerging signals." right={
        <div className="flex flex-col items-end gap-2">
          <span className="label-mono rounded-full border border-signal-blue/40 bg-signal-blue/10 px-3 py-1 text-signal-blue">Sample spatial data</span>
          <div role="group" aria-label="Mode" className="flex rounded-lg border border-border bg-background/50 p-1">
            <button aria-pressed={!connectOpen} onClick={() => setConnectOpen(false)} className={cn("rounded-md px-3 py-1.5 text-xs transition", !connectOpen ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground")}>Sample City View</button>
            <button aria-pressed={connectOpen} onClick={() => setConnectOpen(true)} className={cn("rounded-md px-3 py-1.5 text-xs transition", connectOpen ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground")}>Connect Dataset</button>
          </div>
        </div>
      } />

      <div role="tablist" aria-label="Filter" className="flex flex-wrap gap-2">
        {TABS.map((t) => <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={cn("label-mono rounded-md border px-3 py-1.5 transition", tab === t ? "border-eco/60 bg-eco/10 text-eco" : "border-border text-muted-foreground hover:text-foreground")}>{t}</button>)}
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-4 min-w-0">
          <section className="glass overflow-hidden rounded-xl">
            <div className="flex flex-wrap gap-2 border-b border-border p-3">
              {SAMPLE_LAYERS.map((l) => <button key={l.id} aria-pressed={layers.includes(l.id)} onClick={() => toggleLayer(l.id)} className={cn("flex items-center gap-2 rounded-full border px-3 py-1 text-xs transition", layers.includes(l.id) ? "border-foreground/30 bg-background/70 text-foreground" : "border-border text-muted-foreground opacity-60")}><span className="h-2 w-2 rounded-full" style={{ background: LAYER_COLOR[l.id] }} />{l.label}</button>)}
            </div>
            <div className="relative grid-bg">
              <svg viewBox="0 0 660 400" className="block h-auto w-full" role="img" aria-label="Sample city map">
                {[60, 120, 180].map((r) => <circle key={r} cx="330" cy="200" r={r * 1.6} fill="none" stroke="var(--border)" strokeDasharray="2 6" />)}
                <path d="M0,230 C150,200 260,260 400,215 S600,240 660,220" fill="none" stroke="var(--signal-blue)" strokeOpacity="0.35" strokeWidth="10" />
                {SAMPLE_DISTRICTS.map((d) => {
                  const on = layers.includes(d.layer);
                  const focus = tab === "areas" || (view === "after" && d.id === intervention.district);
                  return <g key={d.id}><path d={d.path} fill={on ? LAYER_COLOR[d.layer] : "var(--card)"} fillOpacity={on ? (view === "after" && d.id === intervention.district ? 0.08 : 0.18) : 0.3} stroke={focus ? "var(--eco)" : "var(--border)"} strokeWidth={focus ? 2 : 1} /></g>;
                })}
                {SAMPLE_DISTRICTS.map((d) => { const [x, y] = d.path.slice(1).split(" ")[0]!.split(",").map(Number); return <text key={d.id} x={x! + 16} y={y! + 26} fill="var(--muted-foreground)" fontSize="11">{d.name}</text>; })}
                {visible.map((i) => {
                  const hit = i.tabs.includes(tab);
                  const isSignal = i.kind === "signals";
                  const selected = isSignal && i.id === signalId;
                  return (
                    <g key={i.id} opacity={hit ? 1 : 0.25} className={isSignal ? "cursor-pointer" : undefined} onClick={isSignal ? () => setSignalId(i.id) : undefined} role={isSignal ? "button" : undefined} aria-label={isSignal ? i.label : undefined}>
                      {(selected || (hit && i.kind === "anomalies")) && <circle cx={i.x} cy={i.y} r="16" fill="none" stroke={i.kind === "anomalies" ? "var(--warn)" : "var(--eco)"} strokeOpacity="0.6"><animate attributeName="r" values="10;20;10" dur="2.4s" repeatCount="indefinite" /></circle>}
                      {isSignal ? <rect x={i.x - 6} y={i.y - 6} width="12" height="12" transform={`rotate(45 ${i.x} ${i.y})`} fill={selected ? "var(--eco)" : "var(--background)"} stroke="var(--eco)" strokeWidth="2" />
                        : <circle cx={i.x} cy={i.y} r="5" fill={i.kind === "anomalies" ? "var(--warn)" : "var(--signal-blue)"} />}
                      <title>{i.label} (sample)</title>
                    </g>
                  );
                })}
              </svg>
              <span className="label-mono absolute bottom-3 left-3 rounded border border-border bg-background/70 px-2 py-1 text-muted-foreground">Sample city · not live data</span>
            </div>
          </section>

          <section className="glass rounded-xl p-4" aria-label="Scenario preview">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2"><MapPinned className="h-4 w-4 text-eco" /><span className="label-mono text-muted-foreground">Before / After scenario · sample</span></div>
              <div className="flex rounded-lg border border-border p-1">
                {(["before", "after"] as const).map((v) => <button key={v} aria-pressed={view === v} onClick={() => setView(v)} className={cn("rounded-md px-3 py-1 text-xs", view === v ? "bg-signal-blue/20 text-signal-blue" : "text-muted-foreground")}>{v === "before" ? "Before" : "Projected After"}</button>)}
              </div>
            </div>
            <div className="mt-3 grid gap-3 md:grid-cols-[220px_minmax(0,1fr)]">
              <select aria-label="Sample intervention" value={interventionId} onChange={(e) => { setInterventionId(e.target.value); setView("before"); }} className="rounded-md border border-border bg-field-recessed px-3 py-2 text-sm text-foreground focus:border-signal-blue focus:outline-hidden">
                {SAMPLE_INTERVENTIONS.map((i) => <option key={i.id} value={i.id}>{i.name}</option>)}
              </select>
              <p className="text-sm text-foreground/90">{view === "before" ? intervention.before : intervention.after}</p>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {[["Apply", Check], ["Reject", X], ["Suggest Alternative", Lightbulb]].map(([label, Icon]) => { const L = label as string; const I = Icon as typeof Check; return <button key={L} aria-pressed={decision[interventionId] === L} onClick={() => setDecision((d) => ({ ...d, [interventionId]: L }))} className={cn("flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs transition", decision[interventionId] === L ? "border-eco/60 bg-eco/10 text-eco" : "border-border text-muted-foreground hover:text-foreground")}><I className="h-3.5 w-3.5" />{L}</button>; })}
              {decision[interventionId] && <span className="text-xs text-muted-foreground">Marked “{decision[interventionId]}” in this preview only — nothing is sent or saved.</span>}
            </div>
          </section>
        </div>

        <aside className="space-y-4">
          <section className="glass rounded-xl">
            <header className="border-b border-border px-4 py-2.5 label-mono text-muted-foreground">Active signals · sample</header>
            <ul className="divide-y divide-border">
              {SAMPLE_SIGNALS.map((s) => <li key={s.id}><button onClick={() => setSignalId(s.id)} aria-current={s.id === signalId} className={cn("w-full px-4 py-3 text-left transition", s.id === signalId ? "bg-eco/5" : "hover:bg-background/40", tab === "signals" ? "" : "opacity-80")}><div className="flex items-center justify-between gap-2"><StateBadge state={s.state} /><span className="text-[11px] text-muted-foreground">{s.district}</span></div><div className="mt-2 text-sm text-foreground">{s.title}</div></button></li>)}
            </ul>
          </section>

          <section className="glass rounded-xl p-4">
            <div className="label-mono text-muted-foreground">Evidence notes</div>
            <ul className="mt-3 space-y-2">{signal.evidence.map((e) => <li key={e} className="flex gap-2 text-xs leading-relaxed text-foreground/85"><span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-signal-blue" />{e}</li>)}</ul>
          </section>

          <section className="glass rounded-xl">
            <div role="tablist" className="grid grid-cols-2 border-b border-border">
              <button role="tab" aria-selected={assistant === "intelligence"} onClick={() => setAssistant("intelligence")} className={cn("flex items-center justify-center gap-1.5 px-2 py-2.5 text-xs", assistant === "intelligence" ? "text-signal-blue" : "text-muted-foreground")}><Bot className="h-3.5 w-3.5" />City Intelligence</button>
              <button role="tab" aria-selected={assistant === "followup"} onClick={() => setAssistant("followup")} className={cn("flex items-center justify-center gap-1.5 px-2 py-2.5 text-xs", assistant === "followup" ? "text-eco" : "text-muted-foreground")}><ClipboardCheck className="h-3.5 w-3.5" />City Follow-up</button>
            </div>
            <div className="p-4">
              {assistant === "intelligence" ? (
                <><p className="text-[11px] text-muted-foreground">Investigating causes & options</p><ul className="mt-3 space-y-2">{signal.intelligence.map((t) => <li key={t} className="rounded-md border border-border bg-background/40 px-3 py-2 text-xs text-foreground/90">{t}</li>)}</ul></>
              ) : (
                <><p className="text-[11px] text-muted-foreground">Implementation status & post-change checks</p><ul className="mt-3 space-y-2">{signal.followUp.map((f) => <li key={f.step} className="flex items-center justify-between gap-2 rounded-md border border-border bg-background/40 px-3 py-2 text-xs"><span className="text-foreground/90">{f.step}</span><span className={cn("label-mono", f.status === "done" ? "text-eco" : f.status === "in progress" ? "text-signal-blue" : "text-muted-foreground")}>{f.status}</span></li>)}</ul></>
              )}
              <p className="mt-3 text-[10px] text-subtle">Sample assistant output for preview — not generated from live data.</p>
            </div>
          </section>
        </aside>
      </div>

      <p className="text-[10px] leading-relaxed text-subtle">Experimental research prototype. Sample spatial data shown for illustration only; every signal requires human validation.</p>

      <Sheet open={connectOpen} onOpenChange={setConnectOpen}>
        <SheetContent>
          <SheetHeader><SheetTitle>Connect a dataset</SheetTitle><SheetDescription>Bring your own city data into City Watch. Until a dataset is connected, this page shows sample data only.</SheetDescription></SheetHeader>
          <div className="mt-6 space-y-3 px-4">
            {["Satellite & Earth observation", "Mobility & transit feeds", "Infrastructure & utilities", "Environmental sensors"].map((s) => <div key={s} className="flex items-center gap-3 rounded-lg border border-border p-3 text-sm"><Database className="h-4 w-4 text-signal-blue" />{s}</div>)}
            <Link to="/data" className="premium-glow mt-4 inline-flex w-full items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Go to Data sources</Link>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
