import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Listing from "@/models/Listing";

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const listing = await Listing.findOne({ id: params.id }).lean();
    if (!listing) return NextResponse.json({ error: "Listing not found" }, { status: 404 });
    return NextResponse.json({ listing });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const body = await req.json();

    const update = {
      title: body.title,
      address: body.address,
      city: body.city,
      price: Number(body.price),
      status: body.status,
      type: body.type,
      beds: Number(body.beds) || 0,
      baths: Number(body.baths) || 0,
      areaSqft: Number(body.areaSqft),
      agent: body.agent,
      image: body.image,
      listedOn: body.listedOn,
    };

    const listing = await Listing.findOneAndUpdate({ id: params.id }, update, {
      new: true,
    }).lean();

    if (!listing) return NextResponse.json({ error: "Listing not found" }, { status: 404 });
    return NextResponse.json({ listing });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const deleted = await Listing.findOneAndDelete({ id: params.id }).lean();
    if (!deleted) return NextResponse.json({ error: "Listing not found" }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}