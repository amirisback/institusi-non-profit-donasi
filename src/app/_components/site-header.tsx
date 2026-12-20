"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BrandMarkIcon, CloseIcon, HeartHandIcon, MenuIcon } from "./icons";

interface SiteHeaderProps {
  appName: string;
  shortName: string;
  navLabels: {
    home: string;
    profile: string;
    donate: string;
    transparency: string;
    announcements: string;
    registration: string;
    menu: string;
    close: string;
  };
}

export function SiteHeader({ appName, shortName, navLabels }: SiteHeaderProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: "/", label: navLabels.home },
    { href: "/profil", label: navLabels.profile },
    { href: "/transparansi", label: navLabels.transparency },
    { href: "/pengumuman", label: navLabels.announcements },
    { href: "/pendaftaran", label: navLabels.registration },
  ];

  function isActive(href: string): boolean {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border/85 bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label={appName}
        >
          <BrandMarkIcon className="h-9 w-9 shrink-0" />
          <div className="flex min-w-0 flex-col">
            <span className="truncate text-sm font-extrabold leading-tight tracking-tight text-foreground sm:text-base">
              {shortName}
            </span>
            <span className="hidden truncate text-[11px] font-medium leading-tight text-muted-foreground sm:block">
              Nusantara · Sejak 2016
            </span>
          </div>
        </Link>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-1 md:flex"
        >
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-lg px-3 py-2 text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  active
                    ? "bg-secondary text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/donasi"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground whitespace-nowrap shadow-xs transition-opacity hover:opacity-92 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <HeartHandIcon className="h-4 w-4" />
            <span>{navLabels.donate}</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? navLabels.close : navLabels.menu}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:hidden"
          >
            {mobileOpen ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Navigasi seluler"
          className="border-t border-border bg-card px-4 pb-5 pt-3 shadow-md md:hidden"
        >
          <ul className="space-y-1">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`flex min-h-11 items-center rounded-xl px-4 text-base font-semibold transition-colors ${
                      active
                        ? "bg-secondary text-primary"
                        : "text-foreground hover:bg-muted"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li className="pt-2">
              <Link
                href="/donasi"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-4 text-base font-semibold text-primary-foreground"
              >
                <HeartHandIcon className="h-4 w-4" />
                <span>{navLabels.donate} Sekarang</span>
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
