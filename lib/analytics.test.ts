import { describe, expect, it } from "vitest";
import {
  COOKIE_CONSENT_KEY,
  GA_MEASUREMENT_ID_FALLBACK,
  resolveMeasurementId,
} from "./analytics";

describe("resolveMeasurementId", () => {
  it("returns the env value when set", () => {
    expect(resolveMeasurementId("G-TEST123456")).toBe("G-TEST123456");
  });

  it("trims surrounding whitespace", () => {
    expect(resolveMeasurementId("  G-TEST123456  ")).toBe("G-TEST123456");
  });

  it("falls back to the created property id when unset or blank", () => {
    expect(resolveMeasurementId(undefined)).toBe(GA_MEASUREMENT_ID_FALLBACK);
    expect(resolveMeasurementId("   ")).toBe(GA_MEASUREMENT_ID_FALLBACK);
    expect(GA_MEASUREMENT_ID_FALLBACK).toBe("G-Y4VEQPHHEV");
  });

  it("keeps the consent key the privacy draft names", () => {
    expect(COOKIE_CONSENT_KEY).toBe("sn_cookie_consent");
  });
});
