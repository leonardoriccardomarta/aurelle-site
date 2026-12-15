"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { site } from "@/config/site";

const navLinks = [
  { href: "/themes/mirel", label: "Themes" },
  { href: "/services", label: "Services" },
  { href: "/journal", label: "Journal" },
  { href: "/docs", label: "Docs" },
  { href: "/support", label: "Support" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/themes/mirel" ? pathname.startsWith("/themes") : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="border-b border-line bg-background">
      <div className="page-width flex items-center justify-between gap-8 py-5 md:py-6">
        <Link
          href="/"
          className="shrink-0 whitespace-nowrap font-heading text-[1.5rem] leading-none tracking-[0.01em] text-foreground transition-opacity hover:opacity-80 md:text-[1.625rem]"
          aria-label={`${site.name}, home`}
          onClick={() => setMenuOpen(false)}
        >
          {site.name}
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-7 lg:gap-8">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`inline-flex min-h-11 shrink-0 items-center whitespace-nowrap text-sm transition-colors ${
                      active
                        ? "font-medium text-foreground underline decoration-accent decoration-1 underline-offset-8"
                        : "text-muted hover:text-foreground hover:underline hover:decoration-line hover:underline-offset-8"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <Link href="/services#quote" className="btn hidden whitespace-nowrap md:inline-flex">
            Request Quote
          </Link>

          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center rounded-[4px] border border-line px-3 text-sm font-medium text-foreground transition-colors hover:border-foreground md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-line bg-background md:hidden"
        >
          <div className="page-width py-3">
            <ul className="divide-y divide-line">
              {[...navLinks, { href: "/privacy", label: "Privacy & Licensing" }].map((link) => {
                const active = isActive(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setMenuOpen(false)}
                      className={`flex min-h-12 items-center justify-between text-[0.9375rem] ${
                        active ? "font-medium text-accent" : "text-foreground"
                      }`}
                    >
                      <span>{link.label}</span>
                      <span aria-hidden="true" className="text-muted">
                        &rarr;
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 grid gap-2.5 border-t border-line pt-4 pb-2">
              <Link
                href="/services#quote"
                onClick={() => setMenuOpen(false)}
                className="btn w-full"
              >
                Request Custom Quote
              </Link>
              <Link
                href="/themes/mirel#live-demo"
                onClick={() => setMenuOpen(false)}
                className="btn btn--quiet w-full"
              >
                Preview Mirel Demo
              </Link>
            </div>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
