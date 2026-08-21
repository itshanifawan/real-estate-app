"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Shell } from "@/components/layout/Shell";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Modal, FormField, inputClass, primaryButtonClass } from "@/components/ui/Modal";
import {
  Eye,
  Pencil,
  Trash2,
  Plus,
  BedDouble,
  Bath,
  Ruler,
  Search,
  Building2,
  LayoutGrid,
  List,
  MapPin,
  UserRound,
  ArrowUpDown,
  X,
} from "lucide-react";

interface Listing {
  id: string;
  title: string;
  address: string;
  city: string;
  price: number;
  status: "active" | "pending" | "sold" | "draft";
  type: "House" | "Apartment" | "Villa" | "Plot" | "Commercial";
  beds: number;
  baths: number;
  areaSqft: number;
  agent: string;
  image: string;
  listedOn: string;
  views: number;
}

function formatPKR(amount: number) {
  if (amount >= 10000000) return `PKR ${(amount / 10000000).toFixed(2)} Cr`;
  if (amount >= 100000) return `PKR ${(amount / 100000).toFixed(2)} Lac`;
  return `PKR ${amount.toLocaleString()}`;
}

const FILTERS = ["All", "Active", "Pending", "Sold", "Draft"];

const emptyForm = {
  title: "",
  address: "",
  city: "",
  price: "",
  status: "draft",
  type: "House",
  beds: "",
  baths: "",
  areaSqft: "",
  agent: "",
  image: "",
  listedOn: new Date().toISOString().slice(0, 10),
};

function ListingsPageInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");

  const [modalMode, setModalMode] = useState<
    "add" | "edit" | "view" | null
  >(null);

  const [form, setForm] = useState<typeof emptyForm>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All Types");
  const [sortBy, setSortBy] = useState("Newest");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  async function loadListings(status = filter) {
    setLoading(true);

    try {
      const qs = status !== "All" ? `?status=${status}` : "";
      const res = await fetch(`/api/listings${qs}`);
      const data = await res.json();

      setListings(data.listings || []);
    } catch {
      setListings([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadListings(filter);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

  // Auto-open the Add modal when arriving from Topbar's "New Listing" button
  useEffect(() => {
    if (searchParams.get("new") === "1") {
      setForm({ ...emptyForm, listedOn: new Date().toISOString().slice(0, 10) });
      setEditingId(null);
      setModalMode("add");
      router.replace("/listings"); // strip the query param so refresh doesn't reopen it
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  function openAdd() {
    setForm({
      ...emptyForm,
      listedOn: new Date().toISOString().slice(0, 10),
    });
    setEditingId(null);
    setModalMode("add");
  }

  function openEdit(listing: Listing) {
    setForm({
      title: listing.title,
      address: listing.address,
      city: listing.city,
      price: String(listing.price),
      status: listing.status,
      type: listing.type,
      beds: String(listing.beds),
      baths: String(listing.baths),
      areaSqft: String(listing.areaSqft),
      agent: listing.agent,
      image: listing.image,
      listedOn: listing.listedOn,
    });

    setEditingId(listing.id);
    setModalMode("edit");
  }

  function openView(listing: Listing) {
    setForm({
      title: listing.title,
      address: listing.address,
      city: listing.city,
      price: String(listing.price),
      status: listing.status,
      type: listing.type,
      beds: String(listing.beds),
      baths: String(listing.baths),
      areaSqft: String(listing.areaSqft),
      agent: listing.agent,
      image: listing.image,
      listedOn: listing.listedOn,
    });

    setEditingId(listing.id);
    setModalMode("view");
  }

  async function handleDelete(id: string) {
    if (!confirm(`Delete listing ${id}? This cannot be undone.`)) return;

    try {
      const res = await fetch(`/api/listings/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setListings((prev) => prev.filter((l) => l.id !== id));
      }
    } catch {
      alert("Unable to delete this listing.");
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);

    try {
      if (modalMode === "add") {
        const res = await fetch("/api/listings", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });

        const data = await res.json();

        if (res.ok) {
          setListings((prev) => [data.listing, ...prev]);
          setModalMode(null);
        } else {
          alert(data?.error || "Unable to add listing.");
        }
      } else if (modalMode === "edit" && editingId) {
        const res = await fetch(`/api/listings/${editingId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });

        const data = await res.json();

        if (res.ok) {
          setListings((prev) =>
            prev.map((l) =>
              l.id === editingId ? data.listing : l
            )
          );

          setModalMode(null);
        } else {
          alert(data?.error || "Unable to update listing.");
        }
      }
    } catch {
      alert("Something went wrong. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  const filteredListings = useMemo(() => {
    let result = [...listings];

    const query = search.trim().toLowerCase();

    if (query) {
      result = result.filter((listing) =>
        [
          listing.id,
          listing.title,
          listing.address,
          listing.city,
          listing.agent,
          listing.type,
        ]
          .join(" ")
          .toLowerCase()
          .includes(query)
      );
    }

    if (typeFilter !== "All Types") {
      result = result.filter((listing) => listing.type === typeFilter);
    }

    result.sort((a, b) => {
      if (sortBy === "Price: Low") {
        return a.price - b.price;
      }

      if (sortBy === "Price: High") {
        return b.price - a.price;
      }

      if (sortBy === "Views") {
        return (b.views || 0) - (a.views || 0);
      }

      return new Date(b.listedOn).getTime() - new Date(a.listedOn).getTime();
    });

    return result;
  }, [listings, search, typeFilter, sortBy]);

  const stats = useMemo(() => {
    return {
      total: listings.length,
      active: listings.filter((l) => l.status === "active").length,
      pending: listings.filter((l) => l.status === "pending").length,
      sold: listings.filter((l) => l.status === "sold").length,
    };
  }, [listings]);

  const readOnly = modalMode === "view";

  return (
    <Shell
      title="Listings"
      subtitle={`${listings.length} properties in inventory`}
    >
      {/* TOP STATS */}
      <div className="mb-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="rounded-key border border-ink-900/[0.06] bg-surface p-4 shadow-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11.5px] font-medium uppercase tracking-wide text-ink-400">
                Total Listings
              </p>
              <p className="mt-1 font-display text-[24px] font-semibold text-ink-900">
                {stats.total}
              </p>
            </div>

            <div className="rounded-key bg-ink-900/[0.05] p-2.5 text-ink-700">
              <Building2 size={18} />
            </div>
          </div>
        </div>

        <div className="rounded-key border border-ink-900/[0.06] bg-surface p-4 shadow-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11.5px] font-medium uppercase tracking-wide text-ink-400">
                Active
              </p>
              <p className="mt-1 font-display text-[24px] font-semibold text-signal-green">
                {stats.active}
              </p>
            </div>

            <div className="rounded-key bg-signal-greenBg p-2.5 text-signal-green">
              <LayoutGrid size={18} />
            </div>
          </div>
        </div>

        <div className="rounded-key border border-ink-900/[0.06] bg-surface p-4 shadow-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11.5px] font-medium uppercase tracking-wide text-ink-400">
                Pending
              </p>
              <p className="mt-1 font-display text-[24px] font-semibold text-signal-amber">
                {stats.pending}
              </p>
            </div>

            <div className="rounded-key bg-signal-amberBg p-2.5 text-signal-amber">
              <ArrowUpDown size={18} />
            </div>
          </div>
        </div>

        <div className="rounded-key border border-ink-900/[0.06] bg-surface p-4 shadow-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11.5px] font-medium uppercase tracking-wide text-ink-400">
                Sold
              </p>
              <p className="mt-1 font-display text-[24px] font-semibold text-gold-dark">
                {stats.sold}
              </p>
            </div>

            <div className="rounded-key bg-gold/15 p-2.5 text-gold-dark">
              <Building2 size={18} />
            </div>
          </div>
        </div>
      </div>

      {/* FILTER TOOLBAR */}
      <div className="mb-5 rounded-key border border-ink-900/[0.06] bg-surface p-3 shadow-card">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
          {/* Search */}
          <div className="relative min-w-0 flex-1">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400"
            />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search properties, city, address, agent..."
              className="focus-ring h-9 w-full rounded-key border border-ink-900/10 bg-canvas pl-9 pr-9 text-[12.5px] text-ink-900 outline-none placeholder:text-ink-400 focus:border-gold focus:bg-surface"
            />

            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-ink-400 hover:bg-ink-900/[0.05] hover:text-ink-900"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Status */}
          <div className="flex flex-wrap items-center gap-1.5">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`focus-ring rounded-key px-3 py-1.5 text-[12px] font-medium transition-colors ${
                  filter === f
                    ? "bg-ink-900 text-white"
                    : "border border-ink-900/10 bg-surface text-ink-700 hover:bg-ink-900/[0.03]"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Type */}
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className={`${inputClass} !h-9 !w-auto min-w-[125px]`}
          >
            <option>All Types</option>
            <option>House</option>
            <option>Apartment</option>
            <option>Villa</option>
            <option>Plot</option>
            <option>Commercial</option>
          </select>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className={`${inputClass} !h-9 !w-auto min-w-[125px]`}
          >
            <option>Newest</option>
            <option>Price: Low</option>
            <option>Price: High</option>
            <option>Views</option>
          </select>

          {/* View */}
          <div className="flex items-center rounded-key border border-ink-900/10 p-0.5">
            <button
              onClick={() => setViewMode("grid")}
              className={`rounded px-2 py-1.5 ${
                viewMode === "grid"
                  ? "bg-ink-900 text-white"
                  : "text-ink-400 hover:text-ink-900"
              }`}
              title="Grid view"
            >
              <LayoutGrid size={14} />
            </button>

            <button
              onClick={() => setViewMode("list")}
              className={`rounded px-2 py-1.5 ${
                viewMode === "list"
                  ? "bg-ink-900 text-white"
                  : "text-ink-400 hover:text-ink-900"
              }`}
              title="List view"
            >
              <List size={14} />
            </button>
          </div>

          {/* Add */}
          <button
            onClick={openAdd}
            className="focus-ring flex items-center justify-center gap-1.5 rounded-key bg-gradient-to-r from-gold-dark via-gold to-gold-light px-3.5 py-2 text-[12.5px] font-semibold text-ink-900 hover:opacity-90"
          >
            <Plus size={14} />
            Add Listing
          </button>
        </div>
      </div>

      {/* RESULT COUNT */}
      {!loading && (
        <div className="mb-3 flex items-center justify-between">
          <p className="text-[12px] text-ink-400">
            Showing{" "}
            <span className="font-medium text-ink-700">
              {filteredListings.length}
            </span>{" "}
            {filteredListings.length === 1 ? "property" : "properties"}
          </p>

          {(search || typeFilter !== "All Types" || filter !== "All") && (
            <button
              onClick={() => {
                setSearch("");
                setTypeFilter("All Types");
                setFilter("All");
              }}
              className="text-[12px] font-medium text-gold-dark hover:underline"
            >
              Clear filters
            </button>
          )}
        </div>
      )}

      {/* LISTINGS */}
      {loading ? (
        <div className="rounded-key border border-ink-900/[0.06] bg-surface py-16 text-center shadow-card">
          <div className="mx-auto mb-3 h-7 w-7 animate-spin rounded-full border-2 border-gold/20 border-t-gold" />
          <p className="text-[13px] text-ink-400">
            Loading listings...
          </p>
        </div>
      ) : filteredListings.length === 0 ? (
        <div className="rounded-key border border-dashed border-ink-900/10 bg-surface py-16 text-center">
          <Building2 className="mx-auto mb-3 text-ink-300" size={30} />
          <p className="font-display text-[15px] font-semibold text-ink-900">
            No listings found
          </p>
          <p className="mt-1 text-[12.5px] text-ink-400">
            Try changing your filters or add a new property.
          </p>

          <button
            onClick={openAdd}
            className="mt-4 inline-flex items-center gap-1.5 rounded-key bg-gradient-to-r from-gold-dark via-gold to-gold-light px-4 py-2 text-[12.5px] font-semibold text-ink-900 hover:opacity-90"
          >
            <Plus size={14} />
            Add Listing
          </button>
        </div>
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredListings.map((listing) => (
            <div
              key={listing.id}
              className="group overflow-hidden rounded-key border border-ink-900/[0.06] bg-surface shadow-card transition-shadow hover:shadow-lg"
            >
              {/* IMAGE */}
              <div className="relative h-48 w-full overflow-hidden bg-ink-900/[0.04]">
                {listing.image ? (
                  <img
                    src={listing.image}
                    alt={listing.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-ink-300">
                    <Building2 size={38} />
                  </div>
                )}

                <div className="absolute left-3 top-3">
                  <StatusBadge status={listing.status} />
                </div>

                <div className="absolute right-3 top-3 rounded-full bg-ink-900/75 px-2.5 py-1 text-[10.5px] font-medium text-white backdrop-blur">
                  {listing.id}
                </div>

                {listing.views > 0 && (
                  <div className="absolute bottom-3 left-3 rounded-full bg-white/90 px-2 py-1 text-[10.5px] font-medium text-ink-700 backdrop-blur">
                    {listing.views.toLocaleString()} views
                  </div>
                )}
              </div>

              {/* CONTENT */}
              <div className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate font-display text-[15px] font-semibold text-ink-900">
                      {listing.title}
                    </p>

                    <p className="mt-0.5 flex items-center gap-1 truncate text-[12px] text-ink-400">
                      <MapPin size={12} className="shrink-0" />
                      {listing.address}, {listing.city}
                    </p>
                  </div>

                  <span className="shrink-0 rounded-full bg-ink-900/[0.05] px-2 py-1 text-[10.5px] font-medium text-ink-500">
                    {listing.type}
                  </span>
                </div>

                <p className="mt-3 font-display text-[19px] font-semibold text-gold-dark">
                  {formatPKR(listing.price)}
                </p>

                <div className="mt-3 flex items-center gap-4 text-[12px] text-ink-400">
                  {listing.beds > 0 && (
                    <span className="flex items-center gap-1">
                      <BedDouble size={14} />
                      {listing.beds} Beds
                    </span>
                  )}

                  {listing.baths > 0 && (
                    <span className="flex items-center gap-1">
                      <Bath size={14} />
                      {listing.baths} Baths
                    </span>
                  )}

                  <span className="flex items-center gap-1">
                    <Ruler size={14} />
                    {listing.areaSqft.toLocaleString()} sqft
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-ink-900/[0.05] pt-3">
                  <p className="flex min-w-0 items-center gap-1.5 truncate text-[11.5px] text-ink-400">
                    <UserRound size={13} />
                    <span className="truncate font-medium text-ink-700">
                      {listing.agent}
                    </span>
                  </p>

                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      onClick={() => openView(listing)}
                      title="View listing"
                      className="focus-ring rounded-key p-1.5 text-ink-400 hover:bg-ink-900/[0.05] hover:text-ink-900"
                    >
                      <Eye size={15} />
                    </button>

                    <button
                      onClick={() => openEdit(listing)}
                      title="Edit listing"
                      className="focus-ring rounded-key p-1.5 text-ink-400 hover:bg-ink-900/[0.05] hover:text-ink-900"
                    >
                      <Pencil size={15} />
                    </button>

                    <button
                      onClick={() => handleDelete(listing.id)}
                      title="Delete listing"
                      className="focus-ring rounded-key p-1.5 text-ink-400 hover:bg-signal-redBg hover:text-signal-red"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* LIST VIEW */
        <div className="overflow-hidden rounded-key border border-ink-900/[0.06] bg-surface shadow-card">
          <div className="hidden grid-cols-[2fr_1.2fr_1fr_1fr_1fr_auto] gap-4 border-b border-ink-900/[0.06] bg-ink-900/[0.02] px-4 py-3 text-[10.5px] font-semibold uppercase tracking-wide text-ink-400 lg:grid">
            <span>Property</span>
            <span>Location</span>
            <span>Price</span>
            <span>Status</span>
            <span>Agent</span>
            <span />
          </div>

          <div className="divide-y divide-ink-900/[0.05]">
            {filteredListings.map((listing) => (
              <div
                key={listing.id}
                className="grid gap-3 px-4 py-3 transition-colors hover:bg-ink-900/[0.015] lg:grid-cols-[2fr_1.2fr_1fr_1fr_1fr_auto] lg:items-center lg:gap-4"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="h-12 w-16 shrink-0 overflow-hidden rounded-key bg-ink-900/[0.04]">
                    {listing.image ? (
                      <img
                        src={listing.image}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-ink-300">
                        <Building2 size={18} />
                      </div>
                    )}
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-medium text-ink-900">
                      {listing.title}
                    </p>
                    <p className="truncate text-[11.5px] text-ink-400">
                      {listing.type} · {listing.id}
                    </p>
                  </div>
                </div>

                <div className="min-w-0">
                  <p className="flex items-center gap-1 truncate text-[12px] text-ink-700">
                    <MapPin size={12} />
                    {listing.city}
                  </p>
                  <p className="truncate text-[11px] text-ink-400">
                    {listing.address}
                  </p>
                </div>

                <p className="text-[12.5px] font-semibold text-gold-dark">
                  {formatPKR(listing.price)}
                </p>

                <div>
                  <StatusBadge status={listing.status} />
                </div>

                <p className="flex items-center gap-1.5 truncate text-[12px] text-ink-600">
                  <UserRound size={13} className="text-ink-400" />
                  {listing.agent}
                </p>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => openView(listing)}
                    title="View"
                    className="focus-ring rounded-key p-1.5 text-ink-400 hover:bg-ink-900/[0.05] hover:text-ink-900"
                  >
                    <Eye size={14} />
                  </button>

                  <button
                    onClick={() => openEdit(listing)}
                    title="Edit"
                    className="focus-ring rounded-key p-1.5 text-ink-400 hover:bg-ink-900/[0.05] hover:text-ink-900"
                  >
                    <Pencil size={14} />
                  </button>

                  <button
                    onClick={() => handleDelete(listing.id)}
                    title="Delete"
                    className="focus-ring rounded-key p-1.5 text-ink-400 hover:bg-signal-redBg hover:text-signal-red"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODAL */}
      {modalMode && (
        <Modal
          title={
            modalMode === "add"
              ? "Add Listing"
              : modalMode === "edit"
                ? "Edit Listing"
                : "Listing Details"
          }
          onClose={() => setModalMode(null)}
        >
          <form onSubmit={handleSubmit} className="space-y-3">
            <FormField label="Title">
              <input
                className={inputClass}
                required
                disabled={readOnly}
                value={form.title}
                onChange={(e) =>
                  setForm({ ...form, title: e.target.value })
                }
              />
            </FormField>

            <div className="grid grid-cols-2 gap-3">
              <FormField label="Address">
                <input
                  className={inputClass}
                  required
                  disabled={readOnly}
                  value={form.address}
                  onChange={(e) =>
                    setForm({ ...form, address: e.target.value })
                  }
                />
              </FormField>

              <FormField label="City">
                <input
                  className={inputClass}
                  required
                  disabled={readOnly}
                  value={form.city}
                  onChange={(e) =>
                    setForm({ ...form, city: e.target.value })
                  }
                />
              </FormField>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <FormField label="Price (PKR)">
                <input
                  type="number"
                  className={inputClass}
                  required
                  disabled={readOnly}
                  min="0"
                  value={form.price}
                  onChange={(e) =>
                    setForm({ ...form, price: e.target.value })
                  }
                />
              </FormField>

              <FormField label="Status">
                <select
                  className={inputClass}
                  disabled={readOnly}
                  value={form.status}
                  onChange={(e) =>
                    setForm({ ...form, status: e.target.value })
                  }
                >
                  <option value="draft">Draft</option>
                  <option value="active">Active</option>
                  <option value="pending">Pending</option>
                  <option value="sold">Sold</option>
                </select>
              </FormField>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <FormField label="Type">
                <select
                  className={inputClass}
                  disabled={readOnly}
                  value={form.type}
                  onChange={(e) =>
                    setForm({ ...form, type: e.target.value })
                  }
                >
                  <option>House</option>
                  <option>Apartment</option>
                  <option>Villa</option>
                  <option>Plot</option>
                  <option>Commercial</option>
                </select>
              </FormField>

              <FormField label="Area (sqft)">
                <input
                  type="number"
                  className={inputClass}
                  required
                  disabled={readOnly}
                  min="0"
                  value={form.areaSqft}
                  onChange={(e) =>
                    setForm({ ...form, areaSqft: e.target.value })
                  }
                />
              </FormField>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <FormField label="Beds">
                <input
                  type="number"
                  className={inputClass}
                  disabled={readOnly}
                  min="0"
                  value={form.beds}
                  onChange={(e) =>
                    setForm({ ...form, beds: e.target.value })
                  }
                />
              </FormField>

              <FormField label="Baths">
                <input
                  type="number"
                  className={inputClass}
                  disabled={readOnly}
                  min="0"
                  value={form.baths}
                  onChange={(e) =>
                    setForm({ ...form, baths: e.target.value })
                  }
                />
              </FormField>
            </div>

            <FormField label="Agent">
              <input
                className={inputClass}
                required
                disabled={readOnly}
                value={form.agent}
                onChange={(e) =>
                  setForm({ ...form, agent: e.target.value })
                }
              />
            </FormField>

            <FormField label="Listed On">
              <input
                type="date"
                className={inputClass}
                disabled={readOnly}
                value={form.listedOn}
                onChange={(e) =>
                  setForm({ ...form, listedOn: e.target.value })
                }
              />
            </FormField>

            <FormField label="Image URL">
              <input
                className={inputClass}
                disabled={readOnly}
                value={form.image}
                onChange={(e) =>
                  setForm({ ...form, image: e.target.value })
                }
                placeholder="https://..."
              />
            </FormField>

            {/* Image preview */}
            {form.image && (
              <div className="overflow-hidden rounded-key border border-ink-900/[0.06]">
                <img
                  src={form.image}
                  alt="Listing preview"
                  className="h-40 w-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              </div>
            )}

            {!readOnly && (
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalMode(null)}
                  className="focus-ring rounded-key border border-ink-900/10 px-4 py-2 text-[13px] font-medium text-ink-700 hover:bg-ink-900/[0.03]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className={primaryButtonClass}
                >
                  {saving
                    ? "Saving..."
                    : modalMode === "add"
                      ? "Add Listing"
                      : "Save Changes"}
                </button>
              </div>
            )}
          </form>
        </Modal>
      )}
    </Shell>
  );
}

export default function ListingsPage() {
  return (
    <Suspense fallback={null}>
      <ListingsPageInner />
    </Suspense>
  );
}
