import Link from "next/link";

import { contact, footerColumns } from "@/lib/data";

export function SiteFooter() {
  return (
    <footer className="focus-on-dark bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <Link
            href="/#top"
            className="focus-ring rounded font-display text-xl font-extrabold"
          >
            Motor<span className="text-pale-kings-blue">Markt</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-6 text-white/60">
            Egy nyugodtabb és átláthatóbb út a következő autódhoz.
          </p>
        </div>

        {footerColumns.map((column) => (
          <div key={column.title}>
            <h2 className="text-sm font-bold text-pale-kings-blue">{column.title}</h2>
            <ul className="mt-4 space-y-3 text-sm text-white/65">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="focus-ring rounded hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h2 className="text-sm font-bold text-pale-kings-blue">Elérhetőség</h2>
          <address className="mt-4 text-sm not-italic leading-7 text-white/65">
            {contact.addressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
            <a
              href={contact.phoneHref}
              className="focus-ring rounded hover:text-white"
            >
              {contact.phoneDisplay}
            </a>
          </address>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-white/45">
        © 2026 MotorMarkt.
      </div>
    </footer>
  );
}
