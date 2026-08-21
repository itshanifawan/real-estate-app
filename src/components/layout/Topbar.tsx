"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  Bell,
  Plus,
  Building2,
  Users,
  UserRound,
  Receipt,
  Loader2,
  Menu,
  X,
} from "lucide-react";

interface SearchResult {
  type: string;
  id: string;
  title: string;
  subtitle: string;
  href: string;
}

interface Notification {
  id: string;
  label: string;
  detail: string;
  href: string;
}

const TYPE_ICON: Record<string, any> = {
  Listing: Building2,
  Lead: Users,
  Agent: UserRound,
  Transaction: Receipt,
};

export function Topbar({
  title,
  subtitle,
  onMenuClick,
}: {
  title: string;
  subtitle?: string;
  onMenuClick?: () => void;
}) {
  const router = useRouter();

  // --- Search ---
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [searching, setSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const searchBoxRef = useRef<HTMLDivElement>(null);
  const mobileSearchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (query.trim().length < 2) {
      setResults([]);
      return;
    }
    setSearching(true);
    const timer = setTimeout(async () => {
      const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
      const data = await res.json();
      setResults(data.results || []);
      setSearching(false);
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setShowResults(false);
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  function goToResult(r: SearchResult) {
    setShowResults(false);
    setMobileSearchOpen(false);
    setQuery("");
    router.push(r.href);
  }

  // --- Notifications ---
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [showNotifs, setShowNotifs] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function loadNotifs() {
      try {
        const [leadsRes, txRes] = await Promise.all([
          fetch("/api/leads"),
          fetch("/api/transactions"),
        ]);
        const leadsData = await leadsRes.json();
        const txData = await txRes.json();

        const newLeads: Notification[] = (leadsData.leads || [])
          .filter((l: any) => l.stage === "New")
          .slice(0, 3)
          .map((l: any) => ({
            id: l.id,
            label: `New lead: ${l.name}`,
            detail: l.interestedIn,
            href: "/leads",
          }));

        const pendingTx: Notification[] = (txData.transactions || [])
          .filter((t: any) => t.status === "Pending Approval")
          .slice(0, 3)
          .map((t: any) => ({
            id: t.id,
            label: `Pending approval: ${t.property}`,
            detail: `Buyer: ${t.buyer}`,
            href: "/transactions",
          }));

        setNotifications([...newLeads, ...pendingTx]);
      } catch {
        setNotifications([]);
      }
    }
    loadNotifs();
  }, []);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setShowNotifs(false);
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const searchResultsDropdown = (
    <div className="absolute right-0 top-[calc(100%+8px)] w-[min(20rem,calc(100vw-2rem))] overflow-hidden rounded-key border border-ink-900/[0.08] bg-surface shadow-pop">
      {results.length === 0 && !searching ? (
        <p className="px-4 py-6 text-center text-[12.5px] text-ink-400">
          No matches for &ldquo;{query}&rdquo;
        </p>
      ) : (
        <div className="max-h-80 overflow-y-auto py-1.5">
          {results.map((r) => {
            const Icon = TYPE_ICON[r.type] || Search;
            return (
              <button
                key={`${r.type}-${r.id}`}
                onClick={() => goToResult(r)}
                className="flex w-full items-center gap-3 px-4 py-2.5 text-left hover:bg-ink-900/[0.04]"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-key bg-gold/10 text-gold-dark">
                  <Icon size={14} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px] font-medium text-ink-900">
                    {r.title}
                  </span>
                  <span className="block truncate text-[11.5px] text-ink-400">
                    {r.type} · {r.subtitle}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );

  return (
    <header className="sticky top-0 z-20 border-b border-gold/15 bg-surface/95 backdrop-blur">
      <div className="flex items-center justify-between gap-3 px-4 py-3.5 sm:px-6 sm:py-5 lg:px-10">
        <div className="flex min-w-0 items-center gap-2">
          {/* Mobile menu trigger — opens the Sidebar drawer */}
          {onMenuClick && (
            <button
              onClick={onMenuClick}
              className="focus-ring -ml-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-key text-ink-700 hover:bg-ink-900/[0.05] lg:hidden"
            >
              <Menu size={19} />
            </button>
          )}
          <div className="min-w-0">
            <h1 className="truncate font-display text-[17px] font-semibold leading-tight text-ink-900 sm:text-[22px]">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-0.5 hidden truncate text-[13px] text-ink-400 sm:block">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          {/* Desktop search */}
          <div ref={searchBoxRef} className="relative hidden md:block">
            <div className="relative flex items-center rounded-key border border-ink-900/10 bg-canvas px-3 py-2 transition-colors focus-within:border-gold/50">
              <Search size={15} className="text-ink-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setShowResults(true);
                }}
                onFocus={() => setShowResults(true)}
                placeholder="Search listings, leads, agents..."
                className="ml-2 w-48 bg-transparent text-[13px] text-ink-900 placeholder:text-ink-400 focus:outline-none lg:w-56"
              />
              {searching && <Loader2 size={13} className="animate-spin text-ink-400" />}
            </div>
            {showResults && query.trim().length >= 2 && searchResultsDropdown}
          </div>

          {/* Mobile search toggle */}
          <button
            onClick={() => setMobileSearchOpen((v) => !v)}
            className="focus-ring flex h-9 w-9 items-center justify-center rounded-key border border-ink-900/10 bg-surface text-ink-700 hover:bg-ink-900/[0.03] md:hidden"
          >
            {mobileSearchOpen ? <X size={16} /> : <Search size={16} />}
          </button>

          {/* Notifications */}
          <div ref={notifRef} className="relative">
            <button
              onClick={() => setShowNotifs((v) => !v)}
              className="focus-ring relative flex h-9 w-9 items-center justify-center rounded-key border border-ink-900/10 bg-surface text-ink-700 hover:bg-ink-900/[0.03]"
            >
              <Bell size={16} />
              {notifications.length > 0 && (
                <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-signal-red text-[9px] font-semibold text-white">
                  {notifications.length}
                </span>
              )}
            </button>

            {showNotifs && (
              <div className="absolute right-0 top-[calc(100%+8px)] w-[min(20rem,calc(100vw-2rem))] overflow-hidden rounded-key border border-ink-900/[0.08] bg-surface shadow-pop">
                <p className="border-b border-ink-900/[0.06] px-4 py-2.5 text-[12.5px] font-semibold text-ink-900">
                  Notifications
                </p>
                {notifications.length === 0 ? (
                  <p className="px-4 py-6 text-center text-[12.5px] text-ink-400">
                    You&apos;re all caught up.
                  </p>
                ) : (
                  <div className="max-h-80 overflow-y-auto py-1.5">
                    {notifications.map((n) => (
                      <button
                        key={n.id}
                        onClick={() => {
                          setShowNotifs(false);
                          router.push(n.href);
                        }}
                        className="block w-full px-4 py-2.5 text-left hover:bg-ink-900/[0.04]"
                      >
                        <p className="truncate text-[13px] font-medium text-ink-900">{n.label}</p>
                        <p className="truncate text-[11.5px] text-ink-400">{n.detail}</p>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* New Listing */}
          <button
            onClick={() => router.push("/listings?new=1")}
            className="focus-ring flex items-center gap-1.5 rounded-key bg-gradient-to-r from-gold-dark via-gold to-gold-light px-2.5 py-2 text-[13px] font-semibold text-ink-900 hover:opacity-90 sm:px-3.5"
          >
            <Plus size={15} strokeWidth={2.5} />
            <span className="hidden sm:inline">New Listing</span>
          </button>
        </div>
      </div>

      {/* Mobile search panel — full-width row below the header */}
      {mobileSearchOpen && (
        <div ref={mobileSearchRef} className="border-t border-gold/10 px-4 py-3 md:hidden">
          <div className="relative flex items-center rounded-key border border-ink-900/10 bg-canvas px-3 py-2.5 focus-within:border-gold/50">
            <Search size={15} className="text-ink-400" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search listings, leads, agents..."
              className="ml-2 w-full bg-transparent text-[13.5px] text-ink-900 placeholder:text-ink-400 focus:outline-none"
            />
            {searching && <Loader2 size={13} className="animate-spin text-ink-400" />}
          </div>

          {query.trim().length >= 2 && (
            <div className="mt-2 overflow-hidden rounded-key border border-ink-900/[0.08] bg-surface shadow-card">
              {results.length === 0 && !searching ? (
                <p className="px-4 py-6 text-center text-[12.5px] text-ink-400">
                  No matches for &ldquo;{query}&rdquo;
                </p>
              ) : (
                <div className="max-h-72 overflow-y-auto py-1.5">
                  {results.map((r) => {
                    const Icon = TYPE_ICON[r.type] || Search;
                    return (
                      <button
                        key={`${r.type}-${r.id}`}
                        onClick={() => goToResult(r)}
                        className="flex w-full items-center gap-3 px-4 py-2.5 text-left hover:bg-ink-900/[0.04]"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-key bg-gold/10 text-gold-dark">
                          <Icon size={14} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[13px] font-medium text-ink-900">
                            {r.title}
                          </span>
                          <span className="block truncate text-[11.5px] text-ink-400">
                            {r.type} · {r.subtitle}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </header>
  );
}
