import { z } from "zod";

export const MESSAGE_LIMIT = 500;

export type Field = "name" | "email" | "message";

export type ContactState = {
  status: "idle" | "invalid" | "sent" | "failed";
  values: Record<Field, string>;
  errors: Field[];
};

export type ContactMessage = Record<Field, string>;

export const emptyState: ContactState = {
  status: "idle",
  values: { name: "", email: "", message: "" },
  errors: [],
};

/** Browsers count a line break as one character but send two. */
const oneLineBreak = (text: string) => text.replace(/\r\n/g, "\n");

const schema = z.object({
  // It goes into the subject, so it stays on one line.
  name: z
    .string()
    .transform((value) => value.replace(/\s+/g, " ").trim())
    .pipe(z.string().min(1).max(100)),
  email: z.string().trim().pipe(z.email().max(200)),
  message: z
    .string()
    .transform((value) => oneLineBreak(value).trim())
    .pipe(z.string().min(1).max(MESSAGE_LIMIT)),
});

/** How urgent the number of characters left is. */
export const counterTone = (left: number) => (left <= 10 ? "low" : left <= 100 ? "near" : "ok");

export async function handleContact(
  data: FormData,
  deliver: (message: ContactMessage) => Promise<boolean>,
): Promise<ContactState> {
  const text = (key: string) => String(data.get(key) ?? "");
  // A field people never see: only a robot fills it, and it gets the same answer as a success.
  if (text("company")) return { ...emptyState, status: "sent" };

  const values = { name: text("name"), email: text("email"), message: text("message") };
  const parsed = schema.safeParse(values);
  if (!parsed.success) {
    const errors = [...new Set(parsed.error.issues.map((issue) => issue.path[0] as Field))];
    return { status: "invalid", values, errors };
  }

  return (await deliver(parsed.data))
    ? { ...emptyState, status: "sent" }
    : { status: "failed", values, errors: [] };
}
