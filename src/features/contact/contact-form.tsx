"use client";

import { useTranslations } from "next-intl";
import { useActionState, useEffect, useRef, useState, useSyncExternalStore } from "react";

import { track } from "@/lib/analytics";
import { readAudience, watchAudience } from "@/lib/audience";
import { cn } from "@/lib/utils";

import { sendContact } from "./actions";
import { counterTone, emptyState, type Field, MESSAGE_LIMIT } from "./schema";

const FIELD =
  "placeholder:text-muted-foreground focus-visible:outline-brand aria-invalid:border-destructive border-dashed outline-offset-2 focus-visible:outline-2";
const PROMPT = "text-brand min-w-24 font-bold";
const TONE = {
  ok: "text-muted-foreground",
  near: "text-warning",
  low: "text-destructive font-bold",
};

/** The form looks like a terminal session, like the one in the hero. */
export function ContactForm({ email }: { email: string }) {
  const t = useTranslations("Contact.form");
  const audience = useSyncExternalStore(watchAudience, readAudience, () => "recruiter" as const);
  const [state, action, pending] = useActionState(sendContact, emptyState);
  const [message, setMessage] = useState(state.values.message);
  const [errors, setErrors] = useState<Field[]>(state.errors);
  const [seen, setSeen] = useState(state);
  const form = useRef<HTMLFormElement>(null);

  // A new answer replaces what is on screen; typing then clears each error.
  if (seen !== state) {
    setSeen(state);
    setMessage(state.values.message);
    setErrors(state.errors);
  }

  useEffect(() => {
    if (state.status === "invalid") {
      form.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
    }
  }, [state]);

  // That it was sent, never what it says.
  useEffect(() => {
    if (state.status === "sent") track("contact_sent");
  }, [state]);

  const left = MESSAGE_LIMIT - message.length;
  const invalid = (field: Field) => errors.includes(field);
  const fix = (field: Field) => setErrors((list) => list.filter((item) => item !== field));
  const describe = (field: Field) => ({
    name: field,
    "aria-invalid": invalid(field),
    "aria-describedby": invalid(field) ? `${field}-error` : undefined,
  });
  const error = (field: Field) =>
    invalid(field) && (
      <span id={`${field}-error`} className="text-destructive w-full">
        {t(`errors.${field}`)}
      </span>
    );

  return (
    <form
      ref={form}
      action={action}
      noValidate
      className="bg-card shadow-brand/10 overflow-hidden rounded-2xl border font-mono text-sm shadow-[0_30px_80px_-20px]"
    >
      <div
        aria-hidden="true"
        className="text-muted-foreground flex items-center gap-2 border-b px-4 py-3 text-xs"
      >
        <span className="bg-border size-[11px] rounded-full" />
        <span className="bg-border size-[11px] rounded-full" />
        <span className="bg-brand size-[11px] rounded-full" />
        <span className="ml-1">{t("file")}</span>
      </div>
      <div className="grid gap-3.5 p-[clamp(16px,2.6vw,30px)]">
        <p aria-hidden="true">
          $ {t("command")}{" "}
          <span className="bg-brand motion-safe:animate-pulse inline-block h-4 w-2 align-middle" />
        </p>

        {(["name", "email"] as const).map((field) => (
          <div key={field} className="flex flex-wrap items-baseline gap-x-2.5">
            <label htmlFor={`contact-${field}`} className={PROMPT}>
              &gt; {t(`${field}.label`)}:
            </label>
            <input
              id={`contact-${field}`}
              type={field === "email" ? "email" : "text"}
              autoComplete={field}
              maxLength={field === "email" ? 200 : 100}
              defaultValue={state.values[field]}
              placeholder={t(`${field}.placeholder`)}
              onChange={() => fix(field)}
              className={cn(FIELD, "min-w-44 flex-1 border-b bg-transparent py-2.5")}
              {...describe(field)}
            />
            {error(field)}
          </div>
        ))}

        <div>
          <label htmlFor="contact-message" className={cn(PROMPT, "mb-2.5 block")}>
            &gt; {t("message.label")}:
          </label>
          <div className="relative">
            <textarea
              id="contact-message"
              maxLength={MESSAGE_LIMIT}
              value={message}
              placeholder={t(`message.placeholder.${audience}`)}
              onChange={(event) => {
                setMessage(event.target.value);
                fix("message");
              }}
              className={cn(
                FIELD,
                "block min-h-36 w-full resize-none rounded-lg border bg-transparent px-3 pt-2.5 pb-8",
              )}
              {...describe("message")}
            />
            <span
              data-counter={counterTone(left)}
              aria-live={left <= 10 ? "polite" : "off"}
              className={cn(
                "bg-card pointer-events-none absolute right-2 bottom-1.5 rounded-md px-1.5 text-xs transition-colors",
                TONE[counterTone(left)],
              )}
            >
              {left}/{MESSAGE_LIMIT}
            </span>
          </div>
          {error("message")}
        </div>

        {/* A trap for robots: people neither see it nor reach it. */}
        <div aria-hidden="true" className="absolute -left-[9999px]">
          <input name="company" tabIndex={-1} autoComplete="off" />
        </div>

        <button
          type="submit"
          disabled={pending}
          className="press border-brand text-brand hover:bg-primary hover:text-primary-foreground focus-visible:outline-brand justify-self-start rounded-lg border px-5 py-2.5 font-bold outline-offset-2 focus-visible:outline-2 disabled:opacity-60"
        >
          $ {t("send")} <span aria-hidden="true">⏎</span>
        </button>

        <div role="status" className="min-h-6">
          {pending || state.status === "sent" ? (
            <div className="text-brand">
              <p>{t("validating")}</p>
              <p>{t("sending")}</p>
              {!pending && <p>✓ {t("sent")}</p>}
            </div>
          ) : (
            state.status === "failed" && (
              <p className="text-destructive">
                {t.rich("failed", {
                  email: () => (
                    <a href={`mailto:${email}`} className="underline">
                      {email}
                    </a>
                  ),
                })}
              </p>
            )
          )}
        </div>
      </div>
    </form>
  );
}
