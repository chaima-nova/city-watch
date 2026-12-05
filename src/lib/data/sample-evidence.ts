// SAMPLE EVIDENCE EXPLORER — fictional scenario EW-01 for interface preview only.
// None of these records are real observations or validation events.
import type { EpistemicState } from "./types";

export type EvidencePreviewKind = "thermal" | "mobility" | "vegetation" | "water" | "infrastructure";

export interface SampleValidationEntry {
  reviewer: string;
  action: string;
  at: string;
}

export interface SampleEvidenceRecord {
  id: string;
  observation: string;
  state: EpistemicState;
  source: string;
  time: string;
  location: string;
  relationship: string;
  historical: string;
  resolution: string;
  sensorId: string;
  confidence?: number;
  preview: EvidencePreviewKind;
  validation: SampleValidationEntry[];
}

const sampleValidation = (at: string): SampleValidationEntry[] => [
  { reviewer: "Sample reviewer A", action: "Source and quality check", at },
  { reviewer: "Sample reviewer B", action: "Cross-source comparison", at: "Sample follow-up" },
];

export const SAMPLE_SCENARIO = "EW-01 Corridor Stress (District 04 Corridor)";

export const SAMPLE_EVIDENCE: SampleEvidenceRecord[] = [
  {
    id: "OBS-4091", observation: "Thermal Drift Anomaly (+2.8°C)", state: "observed",
    source: "Sentinel-2 (LST Thermal)", time: "Dec 3, 07:45 AM", location: "District 04 Corridor",
    relationship: "Matches arterial congestion & high asphalt density", historical: "12 analogues",
    resolution: "10m", sensorId: "S2-LST-D04-4091", confidence: 92, preview: "thermal",
    validation: sampleValidation("Dec 3, 10:20 AM"),
  },
  {
    id: "OBS-4092", observation: "Arterial Traffic Volume Surge (+19%)", state: "observed",
    source: "Municipal Transit API (Sensor D04)", time: "Dec 3, 09:00 AM", location: "East-West Arterial Route",
    relationship: "Coincides with localized surface heat peaks", historical: "N/A (Real-time)",
    resolution: "5 min aggregate", sensorId: "MT-D04-4092", confidence: 92, preview: "mobility",
    validation: sampleValidation("Dec 3, 10:35 AM"),
  },
  {
    id: "DIS-2044", observation: "Vegetation Stress (NDVI Drop -0.11)", state: "discovered",
    source: "Landsat-8 Multi-spectral", time: "Dec 2, 02:30 PM", location: "District 04 Border (Greenbelt)",
    relationship: "Clustered in low-absorption, high LST zones", historical: "8 analogues",
    resolution: "30m", sensorId: "L8-NDVI-D04-2044", confidence: 92, preview: "vegetation",
    validation: sampleValidation("Dec 2, 04:10 PM"),
  },
  {
    id: "HYP-1008", observation: "Stormwater Runoff Drainage Lag", state: "hypothesized",
    source: "Drainage Sensor (Group D-4)", time: "Dec 3, 06:15 AM", location: "District 04 Corridor",
    relationship: "Delayed soil absorption & runoff lag", historical: "5 past storm patterns",
    resolution: "Sensor group", sensorId: "DRN-D4-1008", confidence: 92, preview: "water",
    validation: sampleValidation("Dec 3, 08:40 AM"),
  },
  {
    id: "DIS-2045", observation: "Water Deficit / Runoff Lag Anomaly", state: "discovered",
    source: "SMAP Soil Moisture", time: "Dec 1, 10:15 AM", location: "District 04 Basin",
    relationship: "Coupled with low-canopy areas & conduit stress", historical: "7 analogues",
    resolution: "9km", sensorId: "SMAP-D04-2045", confidence: 92, preview: "water",
    validation: sampleValidation("Dec 1, 01:25 PM"),
  },
  {
    id: "INF-3012", observation: "Sub-Canopy Moisture Drop", state: "inferred",
    source: "Estimated (Thermal/Veg Correlation)", time: "Dec 2, 11:30 AM", location: "District 04 West Area",
    relationship: "Low subsurface water absorption trend", historical: "6 historical cycles",
    resolution: "Model estimate", sensorId: "EST-TV-D04-3012", confidence: 92, preview: "vegetation",
    validation: sampleValidation("Dec 2, 03:45 PM"),
  },
  {
    id: "OBS-4093", observation: "Road Surface Heat Retention", state: "observed",
    source: "Sentinel-2 (LST Thermal)", time: "Dec 3, 08:05 AM", location: "District 04 Central Segment",
    relationship: "Aligns with dense paved road segments", historical: "9 analogues",
    resolution: "10m", sensorId: "S2-LST-D04-4093", preview: "thermal", validation: sampleValidation("Dec 3, 11:00 AM"),
  },
  {
    id: "OBS-4094", observation: "Air Temperature Station Cluster", state: "observed",
    source: "Municipal Weather Network", time: "Dec 3, 08:20 AM", location: "District 04 Monitoring Points",
    relationship: "Station readings cluster near the arterial route", historical: "11 comparable mornings",
    resolution: "Point sensors", sensorId: "MWN-D04-4094", preview: "thermal", validation: sampleValidation("Dec 3, 11:15 AM"),
  },
  {
    id: "OBS-4095", observation: "Bridge Expansion Joint Reading", state: "observed",
    source: "Infrastructure Sensor Gateway", time: "Dec 3, 08:40 AM", location: "District 04 East Bridge",
    relationship: "Coincides with the corridor temperature rise", historical: "4 comparable readings",
    resolution: "1 min aggregate", sensorId: "ISG-D04-4095", preview: "infrastructure", validation: sampleValidation("Dec 3, 11:30 AM"),
  },
  {
    id: "OBS-4096", observation: "Pedestrian Count Shift", state: "observed",
    source: "Pedestrian Counter Array", time: "Dec 3, 09:20 AM", location: "District 04 Market Crossing",
    relationship: "Footfall moves toward shaded crossings", historical: "6 analogues",
    resolution: "15 min aggregate", sensorId: "PCA-D04-4096", preview: "mobility", validation: sampleValidation("Dec 3, 12:05 PM"),
  },
  {
    id: "OBS-4097", observation: "Nighttime Lighting Change", state: "observed",
    source: "Municipal Lighting Telemetry", time: "Dec 2, 09:00 PM", location: "District 04 North Segment",
    relationship: "Lighting operating window overlaps evening heat retention", historical: "5 comparable nights",
    resolution: "Circuit level", sensorId: "MLT-D04-4097", preview: "infrastructure", validation: sampleValidation("Dec 3, 09:10 AM"),
  },
  {
    id: "OBS-4098", observation: "Drainage Level Reading", state: "observed",
    source: "Drainage Sensor (Group D-4)", time: "Dec 3, 06:25 AM", location: "District 04 Lower Basin",
    relationship: "Water level changes after the sample rainfall window", historical: "7 storm records",
    resolution: "5 min aggregate", sensorId: "DRN-D4-4098", preview: "water", validation: sampleValidation("Dec 3, 09:25 AM"),
  },
  {
    id: "OBS-4099", observation: "Bus Stop Dwell-Time Increase", state: "observed",
    source: "Municipal Transit API", time: "Dec 3, 09:35 AM", location: "East-West Arterial Stops",
    relationship: "Dwell times coincide with the traffic volume surge", historical: "N/A (Real-time)",
    resolution: "Stop level", sensorId: "MT-D04-4099", preview: "mobility", validation: sampleValidation("Dec 3, 12:20 PM"),
  },
  {
    id: "OBS-4100", observation: "Canopy Surface Temperature Reading", state: "observed",
    source: "Landsat-8 Thermal Band", time: "Dec 2, 02:35 PM", location: "District 04 Border (Greenbelt)",
    relationship: "Canopy-edge readings differ from the interior greenbelt", historical: "8 analogues",
    resolution: "30m", sensorId: "L8-TIR-D04-4100", preview: "vegetation", validation: sampleValidation("Dec 2, 04:25 PM"),
  },
  {
    id: "OBS-4101", observation: "Soil Moisture Station Reading", state: "observed",
    source: "Environmental Sensor Network", time: "Dec 2, 12:00 PM", location: "District 04 West Area",
    relationship: "Point readings align with the broader moisture estimate", historical: "6 historical cycles",
    resolution: "Point sensors", sensorId: "ESN-D04-4101", preview: "water", validation: sampleValidation("Dec 2, 04:40 PM"),
  },
  {
    id: "OBS-4102", observation: "Corridor Surface Water Extent", state: "observed",
    source: "Sentinel-2 Water Index", time: "Dec 3, 07:50 AM", location: "District 04 Basin Edge",
    relationship: "Water extent follows the drainage-level change", historical: "5 past storm patterns",
    resolution: "10m", sensorId: "S2-NDWI-D04-4102", preview: "water", validation: sampleValidation("Dec 3, 10:50 AM"),
  },
  {
    id: "DIS-2046", observation: "Cool Corridor Fragmentation", state: "discovered",
    source: "Landsat-8 Multi-spectral", time: "Dec 2, 03:00 PM", location: "District 04 Greenbelt Links",
    relationship: "Vegetation breaks align with high surface-temperature segments", historical: "7 analogues",
    resolution: "30m", sensorId: "L8-NDVI-D04-2046", preview: "vegetation", validation: sampleValidation("Dec 2, 05:00 PM"),
  },
  {
    id: "DIS-2047", observation: "Conduit Stress Cluster", state: "discovered",
    source: "Drainage Sensor Network", time: "Dec 3, 06:45 AM", location: "District 04 Lower Conduits",
    relationship: "Cluster overlaps runoff lag and basin water deficit", historical: "5 past storm patterns",
    resolution: "Network aggregate", sensorId: "DSN-D04-2047", preview: "infrastructure", validation: sampleValidation("Dec 3, 09:45 AM"),
  },
  {
    id: "DIS-2048", observation: "Land Surface / Traffic Overlap", state: "discovered",
    source: "Cross-source Spatial Comparison", time: "Dec 3, 10:00 AM", location: "District 04 Arterial Segments",
    relationship: "Thermal and mobility records overlap in two sample zones", historical: "10 analogues",
    resolution: "10m grid", sensorId: "XSRC-D04-2048", preview: "thermal", validation: sampleValidation("Dec 3, 01:10 PM"),
  },
  {
    id: "INF-3013", observation: "Soil Absorption Decline", state: "inferred",
    source: "Estimated (Moisture/Runoff Correlation)", time: "Dec 3, 07:10 AM", location: "District 04 Basin",
    relationship: "Inferred from moisture deficit and delayed drainage", historical: "6 historical cycles",
    resolution: "Model estimate", sensorId: "EST-MR-D04-3013", preview: "water", validation: sampleValidation("Dec 3, 10:05 AM"),
  },
  {
    id: "INF-3014", observation: "Heat Retention Mobility Link", state: "inferred",
    source: "Estimated (Thermal/Mobility Correlation)", time: "Dec 3, 10:20 AM", location: "East-West Arterial Route",
    relationship: "Traffic timing and thermal peaks share a sample window", historical: "8 analogues",
    resolution: "Model estimate", sensorId: "EST-TM-D04-3014", preview: "mobility", validation: sampleValidation("Dec 3, 01:25 PM"),
  },
  {
    id: "INF-3015", observation: "Canopy Cooling Reduction", state: "inferred",
    source: "Estimated (Thermal/Vegetation Correlation)", time: "Dec 2, 03:20 PM", location: "District 04 Border (Greenbelt)",
    relationship: "Lower vegetation index coincides with reduced cooling", historical: "7 historical cycles",
    resolution: "Model estimate", sensorId: "EST-TV-D04-3015", preview: "vegetation", validation: sampleValidation("Dec 2, 05:20 PM"),
  },
  {
    id: "HYP-1009", observation: "Localized Conduit Backflow", state: "hypothesized",
    source: "Drainage Network Interpretation", time: "Dec 3, 07:25 AM", location: "District 04 Lower Conduits",
    relationship: "Could explain the combined runoff and drainage readings", historical: "4 past storm patterns",
    resolution: "Network hypothesis", sensorId: "DNI-D04-1009", preview: "water", validation: sampleValidation("Dec 3, 10:15 AM"),
  },
  {
    id: "VAL-5001", observation: "Corridor Stress Multi-source Review", state: "validated",
    source: "Municipal Field Review (Sample)", time: "Dec 3, 02:00 PM", location: "District 04 Corridor",
    relationship: "Fictional reviewers confirm a multi-source corridor pattern", historical: "12 analogues",
    resolution: "Review record", sensorId: "MFR-D04-5001", preview: "infrastructure", validation: sampleValidation("Dec 3, 02:30 PM"),
  },
];
