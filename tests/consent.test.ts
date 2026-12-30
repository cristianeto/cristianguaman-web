import { describe, expect, it } from "vitest";

import { parseDecision } from "@/lib/consent";

const NOW = Date.UTC(2026, 11, 30);
const DAY = 24 * 60 * 60 * 1000;
const saved = (value: string, at: number) => JSON.stringify({ value, at });

describe("parseDecision", () => {
  it("keeps an answer for a year", () => {
    expect(parseDecision(saved("accepted", NOW - 364 * DAY), NOW)).toBe("accepted");
    expect(parseDecision(saved("rejected", NOW), NOW)).toBe("rejected");
  });

  it("asks again after a year or when what is saved makes no sense", () => {
    expect(parseDecision(saved("accepted", NOW - 366 * DAY), NOW)).toBeNull();
    for (const raw of [null, "", "yes", saved("maybe", NOW), '{"value":"accepted"}']) {
      expect(parseDecision(raw, NOW)).toBeNull();
    }
  });
});
