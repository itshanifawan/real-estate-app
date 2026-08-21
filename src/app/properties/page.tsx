"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BedDouble, Bath, Ruler, MapPin, Search } from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";

interface Listing {
  id: string;
  title: string;
  address: string;
  city: string;
  price: number;
  status: string;
  type: string;
  beds: number;
  baths: number;
  areaSqft: number;
  agent: string;
  image: string;
}

function formatPKR(amount: number) {
  if (amount >= 10000000) return `PKR ${(amount / 10000000).toFixed(2)} Cr`;
  if (amount >= 100000) return `PKR ${(amount / 100000).toFixed(2)} Lac`;
  return `PKR ${amount.toLocaleString()}`;
}

const CITY_FILTERS = ["All Cities", "Islamabad", "Lahore", "Karachi", "Rawalpindi"];
const TYPE_FILTERS = ["All Types", "House", "Apartment", "Villa", "Plot", "Commercial"];

export default function AllPropertiesPage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [city, setCity] = useState("All Cities");
  const [type, setType] = useState("All Types");
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        // Public page — reads via a lightweight unauthenticated fetch is not
        // available (admin API is protected), so this calls the same
        // read-only public listing source used by the landing page.
        const res = await fetch("/api/public/listings");
        const data = await res.json();
        setListings(data.listings || []);
      } catch {
        setListings([]);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const filtered = listings.filter((l) => {
    if (city !== "All Cities" && l.city !== city) return false;
    if (type !== "All Types" && l.type !== type) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      if (!`${l.title} ${l.address} ${l.city}`.toLowerCase().includes(q)) return false;
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-canvas">
      <Navbar />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-10">
        <div className="mb-8">
          <p className="text-[12.5px] font-semibold uppercase tracking-wide text-gold-dark">
            Full Collection
          </p>
          <h1 className="mt-2 font-display text-[26px] font-semibold text-ink-900 sm:text-[32px]">
            Explore all properties
          </h1>
          <p className="mt-2 text-[13.5px] text-ink-400">
            {filtered.length} of {listings.length} properties matching your search
          </p>
        </div>

        {/* Filters */}
        <div className="mb-6 flex flex-col gap-3 rounded-key border border-ink-900/[0.06] bg-surface p-3 shadow-card sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by title, address, city..."
              className="focus-ring h-9 w-full rounded-key border border-ink-900/10 bg-canvas pl-9 pr-3 text-[12.5px] text-ink-900 outline-none placeholder:text-ink-400 focus:border-gold focus:bg-surface"
            />
          </div>
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="focus-ring h-9 rounded-key border border-ink-900/10 bg-canvas px-3 text-[12.5px] text-ink-900 outline-none focus:border-gold"
          >
            {CITY_FILTERS.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="focus-ring h-9 rounded-key border border-ink-900/10 bg-canvas px-3 text-[12.5px] text-ink-900 outline-none focus:border-gold"
          >
            {TYPE_FILTERS.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="py-16 text-center">
            <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-2 border-gold/20 border-t-gold" />
            <p className="text-[13px] text-ink-400">Loading properties...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-key border border-dashed border-ink-900/10 bg-surface py-16 text-center">
            <p className="text-[14px] font-medium text-ink-900">No properties match your filters</p>
            <p className="mt-1 text-[12.5px] text-ink-400">Try a different city, type, or search term.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((listing) => (
              <Link
                key={listing.id}
                href={`/property/${listing.id}`}
                className="group overflow-hidden rounded-key border border-ink-900/[0.06] bg-surface shadow-card transition-shadow hover:shadow-pop"
              >
                <div className="relative h-44 w-full overflow-hidden">
                  <img
                    src={listing.image}
                    alt={listing.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-gold px-2.5 py-1 text-[10.5px] font-semibold uppercase text-ink-900">
                    {listing.status}
                  </span>
                </div>
                <div className="p-4">
                  <p className="truncate font-display text-[15px] font-semibold text-ink-900">
                    {listing.title}
                  </p>
                  <p className="mt-1 flex items-center gap-1 truncate text-[12px] text-ink-400">
                    <MapPin size={12} />
                    {listing.address}, {listing.city}
                  </p>
                  <p className="mt-2 font-display text-[17px] font-semibold text-gold-dark">
                    {formatPKR(listing.price)}
                  </p>
                  <div className="mt-3 flex items-center gap-4 text-[12px] text-ink-400">
                    {listing.beds > 0 && (
                      <span className="flex items-center gap-1">
                        <BedDouble size={13} /> {listing.beds}
                      </span>
                    )}
                    {listing.baths > 0 && (
                      <span className="flex items-center gap-1">
                        <Bath size={13} /> {listing.baths}
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <Ruler size={13} /> {listing.areaSqft.toLocaleString()} sqft
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
