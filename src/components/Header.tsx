import Link from "next/link";

const links = [
  { href: "/#sections", label: "Sections" },
  { href: "/docs", label: "Documentation" },
  { href: "/support", label: "Support" },
  { href: "/privacy", label: "Privacy" },
];

export default function Header() {
  return (
    <header className="border-b border-line bg-background">
      <div className="page-width flex items-center justify-between gap-8 py-5 md:py-6">
        <Link
          href="/"
          className="shrink-0 whitespace-nowrap font-heading text-[1.625rem] leading-none tracking-[0.02em]"
          aria-label="Mirel, home"
        >
          Mirel
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-11 shrink-0 items-center whitespace-nowrap text-sm text-muted transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-4">
          <nav aria-label="Mobile quick links" className="flex items-center gap-4 md:hidden">
            <Link href="/docs" className="inline-flex min-h-11 shrink-0 items-center whitespace-nowrap text-sm text-muted hover:text-foreground">
              Docs
            </Link>
            <Link href="/support" className="inline-flex min-h-11 shrink-0 items-center whitespace-nowrap text-sm text-muted hover:text-foreground">
              Support
            </Link>
          </nav>
          <Link href="/docs" className="btn hidden md:inline-flex">
            Read docs
          </Link>
        </div>
      </div>
    </header>
  );
}
