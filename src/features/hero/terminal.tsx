"use client";

import { useEffect, useState } from "react";

import { useReducedMotion } from "@/components/motion/use-reduced-motion";

export type TerminalEntry = { command: string; answer: string };

const TYPE_MS = 45;
const HOLD_MS = 1800;

function Entry({ command, answer }: TerminalEntry) {
  return (
    <p>
      <span className="text-brand block">{command}</span>
      <span className="block">{answer}</span>
    </p>
  );
}

/** Types one entry after another. Without motion, or without JavaScript, shows them all. */
function TypedEntry({ entries }: { entries: TerminalEntry[] }) {
  const [{ index, typed }, setProgress] = useState({ index: 0, typed: 0 });
  const { command, answer } = entries[index];
  const done = typed >= answer.length;

  useEffect(() => {
    const timer = setTimeout(
      () =>
        setProgress(
          done ? { index: (index + 1) % entries.length, typed: 0 } : { index, typed: typed + 1 },
        ),
      done ? HOLD_MS : TYPE_MS,
    );
    return () => clearTimeout(timer);
  }, [done, entries.length, index, typed]);

  return (
    <div className="grid">
      {/* Invisible copies reserve the height of the longest entry. */}
      {entries.map((entry) => (
        <div key={entry.command} className="invisible col-start-1 row-start-1">
          <Entry {...entry} />
        </div>
      ))}
      <div className="col-start-1 row-start-1">
        <p>
          <span className="text-brand block">{command}</span>
          <span className="block">
            {answer.slice(0, typed)}
            <span className="bg-brand ml-0.5 inline-block h-3.5 w-2 animate-pulse align-[-2px]" />
          </span>
        </p>
      </div>
    </div>
  );
}

export function Terminal({ entries }: { entries: TerminalEntry[] }) {
  const still = useReducedMotion();

  return (
    <div className="border-border bg-card/85 [&_p]:text-wrap mt-8 max-w-130 rounded-2xl border px-4.5 py-3.5 font-mono text-xs backdrop-blur-sm sm:text-[13.5px]">
      {/* Screen readers always get the whole text, never the letter by letter version. */}
      <div className="sr-only">
        {entries.map((entry) => (
          <Entry key={entry.command} {...entry} />
        ))}
      </div>
      <div aria-hidden="true" data-testid="terminal">
        {still ? (
          <div className="space-y-2">
            {entries.map((entry) => (
              <Entry key={entry.command} {...entry} />
            ))}
          </div>
        ) : (
          <TypedEntry entries={entries} />
        )}
      </div>
    </div>
  );
}
