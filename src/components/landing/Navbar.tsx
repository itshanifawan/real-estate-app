"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Listings", href: "#listings" },
  { label: "Why Us", href: "#why-us" },
  { label: "Agents", href: "#agents" },
  { label: "Contact", href: "#contact" },
];

function HanifLogo() {
  return (
    <div className="group flex min-w-0 items-center gap-2 sm:gap-3">
      {/* Logo Mark */}
      <div className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-[10px] bg-[#0B0E1A] shadow-[0_6px_20px_rgba(11,14,26,0.15)] sm:h-10 sm:w-10 sm:rounded-xl">
        {/* Gold glow */}
        <div className="absolute inset-0 bg-[#D9B43A]/10 transition-opacity duration-300 group-hover:bg-[#D9B43A]/20" />

        {/* House / H mark */}
        <svg viewBox="0 0 40 40" fill="none" className="relative h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true">
          {/* Roof */}
          <path
            d="M6 18.5L20 7L34 18.5"
            stroke="#E7C65B"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Building */}
          <path
            d="M10 17.5V32H30V17.5"
            stroke="#E7C65B"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* H */}
          <path d="M15 21V29M25 21V29M15 25H25" stroke="white" strokeWidth="1.8" strokeLinecap="round" />

          {/* Gold foundation */}
          <path d="M7 32H33" stroke="#D9B43A" strokeWidth="2" strokeLinecap="round" />
        </svg>

        {/* Shine */}
        <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      </div>

      {/* Brand */}
      <div className="min-w-0 leading-none">
        <div className="truncate font-display text-[15px] font-bold tracking-[-0.025em] text-ink-900 sm:text-[18px]">
          Hanif
          <span className="text-[#B28A18]"> Real Estates</span>
        </div>

        <div className="mt-1.5 flex items-center gap-1.5 sm:gap-2">
          <span className="h-px w-4 shrink-0 bg-[#D9B43A] sm:w-5" />

          <span className="truncate text-[6.5px] font-semibold uppercase tracking-[0.18em] text-ink-400 sm:text-[8px] sm:tracking-[0.28em]">
            Property • Trust • Legacy
          </span>
        </div>
      </div>
    </div>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-ink-900/[0.06] bg-canvas/95 backdrop-blur-xl">
      <div className="mx-auto flex h-[66px] w-full max-w-7xl items-center justify-between px-4 sm:h-[72px] sm:px-6 lg:h-[76px] lg:px-10">
        {/* LOGO */}
        <Link href="/" onClick={() => setOpen(false)} aria-label="Hanif Real Estates Home" className="min-w-0">
          <HanifLogo />
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-5 md:flex lg:gap-7">
          {NAV_LINKS.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              className={`group relative whitespace-nowrap text-[12px] font-medium transition-colors duration-200 lg:text-[13px] ${
                index === 0 ? "text-ink-900" : "text-ink-700 hover:text-ink-900"
              }`}
            >
              {link.label}

              {/* Active underline */}
              {index === 0 && (
                <span className="absolute -bottom-[9px] left-0 h-[2px] w-full rounded-full bg-[#D9B43A]" />
              )}

              {/* Hover underline */}
              {index !== 0 && (
                <span className="absolute -bottom-[9px] left-0 h-[2px] w-0 rounded-full bg-[#D9B43A] transition-all duration-300 group-hover:w-full" />
              )}
            </a>
          ))}
        </nav>

        {/* DESKTOP ACTIONS */}
        <div className="hidden items-center gap-2.5 md:flex lg:gap-3">
          <Link
            href="/dashboard"
            className="focus-ring rounded-xl border border-ink-900/10 bg-white/50 px-3.5 py-2.5 text-[11.5px] font-medium text-ink-700 transition-all duration-200 hover:border-ink-900/20 hover:bg-white hover:text-ink-900 lg:px-4 lg:text-[12.5px]"
          >
            Agent Login
          </Link>

          <a
            href="#listings"
            className="focus-ring group flex items-center gap-1.5 rounded-xl bg-[#0B0E1A] px-3.5 py-2.5 text-[11.5px] font-semibold text-white shadow-[0_6px_20px_rgba(11,14,26,0.15)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#151A2B] hover:shadow-[0_10px_28px_rgba(11,14,26,0.22)] lg:gap-2 lg:px-4 lg:text-[12.5px]"
          >
            Browse Listings
            <ArrowUpRight
              size={13}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 lg:h-[14px] lg:w-[14px]"
            />
          </a>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="focus-ring shrink-0 rounded-[10px] border border-ink-900/10 bg-white p-2 text-ink-900 transition-colors hover:bg-ink-900/[0.04] sm:rounded-xl sm:p-2.5 md:hidden"
        >
          {open ? (
            <X size={19} strokeWidth={1.8} className="sm:h-5 sm:w-5" />
          ) : (
            <Menu size={19} strokeWidth={1.8} className="sm:h-5 sm:w-5" />
          )}
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="border-t border-ink-900/[0.06] bg-canvas/95 px-4 pb-4 pt-3 shadow-xl backdrop-blur-xl sm:px-6 sm:pb-5 sm:pt-4 md:hidden">
          <div className="mx-auto w-full max-w-7xl">
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-3.5 py-3 text-[13px] font-medium transition-colors sm:px-4 sm:text-[14px] ${
                    index === 0 ? "bg-[#D9B43A]/10 text-ink-900" : "text-ink-700 hover:bg-ink-900/[0.04] hover:text-ink-900"
                  }`}
                >
                  <span className="flex items-center justify-between">
                    {link.label}
                    {index === 0 && <span className="h-1.5 w-1.5 rounded-full bg-[#D9B43A]" />}
                  </span>
                </a>
              ))}

              {/* Mobile divider */}
              <div className="my-2.5 h-px bg-ink-900/[0.06] sm:my-3" />

              {/* Agent Login */}
              <Link
                href="/dashboard"
                onClick={() => setOpen(false)}
                className="rounded-xl border border-ink-900/10 px-4 py-3 text-center text-[12.5px] font-medium text-ink-700 transition-colors hover:bg-ink-900/[0.03] sm:text-[13.5px]"
              >
                Agent Login
              </Link>

              {/* Browse */}
              <a
                href="#listings"
                onClick={() => setOpen(false)}
                className="mt-1 flex items-center justify-center gap-2 rounded-xl bg-[#0B0E1A] px-4 py-3 text-[12.5px] font-semibold text-white sm:text-[13.5px]"
              >
                Browse Listings
                <ArrowUpRight size={14} className="sm:h-[15px] sm:w-[15px]" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
