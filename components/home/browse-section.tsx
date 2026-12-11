import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { categories, popularBrands } from "@/lib/data";

import { SectionHeading } from "./section-heading";

export function BrowseSection() {
  return (
    <section
      id="markak"
      className="border-y border-ink/10 bg-white py-16 sm:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Gyors indítás"
          eyebrowClassName="text-violet-blue"
          title="Kezdd azzal, ami közel áll hozzád"
          className="max-w-2xl"
        />

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {/* Márkák */}
          <div className="rounded-md bg-pale-kings-blue p-6 sm:p-8">
            <h3 className="font-display text-xl font-extrabold">
              Népszerű márkák
            </h3>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {popularBrands.map((brand) => (
                <Link
                  key={brand.href}
                  href={brand.href}
                  className="focus-ring group flex items-center justify-between rounded-md bg-white px-4 py-3 text-sm font-bold transition hover:bg-ink hover:text-white"
                >
                  {brand.label}
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 text-ink/45 group-hover:text-white/70"
                  />
                </Link>
              ))}
            </div>
          </div>

          {/* Kategóriák */}
          <div className="rounded-md bg-ink focus-on-dark p-6 text-white sm:p-8">
            <h3 className="font-display text-xl font-extrabold">
              Milyen autót keresel?
            </h3>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {categories.map(({ label, href, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  className="focus-ring rounded-md border border-white/15 p-4 transition hover:border-pale-kings-blue hover:bg-white/10"
                >
                  <Icon aria-hidden="true" className="size-6" />
                  <span className="mt-2 block text-sm font-bold">{label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
