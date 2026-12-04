import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowDown, ArrowRight, Bot, Database, Search, Send } from "lucide-react";
import { PageHeader, StateBadge } from "@/components/eco/ui";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { SAMPLE_CANDIDATES } from "@/lib/data/sample-discovery";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/discoveries")({
  head: () => seo("Discovery Engine", "Find changes and relationships humans did not explicitly ask for."),
  component: Discoveries,
});

const TONE = {
  eco: "border-eco/50 bg-eco/10 text-eco",
  "signal-blue": "border-signal-blue/50 bg-signal-blue/10 text-signal-blue",
  hypothesis: "border-hypothesis/50 bg-hypothesis/10 text-hypothesis",
} as const;

function Card({ title, meta, children, className }: { title: string; meta?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return <section className={cn("glass rounded-xl", className)}><header className="flex items-center justify-between gap-2 border-b border-border px-4 py-2.5"><span className="label-mono text-muted-foreground">{title}</span>{meta}</header><div className="p-4">{children}</div></section>;
}

function Discoveries() {
  const [connectOpen, setConnectOpen] = useState(false);
  const [id, setId] = useState("c1");
  const [inspect, setInspect] = useState(false);
  const [review, setReview] = useState<Record<string, boolean>>({});
  const c = SAMPLE_CANDIDATES.find((x) => x.id === id)!;
  const pct = Math.round(Number(c.spatial) * 100);

  return (
    <div className="space-y-5 pb-4">
      <PageHeader eyebrow="Discovery" title="Discovery Engine" subtitle="Find changes and relationships humans did not explicitly ask for." right={
        <div className="flex flex-col items-end gap-2">
          <span className="label-mono rounded-full border border-signal-blue/40 bg-signal-blue/10 px-3 py-1 text-signal-blue">Sample discovery run · Illustrative</span>
          <div role="group" aria-label="Mode" className="flex rounded-lg border border-border bg-background/50 p-1">
            <button aria-pressed={!connectOpen} onClick={() => setConnectOpen(false)} className={cn("rounded-md px-3 py-1.5 text-xs transition", !connectOpen ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground")}>Sample Run</button>
            <button aria-pressed={connectOpen} onClick={() => setConnectOpen(true)} className={cn("rounded-md px-3 py-1.5 text-xs transition", connectOpen ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground")}>Connect Data</button>
          </div>
        </div>
      } />

      <div className="grid gap-5 xl:grid-cols-[minmax(0,65fr)_minmax(0,35fr)]">
        <div className="min-w-0 space-y-4">
          <Card title="Candidate discovery matrix" meta={<span className="label-mono text-subtle">{c.title}</span>}>
            <div className="space-y-1">
              {c.variables.map((v, i) => (
                <div key={v.slot}>
                  <div className="grid items-center gap-2 md:grid-cols-[minmax(0,1.2fr)_auto_minmax(0,0.8fr)_auto_minmax(0,1fr)]">
                    <div className={cn("rounded-md border px-3 py-2 text-sm", TONE[v.tone])}>Variable {v.slot}: {v.name}</div>
                    <ArrowRight className="hidden h-4 w-4 text-muted-foreground md:block" />
                    <div className="rounded-md border border-border bg-background/50 px-3 py-2 text-center text-sm">Observed variable</div>
                    <ArrowRight className="hidden h-4 w-4 text-muted-foreground md:block" />
                    <div className="rounded-md border border-border bg-background/30 px-3 py-2 text-xs text-muted-foreground">{v.stats}</div>
                  </div>
                  {i < 2 && <ArrowDown className="mx-auto my-1 h-3.5 w-3.5 text-muted-foreground/60 md:ml-[46%]" />}
                </div>
              ))}
            </div>
          </Card>

          <div className="grid gap-4 md:grid-cols-3">
            <Card title="Spatial relationship" meta={<span className="label-mono rounded border border-eco/50 px-1.5 text-eco">Sample</span>}>
              <div className="font-display text-3xl text-eco">{c.spatial}<span className="ml-2 text-base text-foreground">correlation</span></div>
              <svg viewBox="0 0 200 80" className="mt-3 h-20 w-full rounded-md border border-border bg-background/40" aria-hidden>
                {[20, 40, 60].map((y) => <line key={y} x1="0" x2="200" y1={y} y2={y} stroke="var(--border)" />)}
                <circle cx="70" cy="40" r={10 + pct / 6} fill="var(--signal-blue)" fillOpacity="0.25" />
                <circle cx="120" cy="45" r={8 + pct / 7} fill="var(--hypothesis)" fillOpacity="0.3" />
              </svg>
            </Card>
            <Card title="Temporal relationship">
              <div className="font-display text-3xl text-signal-blue">{c.temporal}<span className="ml-2 text-base text-foreground">lag</span></div>
              <svg viewBox="0 0 200 80" className="mt-3 h-20 w-full" aria-hidden>
                <path d="M0,75 C60,75 80,15 110,15 S160,70 200,70" fill="none" stroke="var(--signal-blue)" strokeWidth="2" />
                <line x1="110" x2="110" y1="0" y2="80" stroke="var(--border)" /><circle cx="110" cy="15" r="4" fill="var(--signal-blue)" />
              </svg>
            </Card>
            <Card title="Historical similarity">
              <div className="font-display text-3xl text-eco">{c.historical}%<span className="ml-2 text-base text-foreground">pattern match</span></div>
              <div className="mt-5 h-2 overflow-hidden rounded-full bg-background/60"><div className="h-full rounded-full bg-primary transition-all" style={{ width: `${c.historical}%` }} /></div>
              <p className="mt-3 text-[11px] text-muted-foreground">Similarity to past sample episodes</p>
            </Card>
          </div>

          <Card title="Evidence breakdown">
            <ul className="grid gap-3 md:grid-cols-3">
              {c.evidence.map((e) => <li key={e.label} className="flex items-center justify-between gap-2 rounded-md border border-border bg-background/40 px-3 py-2.5 text-sm"><span className="min-w-0">{e.label}</span><span className={cn("label-mono shrink-0 rounded-full border px-2 py-0.5", TONE[e.tone])}>{e.status}</span></li>)}
            </ul>
          </Card>
        </div>

        <aside className="space-y-4">
          <Card title="Candidate discoveries">
            <ul className="space-y-3">
              {SAMPLE_CANDIDATES.map((x) => (
                <li key={x.id} className={cn("rounded-lg border-l-2 border bg-background/40 p-3 transition", x.id === id ? "border-l-eco border-eco/30" : "border-l-border border-border")}>
                  <button onClick={() => { setId(x.id); setInspect(false); }} className="w-full text-left" aria-current={x.id === id}>
                    <div className="text-sm font-medium text-foreground">{x.title}</div>
                    <div className="mt-2 flex flex-wrap gap-1.5">{x.states.map((s) => <StateBadge key={s} state={s} />)}</div>
                  </button>
                  {x.id === id && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button aria-pressed={inspect} onClick={() => setInspect((v) => !v)} className={cn("flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs", inspect ? "border-signal-blue/60 text-signal-blue" : "border-border text-muted-foreground hover:text-foreground")}><Search className="h-3.5 w-3.5" />Inspect Evidence</button>
                      <button aria-pressed={!!review[x.id]} onClick={() => setReview((r) => ({ ...r, [x.id]: true }))} className={cn("flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs", review[x.id] ? "border-eco/60 bg-eco/10 text-eco" : "border-border text-muted-foreground hover:text-foreground")}><Send className="h-3.5 w-3.5" />{review[x.id] ? "Queued for review" : "Send for Human Review"}</button>
                    </div>
                  )}
                  {x.id === id && inspect && <ul className="mt-3 space-y-1 border-t border-border pt-3">{x.evidence.map((e) => <li key={e.label} className="text-xs text-muted-foreground">{e.label}: <span className="text-foreground">{e.status}</span></li>)}</ul>}
                  {x.id === id && review[x.id] && <p className="mt-2 text-[10px] text-subtle">Preview only — no review request is sent.</p>}
                </li>
              ))}
            </ul>
          </Card>

          <Card title="City Intelligence Assistant" meta={<Bot className="h-4 w-4 text-signal-blue" />}>
            <p className="text-sm text-foreground/90">{c.assistant.focus}</p>
            <div className="label-mono mt-4 text-muted-foreground">Potential causes</div>
            <ul className="mt-2 space-y-1.5">{c.assistant.causes.map((t) => <li key={t} className="flex gap-2 text-xs text-foreground/85"><span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-hypothesis" />{t}</li>)}</ul>
            <div className="label-mono mt-4 text-muted-foreground">Questions to check</div>
            <ul className="mt-2 space-y-1.5">{c.assistant.questions.map((t) => <li key={t} className="rounded-md border border-border bg-background/40 px-2.5 py-1.5 text-xs">{t}</li>)}</ul>
            <p className="mt-3 text-[10px] text-subtle">Sample assistant output. Causes are hypotheses, not conclusions.</p>
          </Card>
        </aside>
      </div>

      <p className="text-[10px] leading-relaxed text-subtle">Illustrative sample run — not live data. Every candidate discovery requires human validation before it is treated as evidence.</p>

      <Sheet open={connectOpen} onOpenChange={setConnectOpen}>
        <SheetContent>
          <SheetHeader><SheetTitle>Connect historical data</SheetTitle><SheetDescription>Discovery runs need historical city data. Until a dataset is connected, this page shows an illustrative sample run.</SheetDescription></SheetHeader>
          <div className="mt-6 space-y-3 px-4">
            {["Earth observation history", "Infrastructure records", "Mobility history"].map((s) => <div key={s} className="flex items-center gap-3 rounded-lg border border-border p-3 text-sm"><Database className="h-4 w-4 text-signal-blue" />{s}</div>)}
            <Link to="/data" className="premium-glow mt-4 inline-flex w-full items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Go to Data sources</Link>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
