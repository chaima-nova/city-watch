// FICTIONAL SAMPLE SCENARIOS — NOT LIVE DATA OR OPERATIONAL FORECASTS.
// Reference metrics and synthetic traces exist only for this labeled preview.
export type WarningDomain = "infrastructure" | "water" | "vegetation" | "thermal";
export type WarningScenarioId = "EW-01" | "EW-02" | "EW-03";

export const WARNING_METRICS = {
  leadTime: "24–72h",
  historicalSimilarity: 78,
  affectedZone: 3.4,
  completeness: 85,
  sensorGaps: 3,
} as const;

export const WARNING_DOMAINS: { id: WarningDomain; label: string; short: string; color: string }[] = [
  { id: "infrastructure", label: "Infrastructure Load", short: "Infrastructure", color: "var(--hypothesis)" },
  { id: "water", label: "Water/Moisture Index", short: "Water / Drainage", color: "var(--signal-blue)" },
  { id: "vegetation", label: "Vegetation Vigor", short: "Vegetation", color: "var(--eco)" },
  { id: "thermal", label: "Surface Thermal Drift", short: "Surface Temp.", color: "var(--warn)" },
];

export interface WarningZone {
  id: WarningDomain;
  x: number;
  y: number;
  polygon: string;
  note: string;
}

export interface WarningScenario {
  id: WarningScenarioId;
  title: string;
  short: string;
  area: string;
  domains: string;
  observations: string[];
  unknowns: string[];
  evidence: { domain: string; source: string; finding: string }[];
  zones: WarningZone[];
  trends: { hour: number; infrastructure: number; water: number; vegetation: number; thermal: number }[];
}

const unknowns = ["Causal attribution between coupled systems", "48h escalation trajectory", "Ground-level operational impact"];
const trace = (offset: number) => [
  { hour: 0, infrastructure: 45, water: 34, vegetation: 58, thermal: 48 },
  { hour: 4, infrastructure: 52, water: 26, vegetation: 55, thermal: 73 },
  { hour: 8, infrastructure: 68, water: 69, vegetation: 76, thermal: 58 },
  { hour: 12, infrastructure: 61, water: 62, vegetation: 67, thermal: 29 },
  { hour: 16, infrastructure: 57, water: 59, vegetation: 49, thermal: 55 },
  { hour: 20, infrastructure: 64, water: 48, vegetation: 68, thermal: 81 },
  { hour: 24, infrastructure: 59, water: 27, vegetation: 56, thermal: 52 },
].map((point) => ({ ...point, infrastructure: point.infrastructure + offset, water: point.water - offset, vegetation: point.vegetation + offset / 2, thermal: point.thermal - offset / 2 }));

export const SAMPLE_WARNING_SCENARIOS: WarningScenario[] = [
  {
    id: "EW-01", title: "Compounding Corridor Stress", short: "Corridor Stress", area: "District 04", domains: "Infrastructure + Mobility + Microclimate",
    observations: ["Infrastructure load aligns with arterial mobility stress", "Water deficit overlaps declining vegetation vigor", "Surface thermal drift coincides with paved corridors", "Cross-domain changes share a sample spatial footprint"],
    unknowns,
    evidence: [
      { domain: "Infrastructure & Mobility", source: "Illustrative load + traffic sensor series", finding: "Concurrent corridor load and mobility changes; association is not causation." },
      { domain: "Water & Vegetation", source: "Illustrative moisture + vegetation index", finding: "Lower moisture and vegetation vigor overlap within the sample zone." },
      { domain: "Environment", source: "Illustrative surface thermal layer", finding: "Surface drift is one contributor, not a stand-alone warning." },
    ],
    zones: [
      { id: "infrastructure", x: 405, y: 172, polygon: "260,184 398,109 521,129 480,224 351,262", note: "Infrastructure load and arterial mobility co-vary in the sample corridor." },
      { id: "water", x: 565, y: 116, polygon: "435,108 567,61 661,92 613,171 502,191", note: "Illustrative drainage stress intersects the infrastructure network." },
      { id: "vegetation", x: 632, y: 272, polygon: "564,239 669,191 756,240 727,322 611,323", note: "Reduced vegetation vigor overlaps a sample moisture deficit." },
      { id: "thermal", x: 265, y: 254, polygon: "165,231 286,159 377,209 335,296 223,329", note: "Illustrative thermal drift overlays a paved mobility corridor." },
    ], trends: trace(0),
  },
  {
    id: "EW-02", title: "Urban Canopy & Watershed Deficit", short: "Canopy & Watershed Deficit", area: "East Greenbelt", domains: "Vegetation + Water + Soil Moisture",
    observations: ["Vegetation vigor declines alongside sample soil moisture", "Watershed deficit spans connected greenbelt patches", "Adjacent infrastructure intersects water-stressed zones", "Mobility corridors separate canopy continuity"], unknowns,
    evidence: [
      { domain: "Vegetation", source: "Illustrative canopy + vegetation index", finding: "Canopy vigor and continuity differ across sample patches." },
      { domain: "Water & Soil Moisture", source: "Illustrative watershed + moisture index", finding: "Moisture deficit coincides with lower vegetation vigor." },
      { domain: "Infrastructure & Mobility", source: "Illustrative corridor network", finding: "Road corridors intersect the greenbelt; operational effects are unknown." },
    ],
    zones: [
      { id: "infrastructure", x: 253, y: 154, polygon: "138,102 262,71 362,120 317,196 200,202", note: "Sample infrastructure corridors intersect the greenbelt boundary." },
      { id: "water", x: 460, y: 244, polygon: "339,205 458,162 581,213 539,307 398,322", note: "Illustrative soil moisture deficit spans the watershed." },
      { id: "vegetation", x: 598, y: 140, polygon: "485,116 591,58 719,93 690,203 562,207", note: "Sample canopy vigor declines in connected greenbelt patches." },
      { id: "thermal", x: 287, y: 274, polygon: "185,250 278,206 365,264 327,328 227,336", note: "Illustrative thermal drift is a secondary cross-domain contributor." },
    ], trends: trace(8),
  },
  {
    id: "EW-03", title: "Stormwater & Impervious Runoff Lag", short: "Stormwater & Runoff Lag", area: "Industrial Basin", domains: "Drainage + Land Use + Precipitation",
    observations: ["Drainage response lags the sample precipitation pulse", "Impervious land cover overlaps runoff stress", "Vegetation patches intersect low-absorption areas", "Mobility access crosses the sample drainage footprint"], unknowns,
    evidence: [
      { domain: "Water & Drainage", source: "Illustrative precipitation + runoff series", finding: "Sample drainage response follows precipitation with a lag." },
      { domain: "Land Use & Infrastructure", source: "Illustrative impervious surface layer", finding: "Paved industrial areas overlap sample runoff accumulation." },
      { domain: "Vegetation & Mobility", source: "Illustrative canopy + access network", finding: "Low-canopy patches and access routes intersect the basin footprint." },
    ],
    zones: [
      { id: "infrastructure", x: 554, y: 211, polygon: "431,175 559,126 692,171 652,279 512,296", note: "Impervious industrial land cover overlaps sample runoff stress." },
      { id: "water", x: 348, y: 190, polygon: "224,157 334,89 460,150 425,251 299,267", note: "Illustrative drainage response lags a sample precipitation pulse." },
      { id: "vegetation", x: 232, y: 288, polygon: "121,276 211,217 330,272 299,337 169,338", note: "Low-canopy patches overlap lower absorption areas in the sample basin." },
      { id: "thermal", x: 640, y: 98, polygon: "544,78 646,41 738,89 702,161 606,159", note: "Sample thermal drift accompanies impervious land cover, without causal attribution." },
    ], trends: trace(-6),
  },
];

export function getWarningScenario(id: WarningScenarioId): WarningScenario {
  const scenario = SAMPLE_WARNING_SCENARIOS.find((item) => item.id === id);
  if (!scenario) throw new Error("Unknown sample warning scenario");
  return scenario;
}