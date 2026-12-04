// SAMPLE DISCOVERY RUN — fictional, illustrative values for the Discovery Engine preview.
// Not real observations; the UI must always label this as illustrative.
import type { EpistemicState } from "./types";

export type SampleCandidate = {
  id: string; title: string; states: EpistemicState[];
  variables: { slot: "A" | "B" | "C"; name: string; tone: "eco" | "signal-blue" | "hypothesis"; stats: string }[];
  spatial: string; temporal: string; historical: number;
  evidence: { label: string; status: string; tone: "eco" | "signal-blue" | "hypothesis" }[];
  assistant: { focus: string; causes: string[]; questions: string[] };
};

export const SAMPLE_CANDIDATES: SampleCandidate[] = [
  {
    id: "c1", title: "Urban heat & mobility link", states: ["discovered"],
    variables: [
      { slot: "A", name: "Land Surface Temp (LST)", tone: "eco", stats: "Night-time readings trend upward" },
      { slot: "B", name: "Impervious Surface %", tone: "signal-blue", stats: "Paved share rising in 2 districts" },
      { slot: "C", name: "Traffic / Mobility Density", tone: "hypothesis", stats: "Evening peaks lengthening" },
    ],
    spatial: "0.84", temporal: "+3 h", historical: 92,
    evidence: [
      { label: "Environmental observation", status: "Validated", tone: "eco" },
      { label: "Infrastructure observation", status: "In review", tone: "signal-blue" },
      { label: "Historical comparison", status: "Analyzed", tone: "hypothesis" },
    ],
    assistant: {
      focus: "Heat hotspots overlap with high evening traffic corridors.",
      causes: ["Vehicle heat and exhaust during evening peaks", "Pavement expansion reducing night-time cooling", "Loss of street-tree canopy along corridors"],
      questions: ["Does the pattern hold on low-traffic days?", "Which corridor shows the strongest overlap?"],
    },
  },
  {
    id: "c2", title: "Runoff correlation to construction", states: ["inferred", "hypothesized"],
    variables: [
      { slot: "A", name: "Water Index (NDWI)", tone: "signal-blue", stats: "Drainage zones show sharper drops" },
      { slot: "B", name: "Construction Permits", tone: "eco", stats: "Permit clusters near drainage zones" },
      { slot: "C", name: "Rainfall Intensity", tone: "hypothesis", stats: "Comparable storm events" },
    ],
    spatial: "0.61", temporal: "+2 days", historical: 74,
    evidence: [
      { label: "Environmental observation", status: "Collected", tone: "signal-blue" },
      { label: "Infrastructure observation", status: "Partial", tone: "hypothesis" },
      { label: "Historical comparison", status: "Pending", tone: "hypothesis" },
    ],
    assistant: {
      focus: "Runoff changes appear after construction starts near drainage zones.",
      causes: ["Exposed soil increasing sediment", "Temporary blockage of drainage inlets"],
      questions: ["Is the lag consistent across sites?", "Were inlets inspected during works?"],
    },
  },
  {
    id: "c3", title: "Park usage shift after transit change", states: ["hypothesized"],
    variables: [
      { slot: "A", name: "Vegetation Index (NDVI)", tone: "eco", stats: "Stable canopy" },
      { slot: "B", name: "Footfall Counts", tone: "signal-blue", stats: "Weekend visits shifting" },
      { slot: "C", name: "Transit Route Changes", tone: "hypothesis", stats: "One route rerouted" },
    ],
    spatial: "0.47", temporal: "+1 week", historical: 58,
    evidence: [
      { label: "Environmental observation", status: "Collected", tone: "signal-blue" },
      { label: "Infrastructure observation", status: "Collected", tone: "signal-blue" },
      { label: "Historical comparison", status: "Not started", tone: "hypothesis" },
    ],
    assistant: {
      focus: "Visitor patterns changed after a bus route moved away from the park.",
      causes: ["Reduced access from the rerouted line", "Seasonal variation not yet excluded"],
      questions: ["Do other parks show the same shift?"],
    },
  },
];
