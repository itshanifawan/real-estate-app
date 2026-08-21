import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Agent from "@/models/Agent";

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const body = await req.json();

    const update: Record<string, any> = {};
    for (const key of ["name", "email", "phone", "avatar"]) {
      if (body[key] !== undefined) update[key] = body[key];
    }
    for (const key of ["listings", "dealsClosed", "rating"]) {
      if (body[key] !== undefined) update[key] = Number(body[key]);
    }

    const agent = await Agent.findOneAndUpdate({ id: params.id }, update, { new: true }).lean();
    if (!agent) return NextResponse.json({ error: "Agent not found" }, { status: 404 });
    return NextResponse.json({ agent });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const deleted = await Agent.findOneAndDelete({ id: params.id }).lean();
    if (!deleted) return NextResponse.json({ error: "Agent not found" }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}