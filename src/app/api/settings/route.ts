import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Settings from "@/models/Settings";

export async function GET() {
  try {
    await connectDB();
    const existing = await Settings.findOne({}).lean();

    // Auto-create the singleton document with defaults on first access.
    if (!existing) {
      const created = await Settings.create({});
      return NextResponse.json({ settings: created.toObject() });
    }

    return NextResponse.json({ settings: existing });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();

    const update = {
      agencyName: body.agencyName,
      supportEmail: body.supportEmail,
      contactNumber: body.contactNumber,
      commissionRate: body.commissionRate,
      officeAddress: body.officeAddress,
      currency: body.currency,
      timezone: body.timezone,
      defaultListingStatus: body.defaultListingStatus,
      defaultListingType: body.defaultListingType,
      notifications: body.notifications,
    };

    // Upsert: update the single existing document, or create it if none exists.
    const settings = await Settings.findOneAndUpdate({}, update, {
      new: true,
      upsert: true,
    }).lean();

    return NextResponse.json({ settings });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
