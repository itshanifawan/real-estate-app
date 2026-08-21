import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Listing from "@/models/Listing";
import Lead from "@/models/Lead";
import Transaction from "@/models/Transaction";

function monthKey(dateStr: string) {
  return dateStr?.slice(0, 7); // "2026-08"
}

function pctChange(current: number, previous: number) {
  if (previous === 0) return current === 0 ? 0 : 100;
  return ((current - previous) / previous) * 100;
}

export async function GET() {
  try {
    await connectDB();

    const [listings, leads, transactions] = await Promise.all([
      Listing.find({}).lean(),
      Lead.find({}).lean(),
      Transaction.find({}).lean(),
    ]);

    const now = new Date();
    const thisMonth = now.toISOString().slice(0, 7);
    const prevDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const prevMonth = prevDate.toISOString().slice(0, 7);

    // --- Stat cards ---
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

    // --- Revenue by month (last 7 months, from transactions) ---
    const monthBuckets: Record<string, { revenue: number; deals: number }> = {};
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = d.toISOString().slice(0, 7);
      monthBuckets[key] = { revenue: 0, deals: 0 };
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
      revenue: Number((v.revenue / 10000000).toFixed(2)), // in Cr
      deals: v.deals,
    }));

    // --- Listings by type ---
    const typeCounts: Record<string, number> = {};
    listings.forEach((l: any) => {
      typeCounts[l.type] = (typeCounts[l.type] || 0) + 1;
    });
    const listingsByType = Object.entries(typeCounts).map(([type, count]) => ({ type, count }));

    // --- Recent items ---
    const recentListings = [...listings]
      .sort((a: any, b: any) => (b.listedOn > a.listedOn ? 1 : -1))
      .slice(0, 5);
    const recentLeads = [...leads]
      .sort((a: any, b: any) => (b.updatedAt > a.updatedAt ? 1 : -1))
      .slice(0, 5);

    return NextResponse.json({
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
      recentListings,
      recentLeads,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}