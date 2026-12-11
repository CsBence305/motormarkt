import Link from "next/link";

import { Button } from "@/components/ui/button";
import { navLinks } from "@/lib/data";

import { Logo } from "./logo";
import { MobileNav } from "./mobile-nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-mist/90 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Logo />

        <nav
          aria-label="Fő navigáció"
          className="hidden items-center gap-7 text-sm font-semibold lg:flex"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="focus-ring rounded-md text-ink/70 transition hover:text-violet-blue"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-3 sm:flex">
            <Button
              variant="ghost"
              className="focus-ring font-semibold hover:bg-ink/5"
            >
              Belépés
            </Button>
            <Button className="focus-ring bg-ink font-bold text-white hover:bg-violet-blue">
              Fiók létrehozása
            </Button>
          </div>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
