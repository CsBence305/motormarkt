import Link from "next/link";

import { Card } from "@/components/ui/card";
import { features } from "@/lib/data";
import { cn } from "@/lib/utils";

import { SectionHeading } from "./section-heading";

export function WhySection() {
  return (
    <section
      id="miert"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8"
    >
      <div className="grid items-center gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <SectionHeading
          eyebrow="Bizalom minden kilométeren"
          title="Egy nyugodtabb autóvásárlásért"
        >
          <p className="mt-5 max-w-md leading-7 text-ink/65">
            A MotorMarkt-on az információ nem apróbetűs részlet. Minden
            hirdetésnél a döntéshez fontos adatok kerülnek előre.
          </p>
          <Link
            href="/#kapcsolat"
            className="focus-ring mt-7 inline-flex rounded-md bg-white px-5 py-3 text-sm font-extrabold text-light-yellow transition hover:bg-light-yellow hover:text-white"
          >
            Kérj segítséget a választáshoz
          </Link>
        </SectionHeading>

        <div className="grid gap-4 sm:grid-cols-2">
          {features.map(({ title, description, icon: Icon, iconClassName }) => (
            <Card
              key={title}
              className="gap-0 rounded-md border-0 bg-white p-6 shadow-card"
            >
              <span
                className={cn(
                  "grid size-11 place-items-center rounded-md",
                  iconClassName,
                )}
              >
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <h3 className="mt-5 font-display text-lg font-extrabold">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-ink/65">
                {description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
