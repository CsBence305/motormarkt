"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Search, SlidersHorizontal } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  ANY,
  bodyOptions,
  fuelOptions,
  gearboxOptions,
  mileageOptions,
  priceOptions,
  yearOptions,
} from "@/lib/data";

import { FilterSelect } from "./filter-select";

type Filters = {
  q: string;
  price: string;
  year: string;
  fuel: string;
  gearbox: string;
  mileage: string;
  body: string;
};

const emptyFilters: Filters = {
  q: "",
  price: "",
  year: "",
  fuel: "",
  gearbox: "",
  mileage: "",
  body: "",
};

/** Ide navigál a keresés – állítsd a saját találati oldaladra. */
const RESULTS_PATH = "/jarmuvek";

export function SearchForm() {
  const router = useRouter();
  const [filters, setFilters] = useState<Filters>(emptyFilters);
  const [showMore, setShowMore] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const update = (key: keyof Filters) => (value: string) =>
    setFilters((prev) => ({ ...prev, [key]: value }));

  function runSearch() {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(filters)) {
      const trimmed = value.trim();
      if (trimmed && trimmed !== ANY) params.set(key, trimmed);
    }
    const query = params.toString();
    router.push(query ? `${RESULTS_PATH}?${query}` : RESULTS_PATH);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    runSearch();
  }

  function resetAdvanced() {
    setFilters((prev) => ({ ...prev, gearbox: "", mileage: "", body: "" }));
  }

  /** Váltó / futásteljesítmény / karosszéria – asztalin és a mobil drawerben is. */
  function advancedFields(idPrefix: string) {
    return (
      <>
        <FilterSelect
          id={`${idPrefix}-gearbox`}
          label="Váltó"
          placeholder="Mindegy"
          options={gearboxOptions}
          value={filters.gearbox}
          onValueChange={update("gearbox")}
        />
        <FilterSelect
          id={`${idPrefix}-mileage`}
          label="Futásteljesítmény"
          placeholder="Mindegy"
          options={mileageOptions}
          value={filters.mileage}
          onValueChange={update("mileage")}
        />
        <FilterSelect
          id={`${idPrefix}-body`}
          label="Karosszéria"
          placeholder="Mindegy"
          options={bodyOptions}
          value={filters.body}
          onValueChange={update("body")}
        />
      </>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Autókereső"
      className="mt-9 rounded-md bg-white p-4 text-ink shadow-lift animate-in fade-in slide-in-from-bottom-6 duration-700 sm:p-5"
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="font-display text-lg font-bold">
          Találd meg a következő autódat
        </p>

        {/* Mobil szűrők – vezérelt Drawer, asChild nélkül */}
        <Button
          type="button"
          variant="secondary"
          aria-expanded={drawerOpen}
          aria-controls="filter-drawer"
          onClick={() => setDrawerOpen(true)}
          className="focus-ring gap-2 bg-mist font-bold hover:bg-sand md:hidden"
        >
          <SlidersHorizontal className="size-4" />
          Szűrők
        </Button>

        <Drawer open={drawerOpen} onOpenChange={setDrawerOpen}>
          <DrawerContent id="filter-drawer" className="max-h-[88vh] bg-white">
            <DrawerHeader className="text-left">
              <DrawerTitle className="font-display text-xl font-extrabold">
                Szűrők
              </DrawerTitle>
              <DrawerDescription className="sr-only">
                Részletes szűrők
              </DrawerDescription>
            </DrawerHeader>

            <div className="grid gap-4 overflow-y-auto px-4">
              {advancedFields("mobile")}
            </div>

            <DrawerFooter className="grid grid-cols-2 gap-3">
              <Button
                type="button"
                variant="outline"
                className="focus-ring h-12 border-ink/15 font-bold"
                onClick={resetAdvanced}
              >
                Visszaállítás
              </Button>
              <Button
                type="button"
                className="focus-ring h-12 font-bold"
                onClick={() => {
                  setDrawerOpen(false);
                  runSearch();
                }}
              >
                Találatok mutatása
              </Button>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </div>

      {/* Fő mezők */}
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-[1.25fr_1fr_.8fr_.9fr_auto]">
        <div>
          <Label htmlFor="search-q" className="sr-only">
            Márka vagy modell
          </Label>
          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-ink/45"
            />
            <Input
              id="search-q"
              type="search"
              placeholder="Márka vagy modell"
              value={filters.q}
              onChange={(e) => update("q")(e.target.value)}
              className="focus-ring h-12 rounded-md border-ink/15 bg-mist px-10 text-sm placeholder:text-ink/45"
            />
          </div>
        </div>

        <FilterSelect
          id="search-price"
          label="Árkategória"
          placeholder="Teljes árkategória"
          hideLabel
          options={priceOptions}
          value={filters.price}
          onValueChange={update("price")}
        />
        <FilterSelect
          id="search-year"
          label="Évjárat"
          hideLabel
          options={yearOptions}
          value={filters.year}
          onValueChange={update("year")}
        />
        <FilterSelect
          id="search-fuel"
          label="Üzemanyag"
          hideLabel
          options={fuelOptions}
          value={filters.fuel}
          onValueChange={update("fuel")}
        />

        <Button
          type="submit"
          className="focus-ring h-12 px-6 text-sm font-extrabold hover:bg-darker-navy md:col-span-2 lg:col-span-1"
        >
          Keresés <ArrowRight aria-hidden="true" className="size-4" />
        </Button>
      </div>

      {/* Asztali „További szűrők” */}
      <div className="mt-4 hidden border-t border-ink/10 pt-4 md:block">
        <div className="flex items-center gap-5 text-sm font-semibold text-ink/65">
          <span>További szűrők:</span>
          {["Váltó", "Futásteljesítmény", "Karosszéria"].map((label) => (
            <button
              key={label}
              type="button"
              aria-expanded={showMore}
              aria-controls="advanced-filters"
              onClick={() => setShowMore((v) => !v)}
              className="focus-ring rounded hover:text-navy"
            >
              {label}
            </button>
          ))}
        </div>

        {showMore && (
          <div
            id="advanced-filters"
            className="mt-4 grid gap-3 animate-in fade-in slide-in-from-top-2 md:grid-cols-3"
          >
            {advancedFields("desktop")}
          </div>
        )}
      </div>
    </form>
  );
}
