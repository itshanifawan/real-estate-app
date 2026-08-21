"use client";

import { useEffect, useRef, useState } from "react";
import {
  Search,
  MapPin,
  Home as HomeIcon,
  Sparkles,
  ArrowUpRight,
  ShieldCheck,
  Building2,
  TrendingUp,
} from "lucide-react";

const CITIES = [
  "Any City",
  "Islamabad",
  "Lahore",
  "Karachi",
  "Rawalpindi",
];

const TYPES = [
  "Any Type",
  "House",
  "Apartment",
  "Villa",
  "Plot",
  "Commercial",
];

export function Hero() {
  const [city, setCity] = useState("Any City");
  const [type, setType] = useState("Any Type");

  const heroRef = useRef<HTMLElement>(null);

  /* =========================================================
     MOUSE PARALLAX
  ========================================================= */

  useEffect(() => {
    const hero = heroRef.current;

    if (!hero) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = hero.getBoundingClientRect();

      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      hero.style.setProperty("--mouse-x", `${x}`);
      hero.style.setProperty("--mouse-y", `${y}`);
    };

    hero.addEventListener("mousemove", handleMouseMove);

    return () => {
      hero.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  /* =========================================================
     SEARCH
  ========================================================= */

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();

    document
      .getElementById("listings")
      ?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section
      ref={heroRef}
      id="home"
      className="hero-premium relative isolate min-h-[100svh] overflow-hidden bg-[#070914] text-white"
    >
      {/* =====================================================
          CINEMATIC BACKGROUND
      ===================================================== */}

      <div className="absolute inset-0 -z-20 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=2200&q=90"
          alt=""
          className="hero-bg-image h-full w-full object-cover"
        />

        {/* Dark cinematic overlay */}
        <div className="absolute inset-0 bg-[#070914]/75" />

        {/* Horizontal cinematic gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#070914] via-[#070914]/70 to-[#070914]/30" />

        {/* Bottom fade */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#070914] via-transparent to-[#070914]/60" />
      </div>

      {/* =====================================================
          PREMIUM GRID
      ===================================================== */}

      <div className="hero-grid pointer-events-none absolute inset-0 -z-10" />

      {/* =====================================================
          AMBIENT LIGHTS
      ===================================================== */}

      <div className="hero-orb hero-orb-gold pointer-events-none absolute left-[-25%] top-[12%] -z-10 sm:left-[-18%] lg:left-[-12%] lg:top-[15%]" />

      <div className="hero-orb hero-orb-blue pointer-events-none absolute right-[-25%] top-[35%] -z-10 sm:right-[-18%] lg:right-[-10%]" />

      <div className="hero-orb hero-orb-small pointer-events-none absolute bottom-[-10%] left-[42%] -z-10" />

      {/* =====================================================
          TOP PREMIUM LABEL
      ===================================================== */}

      <div className="absolute left-1/2 top-24 z-10 hidden -translate-x-1/2 lg:block">
        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.045] px-4 py-2 backdrop-blur-xl">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D9B43A] opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#D9B43A]" />
          </span>

          <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-white/60">
            Pakistan&apos;s Premium Property Network
          </span>
        </div>
      </div>

      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <div className="relative mx-auto flex min-h-[100svh] w-full max-w-7xl items-center px-4 pb-16 pt-28 sm:px-6 sm:pb-20 sm:pt-32 lg:px-10 lg:pb-20">
        <div className="grid w-full items-center gap-12 sm:gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          {/* =================================================
              LEFT CONTENT
          ================================================= */}

          <div className="relative z-10 mx-auto w-full max-w-3xl lg:mx-0">
            {/* Mobile Badge */}

            <div className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-[#D9B43A]/25 bg-[#D9B43A]/10 px-3.5 py-2 sm:mb-6 sm:px-4 lg:hidden">
              <Sparkles
                size={13}
                className="shrink-0 text-[#E7C65B]"
              />

              <span className="truncate text-[8px] font-medium uppercase tracking-[0.14em] text-[#E7C65B] sm:text-[10px] sm:tracking-[0.18em]">
                Premium Property Network
              </span>
            </div>

            {/* Eyebrow */}

            <div className="hero-fade-up mb-6 hidden items-center gap-3 lg:flex">
              <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#D9B43A]" />

              <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#D9B43A]">
                Since 2010 · Trusted by Thousands
              </span>
            </div>

            {/* Heading */}

            <h1
              className="hero-fade-up font-display text-[38px] font-semibold leading-[1.06] tracking-[-0.035em] xs:text-[42px] sm:text-[60px] lg:text-[76px]"
              style={{ animationDelay: "100ms" }}
            >
              Find a place
              <br />

              <span className="relative inline-block">
                <span className="hero-gold-text">
                  worth calling
                </span>

                {/* Gold underline */}

                <svg
                  className="absolute -bottom-2 left-0 h-3 w-full sm:-bottom-3"
                  viewBox="0 0 500 20"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 14C120 4 300 5 498 12"
                    stroke="#D9B43A"
                    strokeWidth="2"
                    strokeLinecap="round"
                    opacity="0.65"
                  />
                </svg>
              </span>

              <br />

              <span className="text-white">
                home.
              </span>
            </h1>

            {/* Description */}

            <p
              className="hero-fade-up mt-6 max-w-xl text-[13px] leading-6 text-white/55 sm:mt-8 sm:text-[17px] sm:leading-7"
              style={{ animationDelay: "220ms" }}
            >
              Discover verified homes, apartments, villas and investment
              opportunities across Pakistan — curated for people who expect
              more from their next address.
            </p>

            {/* =================================================
                SEARCH PANEL
            ================================================= */}

            <form
              onSubmit={handleSearch}
              className="hero-search hero-fade-up relative mt-8 w-full max-w-2xl sm:mt-9"
              style={{ animationDelay: "340ms" }}
            >
              {/* Glow */}

              <div className="absolute -inset-1 rounded-[22px] bg-gradient-to-r from-[#D9B43A]/20 via-white/5 to-[#D9B43A]/10 opacity-70 blur-xl sm:rounded-[24px]" />

              <div className="relative rounded-[20px] border border-white/15 bg-[#101322]/80 p-2 shadow-2xl backdrop-blur-2xl sm:rounded-[22px]">
                <div className="flex flex-col gap-2 md:flex-row">
                  {/* Location */}

                  <div className="group flex min-w-0 flex-1 items-center gap-3 rounded-[15px] border border-transparent px-3 py-3 transition-all duration-300 hover:border-white/10 hover:bg-white/[0.035] sm:rounded-[16px] sm:px-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D9B43A]/10">
                      <MapPin
                        size={17}
                        className="text-[#E7C65B]"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="mb-0.5 text-[9px] font-medium uppercase tracking-[0.18em] text-white/35">
                        Location
                      </p>

                      <select
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full cursor-pointer bg-transparent text-[13px] font-medium text-white outline-none [&>option]:bg-[#101322]"
                      >
                        {CITIES.map((c) => (
                          <option key={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Property Type */}

                  <div className="group flex min-w-0 flex-1 items-center gap-3 rounded-[15px] border border-transparent px-3 py-3 transition-all duration-300 hover:border-white/10 hover:bg-white/[0.035] sm:rounded-[16px] sm:px-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.05]">
                      <Building2
                        size={17}
                        className="text-white/70"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="mb-0.5 text-[9px] font-medium uppercase tracking-[0.18em] text-white/35">
                        Property Type
                      </p>

                      <select
                        value={type}
                        onChange={(e) => setType(e.target.value)}
                        className="w-full cursor-pointer bg-transparent text-[13px] font-medium text-white outline-none [&>option]:bg-[#101322]"
                      >
                        {TYPES.map((t) => (
                          <option key={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Search Button */}

                  <button
                    type="submit"
                    className="hero-search-button group relative flex min-h-[56px] w-full items-center justify-center gap-2 overflow-hidden rounded-[15px] bg-gradient-to-br from-[#E7C65B] via-[#C9A227] to-[#9C7812] px-6 text-[13px] font-bold text-[#090B15] shadow-[0_10px_35px_rgba(201,162,39,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_15px_45px_rgba(201,162,39,0.4)] active:scale-[0.98] sm:rounded-[16px] md:min-h-[62px] md:w-auto md:min-w-[145px]"
                  >
                    {/* Shimmer */}

                    <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

                    <Search
                      size={16}
                      strokeWidth={2.5}
                      className="relative"
                    />

                    <span className="relative">
                      Search
                    </span>

                    <ArrowUpRight
                      size={15}
                      className="relative opacity-50 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </button>
                </div>
              </div>
            </form>

            {/* =================================================
                TRUST ROW
            ================================================= */}

            <div
              className="hero-fade-up mt-6 flex flex-col items-start gap-3 text-[10px] text-white/40 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-3 sm:text-[11px]"
              style={{ animationDelay: "450ms" }}
            >
              <div className="flex items-center gap-2">
                <ShieldCheck
                  size={14}
                  className="text-[#D9B43A]"
                />

                Verified Properties
              </div>

              <div className="hidden h-3 w-px bg-white/10 sm:block" />

              <div className="flex items-center gap-2">
                <TrendingUp
                  size={14}
                  className="text-[#D9B43A]"
                />

                Smart Investments
              </div>

              <div className="hidden h-3 w-px bg-white/10 sm:block" />

              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />

                120+ Active Listings
              </div>
            </div>
          </div>

          {/* =================================================
              RIGHT VISUAL
          ================================================= */}

          <div className="relative hidden min-h-[540px] lg:block">
            {/* Main Property Image */}

            <div className="hero-property-image absolute right-0 top-1/2 w-[470px] max-w-full -translate-y-1/2">
              <div className="relative overflow-hidden rounded-[30px] border border-white/15 bg-white/5 p-2 shadow-[0_30px_100px_rgba(0,0,0,0.5)] backdrop-blur-sm">
                <div className="relative h-[500px] overflow-hidden rounded-[24px]">
                  <img
                    src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000&q=90"
                    alt="Luxury modern property"
                    className="h-full w-full object-cover transition-transform duration-[1.5s] hover:scale-105"
                  />

                  {/* Image overlay */}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/10" />

                  {/* Verified badge */}

                  <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/15 bg-black/30 px-3 py-2 backdrop-blur-xl">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />

                    <span className="text-[10px] font-medium text-white/80">
                      VERIFIED LISTING
                    </span>
                  </div>

                  {/* Property Information */}

                  <div className="absolute bottom-5 left-5 right-5">
                    <div className="mb-3 flex items-center gap-2 text-white/60">
                      <MapPin size={13} />

                      <span className="text-[11px]">
                        F-7, Islamabad
                      </span>
                    </div>

                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <h3 className="font-display text-2xl font-semibold">
                          The Grand Residence
                        </h3>

                        <p className="mt-1 text-[11px] text-white/45">
                          5 Beds · 6 Baths · 1 Kanal
                        </p>
                      </div>

                      <div className="shrink-0 rounded-xl border border-white/10 bg-white/10 px-3 py-2 backdrop-blur-xl">
                        <p className="text-[9px] uppercase tracking-wider text-white/40">
                          Starting
                        </p>

                        <p className="mt-0.5 text-sm font-semibold text-[#E7C65B]">
                          PKR 8.5 Cr
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* =================================================
                FLOATING PROPERTY CARD
            ================================================= */}

            <div className="hero-float-card absolute -left-4 top-16 z-20 rounded-2xl border border-white/10 bg-[#111525]/80 p-4 shadow-2xl backdrop-blur-2xl">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D9B43A]/10">
                  <HomeIcon
                    size={18}
                    className="text-[#E7C65B]"
                  />
                </div>

                <div>
                  <p className="font-display text-xl font-semibold text-white">
                    500+
                  </p>

                  <p className="text-[10px] text-white/40">
                    Properties Sold
                  </p>
                </div>
              </div>
            </div>

            {/* =================================================
                RATING CARD
            ================================================= */}

            <div className="hero-float-card-delayed absolute -bottom-1 left-2 z-20 rounded-2xl border border-white/10 bg-[#111525]/80 px-4 py-3 shadow-2xl backdrop-blur-2xl">
              <div className="flex items-center gap-3">
                {/* Avatars */}

                <div className="flex -space-x-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#111525] bg-[#D9B43A] text-[9px] font-bold text-[#111525]">
                    A
                  </div>

                  <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#111525] bg-[#E8E8E8] text-[9px] font-bold text-[#111525]">
                    M
                  </div>

                  <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#111525] bg-[#9C8B65] text-[9px] font-bold text-white">
                    Z
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-1">
                    <span className="text-sm font-semibold text-white">
                      4.9
                    </span>

                    <span className="text-[#D9B43A]">
                      ★★★★★
                    </span>
                  </div>

                  <p className="text-[9px] text-white/40">
                    Trusted by 2,000+ clients
                  </p>
                </div>
              </div>
            </div>

            {/* =================================================
                DECORATIVE RINGS
            ================================================= */}

            <div className="hero-ring pointer-events-none absolute -right-10 top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full border border-[#D9B43A]/10" />

            <div className="hero-ring-2 pointer-events-none absolute -right-20 top-1/2 h-[600px] w-[600px] -translate-y-1/2 rounded-full border border-white/[0.035]" />
          </div>
        </div>
      </div>

      {/* =====================================================
          SCROLL INDICATOR
      ===================================================== */}

      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/25 lg:flex">
        <span className="text-[9px] uppercase tracking-[0.3em]">
          Explore
        </span>

        <div className="flex h-8 w-5 justify-center rounded-full border border-white/15 pt-1.5">
          <span className="h-1.5 w-0.5 animate-bounce rounded-full bg-[#D9B43A]" />
        </div>
      </div>
    </section>
  );
}