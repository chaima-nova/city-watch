// SAMPLE CITY MEMORY — fictional, illustrative traces for the City Memory preview.
// These are not historical observations; the UI must always label them as sample data.
import type { EpistemicState } from "./types";

export const MEMORY_YEARS = [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026] as const;
export type SampleMemoryYear = (typeof MEMORY_YEARS)[number];
export type SampleMemoryLayerId = "environment" | "infrastructure" | "mobility" | "events" | "observations";
export type MemoryTone = "eco" | "signal-blue" | "hypothesis";

export interface SampleMemoryLayer {
  id: SampleMemoryLayerId;
  label: string;
  tone: MemoryTone;
  summary: string;
  traces: [number[], number[], number[]];
  assistant: {
    focus: string;
    correlations: string[];
    question: string;
  };
}

export const SAMPLE_MEMORY_LAYERS: SampleMemoryLayer[] = [
  {
    id: "environment",
    label: "Environment",
    tone: "eco",
    summary: "Vegetation, surface water and land-cover traces",
    traces: [
      [38, 44, 42, 54, 58, 51, 63, 68, 64],
      [61, 54, 58, 47, 44, 52, 39, 43, 35],
      [28, 35, 31, 42, 49, 45, 56, 52, 61],
    ],
    assistant: {
      focus: "compares vegetation, surface water and land-cover traces against earlier sample baselines",
      correlations: ["Vegetation and paved-area traces move in opposite directions in two sample zones.", "The clearest environmental change coincides with an infrastructure trace in 2022."],
      question: "Which environmental change should be checked against field evidence first?",
    },
  },
  {
    id: "infrastructure",
    label: "Infrastructure",
    tone: "signal-blue",
    summary: "Paved surfaces, drainage and public-realm works",
    traces: [
      [31, 36, 45, 41, 58, 62, 57, 68, 72],
      [48, 43, 39, 51, 56, 49, 61, 58, 66],
      [26, 32, 29, 38, 46, 53, 49, 59, 63],
    ],
    assistant: {
      focus: "correlates public-realm works and paved-surface changes with the other historical layers",
      correlations: ["The 2022 infrastructure shift overlaps a discovered land-cover change.", "Drainage and surface traces diverge after the sample works period."],
      question: "Do the works records explain the spatial shift, or is another factor involved?",
    },
  },
  {
    id: "mobility",
    label: "Mobility",
    tone: "hypothesis",
    summary: "Transit access, movement and street-activity traces",
    traces: [
      [52, 47, 43, 55, 49, 61, 66, 59, 70],
      [34, 42, 38, 46, 57, 52, 63, 68, 64],
      [61, 57, 50, 45, 53, 48, 42, 51, 46],
    ],
    assistant: {
      focus: "examines how sample transit-access and street-activity traces change between years",
      correlations: ["A mobility shift becomes visible after the 2024 sample route change.", "The pattern is spatially uneven and should not be generalized across the sample city."],
      question: "Does the same access shift appear in the observations layer?",
    },
  },
  {
    id: "events",
    label: "Events",
    tone: "eco",
    summary: "Public works, policy milestones and city events",
    traces: [
      [25, 31, 28, 46, 39, 55, 47, 60, 56],
      [43, 37, 49, 42, 58, 51, 64, 57, 68],
      [32, 40, 35, 48, 44, 57, 52, 62, 59],
    ],
    assistant: {
      focus: "aligns sample public works and policy milestones with changes in the other memory layers",
      correlations: ["Two sample events fall inside the infrastructure change window.", "Timing alone does not establish that either event caused the observed shift."],
      question: "What additional record would help separate coincidence from a plausible relationship?",
    },
  },
  {
    id: "observations",
    label: "Observations",
    tone: "signal-blue",
    summary: "Sensor, field and Earth-observation records",
    traces: [
      [45, 52, 47, 59, 54, 66, 61, 70, 74],
      [29, 37, 43, 38, 51, 47, 58, 55, 63],
      [57, 49, 55, 46, 52, 44, 50, 42, 48],
    ],
    assistant: {
      focus: "checks whether sample sensor, field and Earth-observation records support the selected pattern",
      correlations: ["Observation coverage increases through the sample period.", "Some earlier intervals remain sparse and limit historical comparison."],
      question: "Which comparisons are supported by enough observations to merit review?",
    },
  },
];

export interface SampleMemorySnapshot {
  id: string;
  year: SampleMemoryYear;
  title: string;
  shortTitle: string;
  layer: SampleMemoryLayerId;
  state: EpistemicState;
  detail: string;
}

export const SAMPLE_MEMORY_SNAPSHOTS: SampleMemorySnapshot[] = [
  {
    id: "memory-2018",
    year: 2018,
    title: "Environmental baseline established",
    shortTitle: "Base map",
    layer: "environment",
    state: "observed",
    detail: "Sample vegetation and surface-water layers establish a baseline for later comparison.",
  },
  {
    id: "memory-2022",
    year: 2022,
    title: "Paved-area expansion corridor",
    shortTitle: "Urban expansion",
    layer: "infrastructure",
    state: "discovered",
    detail: "A sample spatial relationship connects infrastructure works with a later land-cover shift.",
  },
  {
    id: "memory-2026",
    year: 2026,
    title: "Transit access pattern reviewed",
    shortTitle: "Access change",
    layer: "mobility",
    state: "validated",
    detail: "A fictional reviewer confirms the sample mobility record; this illustrates validation, not a real city event.",
  },
];
