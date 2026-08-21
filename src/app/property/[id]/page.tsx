import Link from "next/link";
import { notFound } from "next/navigation";
import {
  BedDouble,
  Bath,
  Ruler,
  MapPin,
  ArrowLeft,
  Phone,
  Mail,
  ShieldCheck,
  CalendarDays,
} from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { connectDB } from "@/lib/mongodb";
import ListingModel from "@/models/Listing";
import AgentModel from "@/models/Agent";

function formatPKR(amount: number) {
  if (amount >= 10000000) return `PKR ${(amount / 10000000).toFixed(2)} Cr`;
  if (amount >= 100000) return `PKR ${(amount / 100000).toFixed(2)} Lac`;
  return `PKR ${amount.toLocaleString()}`;
}

async function getListing(id: string) {
  try {
    await connectDB();
    const listing = await ListingModel.findOne({ id }).lean();
    if (!listing) return null;

    const agent = await AgentModel.findOne({ name: (listing as any).agent }).lean();

    return {
      listing: JSON.parse(JSON.stringify(listing)),
      agent: agent ? JSON.parse(JSON.stringify(agent)) : null,
    };
  } catch {
    return null;
  }
}

export default async function PropertyDetailPage({ params }: { params: { id: string } }) {
  const data = await getListing(params.id);
  if (!data || !data.listing) notFound();

  const { listing, agent } = data;

  return (
    <div className="min-h-screen bg-canvas">
      <Navbar />

      {/* Hero image */}
      <div className="relative h-[42vh] w-full overflow-hidden sm:h-[52vh] lg:h-[60vh]">
        <img src={listing.image} alt={listing.title} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/70 via-ink-900/10 to-transparent" />

        <div className="absolute left-4 top-4 sm:left-6 sm:top-6">
          <Link
            href="/properties"
            className="focus-ring flex items-center gap-1.5 rounded-full border border-white/20 bg-black/30 px-3.5 py-2 text-[12.5px] font-medium text-white backdrop-blur-xl hover:bg-black/40"
          >
            <ArrowLeft size={14} />
            All Properties
          </Link>
        </div>

        <div className="absolute bottom-0 left-0 right-0 px-4 pb-6 sm:px-6 sm:pb-8 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <span className="inline-block rounded-full bg-gold px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-ink-900">
              {listing.status}
            </span>
            <h1 className="mt-3 max-w-2xl font-display text-[26px] font-semibold leading-tight text-white sm:text-[36px]">
              {listing.title}
            </h1>
            <p className="mt-2 flex items-center gap-1.5 text-[13px] text-white/70">
              <MapPin size={14} />
              {listing.address}, {listing.city}
            </p>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Left: details */}
          <div className="lg:col-span-2">
            <div className="rounded-key border border-ink-900/[0.06] bg-surface p-5 shadow-card sm:p-6">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-ink-900/[0.06] pb-5">
                {listing.beds > 0 && (
                  <span className="flex items-center gap-2 text-[13.5px] text-ink-700">
                    <BedDouble size={18} className="text-gold-dark" />
                    {listing.beds} Beds
                  </span>
                )}
                {listing.baths > 0 && (
                  <span className="flex items-center gap-2 text-[13.5px] text-ink-700">
                    <Bath size={18} className="text-gold-dark" />
                    {listing.baths} Baths
                  </span>
                )}
                <span className="flex items-center gap-2 text-[13.5px] text-ink-700">
                  <Ruler size={18} className="text-gold-dark" />
                  {listing.areaSqft.toLocaleString()} sqft
                </span>
                <span className="flex items-center gap-2 text-[13.5px] text-ink-700">
                  <CalendarDays size={18} className="text-gold-dark" />
                  Listed {listing.listedOn}
                </span>
              </div>

              <div className="mt-5">
                <p className="text-[12.5px] font-semibold uppercase tracking-wide text-ink-400">
                  Property Type
                </p>
                <p className="mt-1 text-[15px] font-medium text-ink-900">{listing.type}</p>
              </div>

              <div className="mt-5">
                <p className="text-[12.5px] font-semibold uppercase tracking-wide text-ink-400">
                  About this property
                </p>
                <p className="mt-2 text-[13.5px] leading-relaxed text-ink-700">
                  This {listing.type.toLowerCase()} is located at {listing.address} in{" "}
                  {listing.city}, offering {listing.areaSqft.toLocaleString()} sqft of space
                  {listing.beds > 0 ? ` across ${listing.beds} bedrooms` : ""}. Currently listed as{" "}
                  {listing.status}, this property is handled by {listing.agent} — reach out below
                  to schedule a viewing or ask any questions.
                </p>
              </div>
            </div>
          </div>

          {/* Right: price + agent card */}
          <div className="space-y-5">
            <div className="rounded-key border border-gold/20 bg-surface p-5 shadow-card">
              <p className="text-[12px] uppercase tracking-wide text-ink-400">Asking Price</p>
              <p className="mt-1 font-display text-[28px] font-semibold text-gold-dark">
                {formatPKR(listing.price)}
              </p>
              <div className="mt-4 flex items-center gap-2 rounded-key bg-signal-greenBg px-3 py-2 text-[12px] text-signal-green">
                <ShieldCheck size={14} />
                Verified listing
              </div>
            </div>

            <div className="rounded-key border border-ink-900/[0.06] bg-surface p-5 shadow-card">
              <p className="mb-3 text-[12.5px] font-semibold uppercase tracking-wide text-ink-400">
                Listing Agent
              </p>
              <div className="flex items-center gap-3">
                <img
                  src={agent?.avatar || "https://i.pravatar.cc/100"}
                  alt={listing.agent}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-display text-[15px] font-semibold text-ink-900">
                    {listing.agent}
                  </p>
                  {agent && <p className="text-[12px] text-ink-400">{agent.dealsClosed} deals closed</p>}
                </div>
              </div>

              <div className="mt-4 space-y-2">
                {agent?.phone && (
                  <a
                    href={`tel:${agent.phone}`}
                    className="focus-ring flex items-center justify-center gap-2 rounded-key bg-gradient-to-r from-gold-dark via-gold to-gold-light px-4 py-2.5 text-[13px] font-semibold text-ink-900 hover:opacity-90"
                  >
                    <Phone size={15} />
                    Call Agent
                  </a>
                )}
                {agent?.email && (
                  <a
                    href={`mailto:${agent.email}`}
                    className="focus-ring flex items-center justify-center gap-2 rounded-key border border-ink-900/10 px-4 py-2.5 text-[13px] font-medium text-ink-700 hover:bg-ink-900/[0.03]"
                  >
                    <Mail size={15} />
                    Email Agent
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
