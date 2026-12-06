import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Check, ChevronLeft, ChevronRight, Download, FileDown, Search, ShieldCheck, X } from "lucide-react";
import {
  SAMPLE_EVIDENCE,
  SAMPLE_SCENARIO,
  type EvidencePreviewKind,
  type SampleEvidenceRecord,
} from "@/lib/data/sample-evidence";
import type { EpistemicState } from "@/lib/data/types";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/evidence")({
  head: () => seo("Evidence Explorer", "Inspect the observations, relationships and human review history behind a sample corridor-stress scenario."),
  component: Evidence,
});

type EvidenceFilter = "all" | EpistemicState;
const PAGE_SIZE = 6;
const COLUMNS = ["Observation", "Source", "Time", "Location", "Relationship", "Historical comparison"];
const TABLE_GRID = "md:grid-cols-[20px_minmax(120px,1.3fr)_minmax(88px,1fr)_minmax(62px,.7fr)_minmax(82px,.9fr)_minmax(104px,1.2fr)_minmax(72px,.8fr)]";

const FILTERS: { id: EvidenceFilter; label: string; count: number; className: string }[] = [
  { id: "all", label: "All", count: 24, className: "border-eco/60 bg-eco/10 text-eco" },
  { id: "observed", label: "Observed", count: 12, className: "border-signal-blue/60 bg-signal-blue/10 text-signal-blue" },
  { id: "discovered", label: "Discovered", count: 5, className: "border-hypothesis/60 bg-hypothesis/10 text-hypothesis" },
  { id: "inferred", label: "Inferred", count: 4, className: "border-warn/60 bg-warn/10 text-warn" },
  { id: "hypothesized", label: "Hypothesized", count: 2, className: "border-epistemic-pink/60 bg-epistemic-pink/10 text-epistemic-pink" },
  { id: "validated", label: "Validated", count: 1, className: "border-validated/60 bg-validated/10 text-validated" },
];

const STATE_STYLES: Record<EpistemicState, string> = {
  observed: "border-signal-blue/60 bg-signal-blue/10 text-signal-blue",
  discovered: "border-hypothesis/60 bg-hypothesis/10 text-hypothesis",
  inferred: "border-warn/60 bg-warn/10 text-warn",
  hypothesized: "border-epistemic-pink/60 bg-epistemic-pink/10 text-epistemic-pink",
  validated: "border-validated/60 bg-validated/10 text-validated",
};

const PREVIEW_COLORS: Record<EvidencePreviewKind, { from: string; to: string }> = {
  thermal: { from: "var(--warn)", to: "var(--hypothesis)" },
  mobility: { from: "var(--signal-blue)", to: "var(--eco)" },
  vegetation: { from: "var(--eco)", to: "var(--signal-blue)" },
  water: { from: "var(--signal-blue)", to: "var(--hypothesis)" },
  infrastructure: { from: "var(--hypothesis)", to: "var(--eco)" },
};

function EvidenceBadge({ state }: { state: EpistemicState }) {
  return <span className={cn("label-mono inline-flex w-max rounded-full border px-2 py-0.5 text-[9px]", STATE_STYLES[state])}>{state}</span>;
}

function EvidencePreview({ record }: { record: SampleEvidenceRecord }) {
  const colors = PREVIEW_COLORS[record.preview];
  return (
    <svg viewBox="0 0 320 150" className="h-36 w-full rounded-lg border border-border bg-background/60" role="img" aria-label={`Illustrative ${record.preview} preview for ${record.observation}`}>
      <defs>
        <linearGradient id={`evidence-preview-${record.id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={colors.from} stopOpacity="0.9" />
          <stop offset="1" stopColor={colors.to} stopOpacity="0.25" />
        </linearGradient>
        <pattern id={`evidence-grid-${record.id}`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="var(--border)" strokeWidth="0.7" />
        </pattern>
      </defs>
      <rect width="320" height="150" fill={`url(#evidence-grid-${record.id})`} />
      <path d="M20 123L39 48L88 18L154 29L192 12L268 39L301 98L249 137L164 119L91 143Z" fill={`url(#evidence-preview-${record.id})`} stroke={colors.from} strokeOpacity="0.75" />
      <path d="M42 112L79 52L134 43L180 62L227 35L277 77L239 112L174 96L112 125Z" fill="var(--background)" fillOpacity="0.42" stroke={colors.to} strokeWidth="1.5" />
      <path d="M4 119C75 83 108 122 164 78S251 62 318 34M60 3C99 46 142 47 185 96S254 113 292 146" fill="none" stroke={colors.to} strokeWidth="2" strokeOpacity="0.65" />
      {[[76, 72], [139, 48], [188, 88], [243, 63], [117, 111]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill={colors.from} stroke="var(--background)" strokeWidth="1.5" />)}
      <text x="14" y="139" fill="var(--muted-foreground)" fontSize="9" fontFamily="var(--font-mono)">ILLUSTRATIVE TILE · NOT SATELLITE DATA</text>
    </svg>
  );
}

function EvidenceRow({ record, selected, onSelect }: { record: SampleEvidenceRecord; selected: boolean; onSelect: () => void }) {
  return (
    <li className="px-1 py-0.5">
      <button aria-pressed={selected} onClick={onSelect} className={cn("w-full rounded-md border border-transparent text-left transition", selected ? "border-eco/70 bg-eco/10 shadow-[0_0_20px_color-mix(in_oklab,var(--eco)_12%,transparent)]" : "hover:border-border hover:bg-background/45")}>
        <div className="p-3 md:hidden">
          <div className="flex items-start justify-between gap-3"><span className="text-sm font-medium text-foreground">{record.observation}</span><EvidenceBadge state={record.state} /></div>
          <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 text-xs">
            <div><dt className="label-mono text-subtle">Source</dt><dd className="mt-1 text-muted-foreground">{record.source}</dd></div>
            <div><dt className="label-mono text-subtle">Time</dt><dd className="mt-1 text-muted-foreground">{record.time}</dd></div>
            <div><dt className="label-mono text-subtle">Location</dt><dd className="mt-1 text-muted-foreground">{record.location}</dd></div>
            <div><dt className="label-mono text-subtle">Historical</dt><dd className="mt-1 text-muted-foreground">{record.historical}</dd></div>
            <div className="col-span-2"><dt className="label-mono text-subtle">Relationship</dt><dd className="mt-1 text-muted-foreground">{record.relationship}</dd></div>
          </dl>
        </div>
        <div className={cn("hidden min-w-[600px] items-start gap-2 px-2 py-3 md:grid", TABLE_GRID)}>
          <span className={cn("mt-1 grid h-4 w-4 place-items-center rounded border", selected ? "border-eco bg-eco text-primary-foreground" : "border-border")}><Check className={cn("h-3 w-3", selected ? "opacity-100" : "opacity-0")} /></span>
          <span className="min-w-0"><span className="block text-xs font-medium leading-relaxed text-foreground">{record.observation}</span><span className="mt-1.5 block"><EvidenceBadge state={record.state} /></span></span>
          <span className="text-[11px] leading-relaxed text-muted-foreground">{record.source}</span>
          <span className="text-[11px] leading-relaxed text-muted-foreground">{record.time}</span>
          <span className="text-[11px] leading-relaxed text-muted-foreground">{record.location}</span>
          <span className="text-[11px] leading-relaxed text-muted-foreground">{record.relationship}</span>
          <span className="text-[11px] leading-relaxed text-muted-foreground">{record.historical}</span>
        </div>
      </button>
    </li>
  );
}

function DetailPane({ record, onClose }: { record: SampleEvidenceRecord; onClose: () => void }) {
  const [verified, setVerified] = useState(false);
  return (
    <section className="glass overflow-hidden rounded-xl xl:sticky xl:top-24" aria-label="Evidence detail">
      <header className="flex items-center justify-between border-b border-border px-4 py-3">
        <div><h2 className="font-display text-sm font-semibold">Evidence Detail</h2><div className="mt-1 flex items-center gap-1.5 text-[10px] text-eco"><ShieldCheck className="h-3.5 w-3.5" />Anomaly Verified · Sample</div></div>
        <button onClick={onClose} aria-label="Close evidence detail" className="rounded-md p-1.5 text-muted-foreground transition hover:bg-accent hover:text-foreground"><X className="h-4 w-4" /></button>
      </header>
      <div className="p-4">
        <h3 className="font-display text-lg font-medium leading-snug">{record.observation}</h3>
        <p className="label-mono mt-1 text-subtle">ID: {record.id}</p>
        <div className="mt-4"><EvidencePreview record={record} /></div>
        <dl className="mt-4 space-y-2.5 text-xs">
          <div className="grid grid-cols-[90px_1fr] gap-3"><dt className="text-muted-foreground">Source</dt><dd className="text-foreground">{record.source}</dd></div>
          <div className="grid grid-cols-[90px_1fr] gap-3"><dt className="text-muted-foreground">Resolution</dt><dd className="font-mono text-foreground">{record.resolution}</dd></div>
          <div className="grid grid-cols-[90px_1fr] gap-3"><dt className="text-muted-foreground">Sensor ID</dt><dd className="break-words font-mono text-[11px] text-foreground">{record.sensorId}</dd></div>
          <div className="grid grid-cols-[90px_1fr] items-center gap-3 border-t border-border pt-3"><dt className="text-muted-foreground">Confidence score</dt><dd className="font-display text-xl text-eco">{record.confidence ?? 92}% <span className="font-sans text-[10px] font-normal text-subtle">sample</span></dd></div>
        </dl>
        <div className="mt-5 border-t border-border pt-4">
          <h4 className="label-mono text-muted-foreground">Human peer validation history</h4>
          <ol className="mt-3 space-y-3">
            {record.validation.map((entry) => <li key={`${entry.reviewer}-${entry.action}`} className="relative border-l border-eco/40 pl-3"><span className="absolute -left-[3px] top-1 h-[5px] w-[5px] rounded-full bg-eco" /><div className="text-xs text-foreground">{entry.action}</div><div className="mt-1 text-[10px] text-muted-foreground">{entry.reviewer} · {entry.at}</div></li>)}
          </ol>
        </div>
        <button onClick={() => setVerified(true)} disabled={verified} className={cn("mt-5 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-md border px-3 py-2 text-sm font-medium transition", verified ? "border-eco/60 bg-eco/10 text-eco" : "border-border bg-secondary/50 text-foreground hover:border-eco/60")}><Check className="h-4 w-4" />{verified ? "Sample Verification Marked" : "Verify Observation"}</button>
        <p className="mt-2 text-center text-[10px] leading-relaxed text-subtle">Preview action only — no validation is saved or sent.</p>
      </div>
    </section>
  );
}

function Evidence() {
  const [filter, setFilter] = useState<EvidenceFilter>("all");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(0);
  const [selectedId, setSelectedId] = useState("OBS-4091");
  const [detailOpen, setDetailOpen] = useState(true);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SAMPLE_EVIDENCE.filter((record) => (filter === "all" || record.state === filter) && (!q || [record.id, record.observation, record.source, record.location, record.relationship].some((value) => value.toLowerCase().includes(q))));
  }, [filter, query]);
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount - 1);
  const visible = filtered.slice(safePage * PAGE_SIZE, safePage * PAGE_SIZE + PAGE_SIZE);
  const selected = SAMPLE_EVIDENCE.find((record) => record.id === selectedId)!;

  const selectRecord = (id: string) => { setSelectedId(id); setDetailOpen(true); };
  const resetPage = () => setPage(0);

  return (
    <div className="space-y-5 pb-4">
      <div className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="label-mono text-eco-mid">Evidence</div>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">Evidence Explorer</h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">«Every important signal should be traceable back to its supporting observations.»</p>
        </div>
        <span className="label-mono inline-flex w-max shrink-0 items-center gap-2 rounded-full border border-eco/50 bg-eco/10 px-3 py-1.5 text-eco"><span className="h-1.5 w-1.5 rounded-full bg-eco" />Sample scenario • Active</span>
      </div>

      <section className="glass flex flex-col gap-3 rounded-xl p-3 lg:flex-row lg:items-center lg:justify-between" aria-label="Evidence scenario and exports">
        <div className="text-xs text-muted-foreground">Scenario Focus: <span className="font-medium text-foreground">{SAMPLE_SCENARIO}</span></div>
        <div className="flex flex-wrap gap-2">
          <a href="/downloads/ecoguardian-ew-01-evidence-pack.pdf" download="ecoguardian-ew-01-evidence-pack.pdf" className="inline-flex min-h-9 items-center justify-center gap-2 rounded-md border border-border bg-card/50 px-3 py-2 text-xs font-medium text-foreground transition hover:border-eco/50 hover:bg-accent"><FileDown className="h-4 w-4 text-eco" />Export Evidence Pack (PDF)</a>
          <a href="/downloads/ecoguardian-ew-01-evidence.csv" download="ecoguardian-ew-01-evidence.csv" className="inline-flex min-h-9 items-center justify-center gap-2 rounded-md border border-border bg-card/50 px-3 py-2 text-xs font-medium text-foreground transition hover:border-signal-blue/50 hover:bg-accent"><Download className="h-4 w-4 text-signal-blue" />Download CSV</a>
        </div>
      </section>

      <div className={cn("grid items-start gap-4", detailOpen && "xl:grid-cols-[minmax(0,1fr)_310px]")}>
        <section className="glass min-w-0 overflow-hidden rounded-xl" aria-label="Sample evidence records">
          <div className="flex flex-col gap-3 border-b border-border p-3 sm:flex-row sm:items-center sm:justify-between">
            <label className="relative block w-full sm:max-w-sm"><span className="sr-only">Search sample evidence</span><Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><input value={query} onChange={(event) => { setQuery(event.target.value); resetPage(); }} placeholder="Search evidence, source or location" className="h-10 w-full rounded-md border border-border bg-field-recessed pl-9 pr-3 text-sm text-foreground outline-none placeholder:text-subtle focus:border-signal-blue focus:ring-1 focus:ring-signal-blue" /></label>
            <span className="label-mono text-subtle">{filtered.length} matching sample records</span>
          </div>

          <div role="tablist" aria-label="Filter by epistemic state" className="flex flex-wrap gap-2 border-b border-border p-3">
            {FILTERS.map((item) => <button key={item.id} role="tab" aria-selected={filter === item.id} onClick={() => { setFilter(item.id); resetPage(); }} className={cn("label-mono rounded-full border px-3 py-1.5 text-[9px] transition", item.className, filter === item.id ? "premium-glow brightness-110" : "opacity-65 hover:opacity-100")}>{item.label} ({item.count})</button>)}
          </div>

          <div className="overflow-x-auto">
            <div className={cn("hidden min-w-[600px] gap-2 border-b border-border px-5 py-3 md:grid", TABLE_GRID)}>
              <span />
              {COLUMNS.map((column) => <span key={column} className="label-mono text-[9px] text-muted-foreground">{column}</span>)}
            </div>
            <ul className="divide-y divide-border/70">
              {visible.map((record) => <EvidenceRow key={record.id} record={record} selected={detailOpen && record.id === selectedId} onSelect={() => selectRecord(record.id)} />)}
            </ul>
          </div>

          {visible.length === 0 && <div className="px-4 py-10 text-center"><p className="text-sm text-foreground">No sample records match this search.</p><p className="mt-2 text-xs text-muted-foreground">Clear the search or choose another epistemic filter.</p></div>}

          <div className="flex flex-col gap-3 border-t border-border px-4 py-3 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <span>{filtered.length === 0 ? "No records to display" : `Showing ${safePage * PAGE_SIZE + 1}–${Math.min((safePage + 1) * PAGE_SIZE, filtered.length)} of ${filtered.length} sample records`}</span>
            <div className="flex items-center gap-2"><button aria-label="Previous evidence page" disabled={safePage === 0} onClick={() => setPage((value) => Math.max(0, value - 1))} className="rounded-md border border-border p-1.5 transition hover:text-foreground disabled:opacity-30"><ChevronLeft className="h-4 w-4" /></button><span className="label-mono px-2 text-foreground">{safePage + 1} / {pageCount}</span><button aria-label="Next evidence page" disabled={safePage >= pageCount - 1} onClick={() => setPage((value) => Math.min(pageCount - 1, value + 1))} className="rounded-md border border-border p-1.5 transition hover:text-foreground disabled:opacity-30"><ChevronRight className="h-4 w-4" /></button></div>
          </div>
        </section>

        {detailOpen && <DetailPane key={selected.id} record={selected} onClose={() => setDetailOpen(false)} />}
      </div>

      <p className="max-w-3xl text-[10px] leading-relaxed text-subtle">Experimental research prototype. Scenario EW-01, its observations, metrics, confidence scores and validation history are fictional sample content — not live city data. Human validation is required before any real-world use.</p>
    </div>
  );
}
