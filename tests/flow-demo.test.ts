import { describe, expect, it } from "vitest";
import {
  ALLOWED_EXPIRIES,
  simulateSign,
  validateIntent,
  validatePolicy,
} from "@/data/flow-demo";

describe("flow demo validators", () => {
  it("validates intent length and presence of a number", () => {
    expect(validateIntent("short")).not.toBeNull();
    expect(validateIntent("no digits in this sentence")).not.toBeNull();
    expect(validateIntent("Pay 40 credits for a 1 hour license")).toBeNull();
  });

  it("validates policy cap and expiry against the allowed set", () => {
    expect(validatePolicy("0", "1 hour").cap).toBeDefined();
    expect(validatePolicy("abc", "1 hour").cap).toBeDefined();
    expect(validatePolicy("40", "never").expiry).toBeDefined();
    expect(Object.keys(ALLOWED_EXPIRIES).length).toBeGreaterThan(0);
  });
});

describe("simulateSign", () => {
  it("rejects cap above 1000 with a clear reason", async () => {
    const result = await simulateSign("Pay 2000 credits for 1 hour", 2000);
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.reason).toMatch(/1000/);
  });

  it("resolves with an id when the cap is within the limit", async () => {
    const result = await simulateSign("Pay 40 credits for 1 hour", 40);
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.id).toMatch(/^SIM-/);
  });
});
