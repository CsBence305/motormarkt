"use client";

import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Option } from "@/lib/data";
import { cn } from "@/lib/utils";

type FilterSelectProps = {
  id: string;
  label: string;
  /** Ami üres állapotban látszik (alapból a label). */
  placeholder?: string;
  options: Option[];
  value: string;
  onValueChange: (value: string) => void;
  hideLabel?: boolean;
  className?: string;
};

export function FilterSelect({
  id,
  label,
  placeholder,
  options,
  value,
  onValueChange,
  hideLabel = false,
  className,
}: FilterSelectProps) {
  // A megjelenő szöveget mi számoljuk ki: a Base UI magától a nyers
  // értéket ("benzin") mutatná a címke ("Benzin") helyett.
  const selectedLabel = options.find((o) => o.value === value)?.label;

  return (
    <div className={cn("grid gap-2", className)}>
      <Label
        htmlFor={id}
        className={cn("text-sm font-bold", hideLabel && "sr-only")}
      >
        {label}
      </Label>
      <Select
        value={value}
        // Base UI null-t is küldhet, Radix mindig stringet.
        onValueChange={(next) => onValueChange(next ?? "")}
      >
        <SelectTrigger
          id={id}
          className="focus-ring h-12 w-full rounded-md border-ink/15 bg-mist px-3 text-sm text-ink data-[size=default]:h-12"
        >
          <SelectValue>
            <span className={cn(!selectedLabel && "text-ink/60")}>
              {selectedLabel ?? placeholder ?? label}
            </span>
          </SelectValue>
        </SelectTrigger>
        {/* Ugyanaz a lekerekítés, mint a mezőn (rounded-md) */}
        <SelectContent className="rounded-md">
          {options.map((option) => (
            <SelectItem
              key={option.value}
              value={option.value}
              className="rounded-sm"
            >
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
