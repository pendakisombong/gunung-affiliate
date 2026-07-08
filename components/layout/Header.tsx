"use client";

import Link from "next/link";
import { useState } from "react";
import { Mountain, Menu, X, Search } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-earth-200 dark:border-earth-700 bg-white/80 dark:bg-earth-900/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 transition-opacity hover:opacity-80"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-mountain shadow-sm">
            <Mountain className="h-5 w-5 text-white" />
          </div>
          <span className="font-heading text-lg font-semibold text-earth-900 dark:text-white">
            {SITE_CONFIG.name}
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "px-3 py-2 text-sm font-medium rounded-lg",
                "text-earth-600 hover:text-earth-900",
                "hover:bg-earth-100 dark:text-earth-400 dark:hover:text-white dark:hover:bg-earth-800",
                "transition-all duration-200"
              )}
            >
              {link.label}
            </Link>
          ))}
          <div className="ml-2 pl-2 border-l border-earth-200 dark:border-earth-700 flex items-center gap-2">
            <Link
              href="/cari"
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-xl",
                "text-earth-500 hover:text-earth-700",
                "hover:bg-earth-100 dark:hover:bg-earth-700",
                "transition-all duration-200"
              )}
              aria-label="Search"
            >
              <Search className="h-5 w-5" />
            </Link>
            <ThemeToggle />
          </div>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <Link
            href="/cari"
            className="flex h-9 w-9 items-center justify-center rounded-xl text-earth-500 hover:text-earth-700 hover:bg-earth-100 dark:hover:bg-earth-700 transition-all"
            aria-label="Search"
          >
            <Search className="h-5 w-5" />
          </Link>
          <ThemeToggle />
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-9 w-9 items-center justify-center rounded-xl text-earth-600 hover:bg-earth-100 dark:hover:bg-earth-700 transition-all"
            aria-label="Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="border-t border-earth-200 dark:border-earth-700 bg-white dark:bg-earth-900 md:hidden animate-slide-down">
          <div className="space-y-1 px-4 py-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 text-sm font-medium rounded-lg text-earth-600 hover:text-earth-900 hover:bg-earth-100 dark:text-earth-400 dark:hover:text-white dark:hover:bg-earth-800 transition-all"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
