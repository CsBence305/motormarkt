"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { navLinks } from "@/lib/data";

/**
 * Vezérelt (open/onOpenChange) Sheet, asChild / render nélkül,
 * így Base UI-os és Radix-os shadcn-nel is működik.
 */
export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        type="button"
        variant="outline"
        size="icon"
        aria-label="Menü megnyitása"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(true)}
        className="focus-ring size-11 border-ink/15 bg-transparent lg:hidden"
      >
        <Menu className="size-6" />
      </Button>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          id="mobile-menu"
          side="right"
          className="w-[min(22rem,88vw)] gap-0 bg-mist p-6 shadow-lift sm:max-w-none"
        >
          <SheetHeader className="p-0">
            <SheetTitle className="font-display text-xl font-extrabold">
              Menü
            </SheetTitle>
            <SheetDescription className="sr-only">
              Navigáció és fiókműveletek
            </SheetDescription>
          </SheetHeader>

          <nav
            aria-label="Mobil navigáció"
            className="mt-10 flex flex-col gap-2 text-lg font-bold"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="focus-ring rounded-md px-4 py-3 hover:bg-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <SheetFooter className="mt-auto grid gap-3 p-0">
            <Button
              variant="outline"
              className="focus-ring h-12 border-ink/15 font-bold"
            >
              Belépés
            </Button>
            <Button className="focus-ring h-12 font-bold">
              Fiók létrehozása
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  );
}
