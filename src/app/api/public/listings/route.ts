import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Listing from "@/models/Listing";

/**
 * Public, read-only endpoint for the marketing site (used by /properties
 * and any other public page that needs listing data client-side).
 * Deliberately NOT under /api/listings so the admin-auth middleware
 * doesn't block it — but it only ever returns active/pending/sold
 * listings, never draft ones, and never allows writes.
 */
export async function GET() {
  try {
    await connectDB();
    const listings = await Listing.find({ status: { $ne: "draft" } })
      .sort({ createdAt: -1 })
      .lean();
    return NextResponse.json({ listings });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
