import { describe, expect, it } from "vitest";

import en from "@/i18n/messages/en.json";
import es from "@/i18n/messages/es.json";

const keys = (value: object, prefix = ""): string[] =>
  Object.entries(value).flatMap(([key, child]) =>
    typeof child === "string" ? [prefix + key] : keys(child, `${prefix}${key}.`),
  );

describe("messages", () => {
  it("have the same keys in every language", () => {
    expect(keys(es).sort()).toEqual(keys(en).sort());
  });
});
