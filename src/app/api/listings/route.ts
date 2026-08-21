import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Listing from "@/models/Listing";
import { generateNextId } from "@/lib/generateId";

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const status = req.nextUrl.searchParams.get("status");
    const filter = status && status !== "All" ? { status: status.toLowerCase() } : {};
    const listings = await Listing.find(filter).sort({ createdAt: -1 }).lean();
    return NextResponse.json({ listings });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();

    const id = await generateNextId(Listing, "L", 1001);

    const listing = await Listing.create({
      id,
      title: body.title,
      address: body.address,
      city: body.city,
      price: Number(body.price),
      status: body.status || "draft",
      type: body.type,
      beds: Number(body.beds) || 0,
      baths: Number(body.baths) || 0,
      areaSqft: Number(body.areaSqft),
      agent: body.agent,
      image: body.image || "",
      listedOn: body.listedOn || new Date().toISOString().slice(0, 10),
      views: 0,
    });

    return NextResponse.json({ listing }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
