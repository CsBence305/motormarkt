import { Badge } from "@/components/ui/badge";

import { SearchForm } from "./search-form";

export function HeroSection() {
  return (
    <section
      id="top"
      className="hero-noise relative isolate overflow-hidden bg-violet-blue pb-14 pt-12 text-white sm:pb-20 sm:pt-18"
    >
      <div
        aria-hidden="true"
        className="hero-glow pointer-events-none absolute inset-0 -z-10"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl animate-in fade-in slide-in-from-bottom-4 duration-700">
          <Badge
            variant="outline"
            className="mb-4 gap-2 rounded-full border-white/15 bg-white/10 px-3 py-1.5 text-xs font-bold tracking-wide text-pale-kings-blue"
          >
            <span className="size-2 rounded-full bg-pale-kings-blue" />2 300+
            ellenőrzött jármű
          </Badge>

          <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Ne csak autót keress.
            <br />
            <span className="text-pale-kings-blue">Találd meg a neked megfelelőt.</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-7 text-white/70 sm:text-lg">
            Átlátható műszaki adatok, valós fotók és egyszerű
            tesztvezetés-foglalás egy helyen.
          </p>
        </div>

        <SearchForm />
      </div>
    </section>
  );
}
