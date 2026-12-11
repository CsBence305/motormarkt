import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { featuredListings } from "@/lib/data";

import { ListingCard } from "./listing-card";
import { SectionHeading } from "./section-heading";

export function FeaturedListings() {
  return (
    <section
      id="hirdetesek"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading eyebrow="Friss kínálat" title="Kiemelt hirdetések" />
        <Link
          href="/jarmuvek"
          className="focus-ring inline-flex items-center gap-2 rounded-md text-lg font-extrabold text-navy transition hover:text-darker-navy"
        >
          Összes jármű <ArrowRight aria-hidden="true" className="size-5" />
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {featuredListings.map((listing) => (
          <ListingCard key={listing.id} listing={listing} />
        ))}
      </div>
    </section>
  );
}
