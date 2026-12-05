import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ThemeSelector from "./ThemeSelector";

const links = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-xl">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-6 focus:top-3 focus:z-50 focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6">
        <Link href="/" className="shrink-0 font-semibold tracking-tight">
          Geovane2dd
        </Link>
        <div className="flex items-center gap-3 sm:gap-6">
          <nav aria-label="Primary navigation">
            <ul className="flex items-center gap-3 text-xs text-muted sm:gap-6 sm:text-sm">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition-colors hover:text-ink">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li className="hidden sm:block">
                <a
                  href="https://github.com/geovane2dd"
                  className="transition-colors hover:text-accent"
                >
                  GitHub <ArrowUpRight size={13} className="inline" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </nav>
          <ThemeSelector />
        </div>
      </div>
    </header>
  );
}
