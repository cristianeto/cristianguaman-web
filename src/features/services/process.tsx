import { useTranslations } from "next-intl";

import { FigureCanvas } from "@/components/motion/figure-canvas";

const STEPS = ["talk", "proposal", "build", "ship"] as const;

export function Process() {
  const t = useTranslations("Process");

  return (
    <section
      id="process"
      className="relative grid gap-8 px-[clamp(16px,5vw,72px)] py-20 lg:grid-cols-[1.1fr_1fr] lg:items-center"
    >
      <div>
        <p className="text-brand mb-3 font-mono text-[13px] tracking-[0.14em] uppercase">
          {t("kicker")}
        </p>
        <h2 className="mb-8 text-[clamp(34px,4.2vw,62px)] leading-none font-bold tracking-[-0.035em]">
          {t("title")}
        </h2>
        <ol>
          {STEPS.map((step, i) => (
            <li key={step} className="flex gap-5 border-t py-4">
              <span className="text-brand font-mono text-[13px] leading-7">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-xl font-bold">{t(`steps.${step}.title`)}</h3>
                <p className="text-muted-foreground">{t(`steps.${step}.text`)}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className="h-64 lg:h-[420px]">
        <FigureCanvas figure="steps" active />
      </div>
    </section>
  );
}
