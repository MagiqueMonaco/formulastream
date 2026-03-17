"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Streams" },
  { href: "/calendar", label: "Calendar" },
];

export default function Navigation() {
  const pathname = usePathname();

  return (
    <header className="border-b border-[var(--border)] bg-[var(--background)]">
      <div className="page-shell">
        <div className="flex min-h-16 flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-[8px] bg-[var(--primary)] text-sm font-semibold text-white">
              FS
            </span>
            <div>
              <div className="text-base font-semibold tracking-tight text-[var(--foreground)]">
                Formula Stream
              </div>
              <div className="text-sm text-[var(--muted-foreground)]">
                F1 streams and schedule
              </div>
            </div>
          </Link>

          <nav className="flex items-center gap-5 text-sm" aria-label="Primary">
            {links.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === link.href
                  : pathname?.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`border-b-2 pb-1 ${
                    isActive
                      ? "border-[var(--primary)] text-[var(--foreground)]"
                      : "border-transparent text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
