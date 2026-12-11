"use client";

import { useState } from "react";
import { Heart } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type FavoriteButtonProps = {
  name: string;
  className?: string;
};

export function FavoriteButton({ name, className }: FavoriteButtonProps) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <Button
      type="button"
      size="icon"
      variant="ghost"
      aria-label={`${name} kedvencekhez adása`}
      aria-pressed={isFavorite}
      onClick={() => setIsFavorite((v) => !v)}
      className={cn(
        "focus-ring size-9 rounded-full bg-ink/65 text-white backdrop-blur transition hover:bg-violet-blue hover:text-white",
        isFavorite && "bg-violet-blue",
        className,
      )}
    >
      <Heart className={cn("size-4", isFavorite && "fill-current")} />
    </Button>
  );
}
