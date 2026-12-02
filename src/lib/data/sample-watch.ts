// SAMPLE SPATIAL DATA — a fictional city used only for the City Watch preview.
// Nothing here is a real observation; the UI must always label it as sample data.
import type { EpistemicState } from "./types";

export type SampleLayer = "heat" | "vegetation" | "water" | "mobility" | "infrastructure";
export type SampleTab = "observations" | "anomalies" | "areas" | "temporal" | "signals";

export const SAMPLE_LAYERS: { id: SampleLayer; label: string }[] = [
  { id: "heat", label: "Heat / LST" },
  { id: "vegetation", label: "Vegetation / NDVI" },
  { id: "water", label: "Water / NDWI" },
  { id: "mobility", label: "Mobility" },
  { id: "infrastructure", label: "Infrastructure" },
];

export const SAMPLE_DISTRICTS = [
  { id: "d1", name: "Old Harbour", path: "M40,60 L210,40 L240,170 L60,200 Z", layer: "water" as SampleLayer },
  { id: "d2", name: "Central Market", path: "M240,40 L430,55 L420,190 L250,170 Z", layer: "heat" as SampleLayer },
  { id: "d3", name: "North Park", path: "M430,55 L620,70 L600,210 L420,190 Z", layer: "vegetation" as SampleLayer },
  { id: "d4", name: "Rail Quarter", path: "M60,200 L250,170 L270,330 L80,350 Z", layer: "mobility" as SampleLayer },
  { id: "d5", name: "Civic District", path: "M250,170 L420,190 L430,340 L270,330 Z", layer: "infrastructure" as SampleLayer },
  { id: "d6", name: "Riverside East", path: "M420,190 L600,210 L590,360 L430,340 Z", layer: "heat" as SampleLayer },
];

export type SampleItem = {
  id: string; kind: Exclude<SampleTab, "areas" | "temporal"> | "observations";
  tabs: SampleTab[]; label: string; x: number; y: number; layer: SampleLayer; district: string;
};

export const SAMPLE_ITEMS: SampleItem[] = [
  { id: "o1", kind: "observations", tabs: ["observations", "temporal"], label: "Surface temperature reading", x: 330, y: 110, layer: "heat", district: "d2" },
  { id: "o2", kind: "observations", tabs: ["observations"], label: "Canopy cover reading", x: 520, y: 130, layer: "vegetation", district: "d3" },
  { id: "o3", kind: "observations", tabs: ["observations", "temporal"], label: "Transit ridership count", x: 160, y: 270, layer: "mobility", district: "d4" },
  { id: "a1", kind: "anomalies", tabs: ["anomalies", "temporal"], label: "Unusual night-time heat retention", x: 510, y: 280, layer: "heat", district: "d6" },
  { id: "a2", kind: "anomalies", tabs: ["anomalies"], label: "Drainage water index drop", x: 130, y: 120, layer: "water", district: "d1" },
  { id: "s1", kind: "signals", tabs: ["signals", "anomalies"], label: "Signal S-01", x: 540, y: 300, layer: "heat", district: "d6" },
  { id: "s2", kind: "signals", tabs: ["signals"], label: "Signal S-02", x: 200, y: 290, layer: "mobility", district: "d4" },
  { id: "s3", kind: "signals", tabs: ["signals"], label: "Signal S-03", x: 340, y: 260, layer: "infrastructure", district: "d5" },
];

export type SampleSignal = {
  id: string; title: string; state: EpistemicState; district: string;
  evidence: string[]; intelligence: string[]; followUp: { step: string; status: "done" | "in progress" | "pending" }[];
};

export const SAMPLE_SIGNALS: SampleSignal[] = [
  {
    id: "s1", title: "Emerging heat-retention pattern in Riverside East", state: "discovered", district: "Riverside East",
    evidence: ["Sample night-time surface temperature stays elevated relative to neighbouring districts.", "Pattern coincides with recent paved-area expansion in the sample land-use layer.", "Requires human validation before any conclusion."],
    intelligence: ["Investigate: compare against tree canopy and pavement changes.", "Option: cool-roof pilot on public buildings.", "Option: street-tree corridor along the river edge."],
    followUp: [{ step: "Assign analyst review", status: "pending" }, { step: "Collect field measurements", status: "pending" }],
  },
  {
    id: "s2", title: "Candidate relationship: rail works and bus congestion", state: "inferred", district: "Rail Quarter",
    evidence: ["Sample ridership shifts from rail to bus during the works window.", "Relationship inferred from timing only — causation not established."],
    intelligence: ["Investigate: check alternative route capacity.", "Option: temporary bus priority lane."],
    followUp: [{ step: "Traffic team briefed", status: "done" }, { step: "Temporary lane trial", status: "in progress" }, { step: "Post-change ridership check", status: "pending" }],
  },
  {
    id: "s3", title: "Civic District water-main pressure change", state: "validated", district: "Civic District",
    evidence: ["Sample pressure readings show a step change.", "Reviewed and confirmed by a (sample) utility engineer."],
    intelligence: ["Option: schedule valve inspection.", "Option: monitor adjacent mains."],
    followUp: [{ step: "Valve inspection", status: "done" }, { step: "Repair completed", status: "done" }, { step: "Post-repair pressure audit", status: "in progress" }],
  },
];

export const SAMPLE_INTERVENTIONS = [
  { id: "i1", name: "Street-tree corridor · Riverside East", district: "d6", before: "Elevated sample heat retention across the district.", after: "Projected: lower surface heat along the corridor; mobility layer unaffected." },
  { id: "i2", name: "Temporary bus priority lane · Rail Quarter", district: "d4", before: "Sample bus delays during rail works.", after: "Projected: shorter bus delays; minor traffic shift to Civic District." },
];
