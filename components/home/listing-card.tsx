import Image from "next/image";
import { MapPin } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { BadgeTone, Listing } from "@/lib/data";
import { formatNumber } from "@/lib/format";
import { cn } from "@/lib/utils";

import { FavoriteButton } from "./favorite-button";

const badgeToneClass: Record<BadgeTone, string> = {
  light: "bg-white/95 text-ink",
  pale: "bg-pale-kings-blue text-violet-blue",
  violet: "bg-violet-blue text-white",
};

export function ListingCard({ listing }: { listing: Listing }) {
  return (
    <Card className="group gap-0 overflow-hidden rounded-md border-0 bg-white py-0 shadow-card transition-shadow hover:shadow-lift">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={listing.image}
          alt={listing.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <Badge
          className={cn(
            "absolute left-3 top-3 rounded-full px-2.5 py-1 text-xs font-bold",
            badgeToneClass[listing.badge.tone],
          )}
        >
          {listing.badge.label}
        </Badge>
        <FavoriteButton
          name={listing.name}
          className="absolute right-3 top-3"
        />
      </div>

      <CardContent className="p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-violet-blue">
          {listing.category}
        </p>
        <h3 className="mt-2 font-display text-lg font-extrabold">
          {listing.name}
        </h3>
        <p className="mt-2 text-2xl font-extrabold">
          {formatNumber(listing.price)} <span className="text-base">Ft</span>
        </p>

        <dl className="mt-4 grid grid-cols-3 border-t border-ink/10 pt-4 text-xs text-ink/60">
          <div>
            <dt className="sr-only">Évjárat</dt>
            <dd>{listing.year}</dd>
          </div>
          <div>
            <dt className="sr-only">Kilométer</dt>
            <dd>{formatNumber(listing.mileageKm)} km</dd>
          </div>
          <div>
            <dt className="sr-only">Üzemanyag</dt>
            <dd>{listing.fuel}</dd>
          </div>
        </dl>

        <p className="mt-4 flex items-center gap-1 text-xs font-medium text-ink/50">
          <MapPin aria-hidden="true" className="size-3.5" />
          {listing.location}
        </p>
      </CardContent>
    </Card>
  );
}
