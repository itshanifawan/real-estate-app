import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Listing from "@/models/Listing";
import Lead from "@/models/Lead";
import Agent from "@/models/Agent";
import Transaction from "@/models/Transaction";

export async function GET(req: NextRequest) {
  try {
    const q = req.nextUrl.searchParams.get("q")?.trim();
    if (!q || q.length < 2) {
      return NextResponse.json({ results: [] });
    }

    await connectDB();
    const regex = new RegExp(q, "i");

    const [listings, leads, agents, transactions] = await Promise.all([
      Listing.find({ $or: [{ title: regex }, { city: regex }, { address: regex }, { id: regex }] })
        .limit(4)
        .lean(),
      Lead.find({ $or: [{ name: regex }, { interestedIn: regex }, { id: regex }] })
        .limit(4)
        .lean(),
      Agent.find({ $or: [{ name: regex }, { email: regex }, { id: regex }] })
        .limit(4)
        .lean(),
      Transaction.find({ $or: [{ property: regex }, { buyer: regex }, { seller: regex }, { id: regex }] })
        .limit(4)
        .lean(),
    ]);

    const results = [
      ...listings.map((l: any) => ({
        type: "Listing",
        id: l.id,
        title: l.title,
        subtitle: `${l.city} · ${l.id}`,
        href: "/listings",
      })),
      ...leads.map((l: any) => ({
        type: "Lead",
        id: l.id,
        title: l.name,
        subtitle: `${l.interestedIn} · ${l.stage}`,
        href: "/leads",
      })),
      ...agents.map((a: any) => ({
        type: "Agent",
        id: a.id,
        title: a.name,
        subtitle: a.email,
        href: "/agents",
      })),
      ...transactions.map((t: any) => ({
        type: "Transaction",
        id: t.id,
        title: t.property,
        subtitle: `${t.buyer} · ${t.status}`,
        href: "/transactions",
      })),
    ];

    return NextResponse.json({ results: results.slice(0, 10) });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}