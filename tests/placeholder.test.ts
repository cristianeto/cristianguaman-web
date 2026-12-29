import { describe, expect, it } from "vitest";

import { placeholder } from "@/content/placeholder";

describe("placeholder copy", () => {
  it("has text in English and Spanish", () => {
    expect(placeholder.en).not.toBe("");
    expect(placeholder.es).not.toBe("");
  });
});
