import { describe, expect, it, vi } from "vitest";

import { counterTone, handleContact } from "@/features/contact/schema";

const form = (fields: Record<string, string>) => {
  const data = new FormData();
  Object.entries({ name: "Ana", email: "ana@example.com", message: "Hola", ...fields }).forEach(
    ([key, value]) => data.set(key, value),
  );
  return data;
};

describe("handleContact", () => {
  it("delivers a valid message and empties the form", async () => {
    const deliver = vi.fn().mockResolvedValue(true);
    const state = await handleContact(form({ name: "Ana\r\nPérez " }), deliver);

    expect(state).toMatchObject({ status: "sent", values: { message: "" } });
    expect(deliver).toHaveBeenCalledWith({
      name: "Ana Pérez",
      email: "ana@example.com",
      message: "Hola",
    });
  });

  it("names every field that is wrong and keeps what was written", async () => {
    const deliver = vi.fn();
    const state = await handleContact(form({ name: " ", email: "ana@", message: "" }), deliver);

    expect(state.errors).toEqual(["name", "email", "message"]);
    expect(state.values.email).toBe("ana@");
    expect(deliver).not.toHaveBeenCalled();
  });

  it("counts a line break as one character", async () => {
    const deliver = vi.fn().mockResolvedValue(true);
    const message = `${"a".repeat(498)}\r\nb`;

    expect((await handleContact(form({ message }), deliver)).status).toBe("sent");
    expect((await handleContact(form({ message: `${message}b` }), deliver)).status).toBe("invalid");
  });

  it("answers a robot as a success without sending", async () => {
    const deliver = vi.fn();

    expect((await handleContact(form({ company: "x" }), deliver)).status).toBe("sent");
    expect(deliver).not.toHaveBeenCalled();
  });

  it("reports a delivery that failed", async () => {
    const state = await handleContact(form({}), async () => false);

    expect(state).toMatchObject({ status: "failed", values: { message: "Hola" } });
  });
});

it("warns at 100 characters left and turns red at 10", () => {
  expect([101, 100, 11, 10].map(counterTone)).toEqual(["ok", "near", "near", "low"]);
});
