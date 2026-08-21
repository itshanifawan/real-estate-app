import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Lead from "@/models/Lead";
import { generateNextId } from "@/lib/generateId";

export async function GET() {
  try {
    await connectDB();
    const leads = await Lead.find({}).sort({ createdAt: -1 }).lean();
    return NextResponse.json({ leads });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();

    const id = await generateNextId(Lead, "LD", 201);

    const lead = await Lead.create({
      id,
      name: body.name,
      email: body.email,
      phone: body.phone,
      interestedIn: body.interestedIn,
      stage: body.stage || "New",
      source: body.source,
      agent: body.agent,
      updatedAt: new Date().toISOString().slice(0, 10),
    });

    return NextResponse.json({ lead }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}