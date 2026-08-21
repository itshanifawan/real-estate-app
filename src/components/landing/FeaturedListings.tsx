import Link from "next/link";
import {
  BedDouble,
  Bath,
  Ruler,
  MapPin,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { connectDB } from "@/lib/mongodb";
import ListingModel from "@/models/Listing";
import { SaveButton } from "./SaveButton";

function formatPKR(amount: number) {
  if (amount >= 10000000) {
    return `PKR ${(amount / 10000000).toFixed(2)} Cr`;
  }

  if (amount >= 100000) {
    return `PKR ${(amount / 100000).toFixed(2)} Lac`;
  }

  return `PKR ${amount.toLocaleString()}`;
}

async function getFeaturedListings() {
  try {
    await connectDB();

    const listings = await ListingModel.find({
      status: {
        $in: ["active", "pending"],
      },
    })
      .sort({
        views: -1,
      })
      .limit(6)
      .lean();

    return JSON.parse(JSON.stringify(listings));
  } catch {
    return [];
  }
}

export async function FeaturedListings() {
  const listings = await getFeaturedListings();

  return (
    <section
      id="listings"
      className="relative overflow-hidden bg-[#070914] py-16 sm:py-20 lg:py-28"
    >
      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.018]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(217,180,58,1) 1px, transparent 1px), linear-gradient(90deg, rgba(217,180,58,1) 1px, transparent 1px)",
            backgroundSize: "70px 70px",
          }}
        />

        <div className="absolute left-[-25%] top-[25%] h-[300px] w-[300px] rounded-full bg-[#C9A227]/[0.045] blur-[120px] sm:left-[-15%] sm:h-[400px] sm:w-[400px] lg:left-[-10%] lg:h-[450px] lg:w-[450px] lg:blur-[150px]" />

        <div className="absolute right-[-25%] bottom-[5%] h-[300px] w-[300px] rounded-full bg-blue-600/[0.035] blur-[120px] sm:right-[-15%] sm:h-[400px] sm:w-[400px] lg:right-[-10%] lg:h-[500px] lg:w-[500px] lg:blur-[160px]" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">

        {/* =====================================================
            HEADER
        ===================================================== */}

        <div className="mb-10 flex flex-col gap-6 sm:mb-12 lg:flex-row lg:items-end lg:justify-between">

          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-6 bg-gradient-to-r from-transparent to-[#C9A227] sm:w-8" />

              <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#D9B43A] sm:text-[10px] sm:tracking-[0.28em]">
                Curated Collection
              </p>
            </div>

            <h2 className="font-display text-[28px] font-semibold leading-tight tracking-[-0.025em] text-white sm:text-[40px]">
              Properties worth
              <span className="ml-2 text-[#D9B43A]">
                discovering
              </span>
            </h2>

            <p className="mt-4 max-w-xl text-[13px] leading-6 text-white/40 sm:text-[14px]">
              Explore some of our most sought-after properties,
              selected from verified listings across Pakistan&apos;s
              leading real-estate markets.
            </p>
          </div>

          <a
            href="#contact"
            className="group flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-5 py-3 text-[11px] font-medium text-white/70 backdrop-blur-xl transition-all duration-300 hover:border-[#C9A227]/30 hover:bg-[#C9A227]/10 hover:text-[#E7C65B]"
          >
            Talk to an expert

            <ArrowUpRight
              size={14}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>

        {/* =====================================================
            EMPTY STATE
        ===================================================== */}

        {listings.length === 0 ? (
          <div className="relative overflow-hidden rounded-[24px] border border-white/[0.07] bg-white/[0.025] px-5 py-16 text-center backdrop-blur-xl sm:rounded-[28px] sm:px-6 sm:py-20">

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#C9A227]/20 bg-[#C9A227]/10 text-[#D9B43A]">
              <Sparkles size={22} />
            </div>

            <h3 className="mt-5 font-display text-xl font-semibold text-white">
              Something beautiful is coming
            </h3>

            <p className="mx-auto mt-2 max-w-md text-[12px] leading-6 text-white/35">
              New verified properties are being added to our
              collection. Check back soon to discover your next
              address.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12">

            {/* =================================================
                FEATURED PROPERTY
            ================================================= */}

            {listings[0] && (
              <Link
                href={`/property/${listings[0].id}`}
                className="group relative overflow-hidden rounded-[22px] border border-white/[0.08] bg-white/[0.025] sm:rounded-[28px] lg:col-span-7"
              >

                <div className="relative h-[430px] overflow-hidden sm:h-[500px] lg:h-[590px]">

                  <img
                    src={listings[0].image}
                    alt={listings[0].title}
                    className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#070914] via-[#070914]/20 to-transparent" />

                  <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/20" />

                  {/* TOP BADGES */}

                  <div className="absolute left-3 right-3 top-3 flex items-start justify-between gap-3 sm:left-5 sm:right-5 sm:top-5">

                    <div className="flex min-w-0 flex-wrap gap-2">

                      <div className="flex items-center gap-1.5 rounded-full border border-emerald-300/20 bg-emerald-500/10 px-2.5 py-1.5 backdrop-blur-xl sm:px-3">

                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />

                        <span className="text-[8px] font-semibold uppercase tracking-[0.12em] text-emerald-300 sm:text-[9px] sm:tracking-[0.15em]">
                          {listings[0].status}
                        </span>

                      </div>

                      <div className="rounded-full border border-white/10 bg-black/30 px-2.5 py-1.5 text-[8px] font-medium uppercase tracking-[0.1em] text-white/70 backdrop-blur-xl sm:px-3 sm:text-[9px]">
                        {listings[0].type}
                      </div>

                    </div>

                    <SaveButton />

                  </div>

                  {/* FEATURED LABEL */}

                  <div className="absolute left-3 top-[68px] flex items-center gap-1.5 rounded-full bg-[#D9B43A] px-2.5 py-1.5 text-[8px] font-bold uppercase tracking-[0.12em] text-[#070914] shadow-[0_8px_30px_rgba(201,162,39,0.25)] sm:left-5 sm:top-20 sm:px-3 sm:text-[9px] sm:tracking-[0.15em]">

                    <Sparkles size={10} />

                    Featured

                  </div>

                  {/* BOTTOM CONTENT */}

                  <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-7">

                    <div className="mb-3 flex min-w-0 items-center gap-1.5 text-white/55">

                      <MapPin
                        size={13}
                        className="shrink-0 text-[#D9B43A]"
                      />

                      <span className="truncate text-[10px] sm:text-[11px]">
                        {listings[0].address}, {listings[0].city}
                      </span>

                    </div>

                    <h3 className="max-w-xl font-display text-[23px] font-semibold leading-tight text-white sm:text-[32px]">
                      {listings[0].title}
                    </h3>

                    <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-5">

                      <div>
                        <p className="text-[9px] uppercase tracking-[0.2em] text-white/35">
                          Asking Price
                        </p>

                        <p className="mt-1 font-display text-[20px] font-semibold text-[#E7C65B] sm:text-[22px]">
                          {formatPKR(listings[0].price)}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-x-4 gap-y-2 text-[9px] text-white/55 sm:text-[10px]">

                        {listings[0].beds > 0 && (
                          <span className="flex items-center gap-1.5">
                            <BedDouble size={14} className="text-white/40" />
                            {listings[0].beds} Beds
                          </span>
                        )}

                        {listings[0].baths > 0 && (
                          <span className="flex items-center gap-1.5">
                            <Bath size={14} className="text-white/40" />
                            {listings[0].baths} Baths
                          </span>
                        )}

                        <span className="flex items-center gap-1.5">
                          <Ruler size={14} className="text-white/40" />
                          {listings[0].areaSqft.toLocaleString()} sqft
                        </span>

                      </div>

                    </div>

                  </div>
                </div>
              </Link>
            )}

            {/* =================================================
                SECONDARY PROPERTIES
            ================================================= */}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:col-span-5 lg:grid-cols-1">

              {listings.slice(1, 4).map((listing: any) => (
                <Link
                  key={listing.id}
                  href={`/property/${listing.id}`}
                  className="group relative flex min-h-[170px] overflow-hidden rounded-[20px] border border-white/[0.07] bg-white/[0.025] backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-[#C9A227]/20 hover:bg-white/[0.04] hover:shadow-[0_20px_60px_rgba(0,0,0,0.3)] sm:min-h-[190px] sm:rounded-[24px]"
                >

                  {/* IMAGE */}

                  <div className="relative w-[38%] shrink-0 overflow-hidden sm:w-[42%]">

                    <img
                      src={listing.image}
                      alt={listing.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#070914]/60" />

                    <div className="absolute left-2 top-2 rounded-full border border-white/10 bg-black/30 px-2 py-1 text-[7px] font-semibold uppercase tracking-wider text-white/70 backdrop-blur-xl sm:left-3 sm:top-3 sm:px-2.5 sm:text-[8px]">
                      {listing.type}
                    </div>

                  </div>

                  {/* CONTENT */}

                  <div className="flex min-w-0 flex-1 flex-col justify-between p-3 pr-10 sm:p-5">

                    <div>

                      <div className="mb-2 flex items-center gap-1.5 text-white/35">

                        <MapPin
                          size={11}
                          className="shrink-0 text-[#C9A227]"
                        />

                        <span className="truncate text-[8px] sm:text-[9px]">
                          {listing.city}
                        </span>

                      </div>

                      <h3 className="line-clamp-2 font-display text-[13px] font-semibold leading-5 text-white transition-colors duration-300 group-hover:text-[#E7C65B] sm:text-[14px]">
                        {listing.title}
                      </h3>

                      <p className="mt-2 font-display text-[15px] font-semibold text-[#D9B43A] sm:text-[16px]">
                        {formatPKR(listing.price)}
                      </p>

                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[8px] text-white/35 sm:text-[9px]">

                      {listing.beds > 0 && (
                        <span className="flex items-center gap-1">
                          <BedDouble size={12} />
                          {listing.beds}
                        </span>
                      )}

                      {listing.baths > 0 && (
                        <span className="flex items-center gap-1">
                          <Bath size={12} />
                          {listing.baths}
                        </span>
                      )}

                      <span className="flex items-center gap-1">
                        <Ruler size={12} />
                        {listing.areaSqft.toLocaleString()} sqft
                      </span>

                    </div>

                    <div className="absolute bottom-3 right-3 flex h-7 w-7 items-center justify-center rounded-full border border-white/[0.08] text-white/25 transition-all duration-300 group-hover:border-[#C9A227]/30 group-hover:bg-[#C9A227] group-hover:text-[#070914] sm:bottom-4 sm:right-4">

                      <ArrowUpRight
                        size={12}
                        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />

                    </div>

                  </div>
                </Link>
              ))}

            </div>
          </div>
        )}

        {/* =====================================================
            BOTTOM CTA
        ===================================================== */}

        {listings.length > 0 && (
          <div className="mt-8 flex flex-col items-start gap-5 border-t border-white/[0.06] pt-7 sm:mt-10 sm:flex-row sm:items-center sm:justify-between">

            <div className="flex items-center gap-3">

              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#C9A227]/10 text-[#D9B43A]">
                <ShieldCheck size={16} />
              </div>

              <div>
                <p className="text-[11px] font-medium text-white/65">
                  Verified property collection
                </p>

                <p className="mt-0.5 text-[9px] text-white/25">
                  Listings reviewed by our property team
                </p>
              </div>

            </div>

            <Link
              href="/properties"
              className="group flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D9B43A] to-[#B78C1C] px-5 py-3 text-[11px] font-bold text-[#070914] shadow-[0_10px_35px_rgba(201,162,39,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_15px_45px_rgba(201,162,39,0.3)] sm:w-auto"
            >
              Explore all properties

              <ArrowRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

          </div>
        )}

      </div>
    </section>
  );
}
