import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Lead from "@/models/Lead";

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const body = await req.json();

    const update: Record<string, any> = { updatedAt: new Date().toISOString().slice(0, 10) };
    for (const key of ["name", "email", "phone", "interestedIn", "stage", "source", "agent"]) {
      if (body[key] !== undefined) update[key] = body[key];
    }

    const lead = await Lead.findOneAndUpdate({ id: params.id }, update, { new: true }).lean();
    if (!lead) return NextResponse.json({ error: "Lead not found" }, { status: 404 });
    return NextResponse.json({ lead });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const deleted = await Lead.findOneAndDelete({ id: params.id }).lean();
    if (!deleted) return NextResponse.json({ error: "Lead not found" }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}