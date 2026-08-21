import { Building2, Users, Receipt, TrendingUp } from "lucide-react";
import { Shell } from "@/components/layout/Shell";
import { StatCard } from "@/components/dashboard/StatCard";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { ListingsTypeChart } from "@/components/dashboard/ListingsTypeChart";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { connectDB } from "@/lib/mongodb";
import ListingModel from "@/models/Listing";
import LeadModel from "@/models/Lead";
import TransactionModel from "@/models/Transaction";

export const dynamic = "force-dynamic"; // always fetch fresh data, never cache

function formatPKR(amount: number) {
  if (amount >= 10000000) return `PKR ${(amount / 10000000).toFixed(2)} Cr`;
  if (amount >= 100000) return `PKR ${(amount / 100000).toFixed(2)} Lac`;
  return `PKR ${amount.toLocaleString()}`;
}

function monthKey(dateStr: string) {
  return dateStr?.slice(0, 7);
}

function pctChange(current: number, previous: number) {
  if (previous === 0) return current === 0 ? 0 : 100;
  return ((current - previous) / previous) * 100;
}

function fmtDelta(n: number) {
  const sign = n >= 0 ? "+" : "";
  return `${sign}${n.toFixed(1)}%`;
}

async function getDashboardData() {
  await connectDB();

  const [listings, leads, transactions] = await Promise.all([
    ListingModel.find({}).lean(),
    LeadModel.find({}).lean(),
    TransactionModel.find({}).lean(),
  ]);

  const now = new Date();
  const thisMonth = now.toISOString().slice(0, 7);
  const prevDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const prevMonth = prevDate.toISOString().slice(0, 7);

  const activeListings = listings.filter((l: any) => l.status === "active").length;
  const activeListingsPrev = listings.filter(
    (l: any) => l.status === "active" && monthKey(l.listedOn) < thisMonth
  ).length;

  const openLeads = leads.filter((l: any) => l.stage !== "Closed").length;

  const dealsClosedMTD = transactions.filter(
    (t: any) => t.status === "Completed" && monthKey(t.date) === thisMonth
  ).length;
  const dealsClosedPrevMonth = transactions.filter(
    (t: any) => t.status === "Completed" && monthKey(t.date) === prevMonth
  ).length;

  const commissionMTD = transactions
    .filter((t: any) => monthKey(t.date) === thisMonth)
    .reduce((sum: number, t: any) => sum + (t.commission || 0), 0);
  const commissionPrevMonth = transactions
    .filter((t: any) => monthKey(t.date) === prevMonth)
    .reduce((sum: number, t: any) => sum + (t.commission || 0), 0);

  const monthBuckets: Record<string, { revenue: number; deals: number }> = {};
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    monthBuckets[d.toISOString().slice(0, 7)] = { revenue: 0, deals: 0 };
  }
  transactions.forEach((t: any) => {
    const key = monthKey(t.date);
    if (monthBuckets[key]) {
      monthBuckets[key].revenue += t.commission || 0;
      if (t.status === "Completed") monthBuckets[key].deals += 1;
    }
  });
  const revenueByMonth = Object.entries(monthBuckets).map(([key, v]) => ({
    month: new Date(`${key}-01`).toLocaleString("en-US", { month: "short" }),
    revenue: Number((v.revenue / 10000000).toFixed(2)),
    deals: v.deals,
  }));

  const typeCounts: Record<string, number> = {};
  listings.forEach((l: any) => {
    typeCounts[l.type] = (typeCounts[l.type] || 0) + 1;
  });
  const listingsByType = Object.entries(typeCounts).map(([type, count]) => ({ type, count }));

  const recentListings = [...listings]
    .sort((a: any, b: any) => (b.listedOn > a.listedOn ? 1 : -1))
    .slice(0, 5);
  const recentLeads = [...leads]
    .sort((a: any, b: any) => (b.updatedAt > a.updatedAt ? 1 : -1))
    .slice(0, 5);

  return {
    stats: {
      activeListings,
      activeListingsDelta: pctChange(activeListings, activeListingsPrev),
      openLeads,
      dealsClosedMTD,
      dealsClosedDelta: pctChange(dealsClosedMTD, dealsClosedPrevMonth),
      commissionMTD,
      commissionDelta: pctChange(commissionMTD, commissionPrevMonth),
    },
    revenueByMonth,
    listingsByType,
    recentListings: JSON.parse(JSON.stringify(recentListings)),
    recentLeads: JSON.parse(JSON.stringify(recentLeads)),
  };
}

export default async function DashboardPage() {
  const { stats, revenueByMonth, listingsByType, recentListings, recentLeads } =
    await getDashboardData();

  const firstHalf = revenueByMonth.slice(0, 3).reduce((s, m) => s + m.revenue, 0);
  const secondHalf = revenueByMonth.slice(-3).reduce((s, m) => s + m.revenue, 0);
  const growthPct = firstHalf === 0 ? 0 : ((secondHalf - firstHalf) / firstHalf) * 100;
  const totalRevenueCr = revenueByMonth.reduce((s, m) => s + m.revenue, 0);

  return (
    <Shell title="Overview" subtitle="Portfolio performance across all active markets">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Active Listings"
          value={String(stats.activeListings)}
          delta={fmtDelta(stats.activeListingsDelta)}
          trend={stats.activeListingsDelta >= 0 ? "up" : "down"}
          icon={Building2}
        />
        <StatCard
          label="Open Leads"
          value={String(stats.openLeads)}
          delta="—"
          trend="up"
          icon={Users}
        />
        <StatCard
          label="Deals Closed (MTD)"
          value={String(stats.dealsClosedMTD)}
          delta={fmtDelta(stats.dealsClosedDelta)}
          trend={stats.dealsClosedDelta >= 0 ? "up" : "down"}
          icon={TrendingUp}
        />
        <StatCard
          label="Commission Earned"
          value={formatPKR(stats.commissionMTD)}
          delta={fmtDelta(stats.commissionDelta)}
          trend={stats.commissionDelta >= 0 ? "up" : "down"}
          icon={Receipt}
        />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:mt-5 sm:gap-5 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <RevenueChart
            data={revenueByMonth}
            growthLabel={totalRevenueCr > 0 ? `${fmtDelta(growthPct)} growth` : undefined}
          />
        </div>
        <div className="lg:col-span-2">
          <ListingsTypeChart data={listingsByType} />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:mt-5 sm:gap-5 lg:grid-cols-5">
        <div className="rounded-key border border-ink-900/[0.06] bg-surface p-4 shadow-card sm:p-5 lg:col-span-3">
          <div className="mb-4 flex items-center justify-between">
            <p className="font-display text-[14px] font-semibold text-ink-900 sm:text-[15px]">
              Recent listings
            </p>
            <a
              href="/listings"
              className="focus-ring rounded text-[12.5px] font-medium text-gold-dark hover:underline"
            >
              View all
            </a>
          </div>
          <div className="divide-y divide-ink-900/[0.05]">
            {recentListings.map((listing: any) => (
              <div key={listing.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                <img
                  src={listing.image}
                  alt=""
                  className="h-11 w-11 shrink-0 rounded-key object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-medium text-ink-900 sm:text-[13.5px]">
                    {listing.title}
                  </p>
                  <p className="truncate text-[11.5px] text-ink-400 sm:text-[12px]">
                    {listing.city} · {listing.agent}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="text-[12.5px] font-medium text-ink-900 sm:text-[13px]">
                    {formatPKR(listing.price)}
                  </p>
                  <div className="mt-1">
                    <StatusBadge status={listing.status} />
                  </div>
                </div>
              </div>
            ))}
            {recentListings.length === 0 && (
              <p className="py-6 text-center text-[12px] text-ink-400">No listings yet.</p>
            )}
          </div>
        </div>

        <div className="rounded-key border border-ink-900/[0.06] bg-surface p-4 shadow-card sm:p-5 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <p className="font-display text-[14px] font-semibold text-ink-900 sm:text-[15px]">
              Fresh leads
            </p>
            <a
              href="/leads"
              className="focus-ring rounded text-[12.5px] font-medium text-gold-dark hover:underline"
            >
              View all
            </a>
          </div>
          <div className="divide-y divide-ink-900/[0.05]">
            {recentLeads.map((lead: any) => (
              <div
                key={lead.id}
                className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
              >
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-medium text-ink-900 sm:text-[13.5px]">
                    {lead.name}
                  </p>
                  <p className="truncate text-[11.5px] text-ink-400 sm:text-[12px]">
                    {lead.interestedIn}
                  </p>
                </div>
                <div className="shrink-0">
                  <StatusBadge status={lead.stage} />
                </div>
              </div>
            ))}
            {recentLeads.length === 0 && (
              <p className="py-6 text-center text-[12px] text-ink-400">No leads yet.</p>
            )}
          </div>
        </div>
      </div>
    </Shell>
  );
}
