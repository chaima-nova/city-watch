import { describe, expect, test } from "bun:test";
import { getWarningScenario, SAMPLE_WARNING_SCENARIOS, WARNING_DOMAINS, WARNING_METRICS } from "@/lib/data/sample-warnings";

describe("requested warning preview rules", () => {
  test("three cross-domain scenarios have the requested areas", () => {
    expect(SAMPLE_WARNING_SCENARIOS.map(({ id, area }) => [id, area])).toEqual([
      ["EW-01", "District 04"], ["EW-02", "East Greenbelt"], ["EW-03", "Industrial Basin"],
    ]);
  });
  test("lead time is the illustrative 24–72h range", () => expect(WARNING_METRICS.leadTime).toBe("24–72h"));
  test("historical similarity is the illustrative 78 percent", () => expect(WARNING_METRICS.historicalSimilarity).toBe(78));
  test("affected zone is the illustrative 3.4 square kilometers", () => expect(WARNING_METRICS.affectedZone).toBe(3.4));
  test("completeness is the illustrative 85 percent with three sensor gaps", () => {
    expect(WARNING_METRICS.completeness).toBe(85);
    expect(WARNING_METRICS.sensorGaps).toBe(3);
  });
  test("each scenario supplies all four interactive domain overlays and chart series", () => {
    for (const scenario of SAMPLE_WARNING_SCENARIOS) {
      expect(scenario.zones.map(({ id }) => id)).toEqual(WARNING_DOMAINS.map(({ id }) => id));
      for (const point of scenario.trends) {
        for (const domain of WARNING_DOMAINS) expect(Number.isFinite(point[domain.id])).toBe(true);
      }
    }
  });
  test("changing a scenario changes observations and traces", () => {
    expect(getWarningScenario("EW-02").observations).not.toEqual(getWarningScenario("EW-01").observations);
    expect(getWarningScenario("EW-03").trends).not.toEqual(getWarningScenario("EW-01").trends);
  });
});