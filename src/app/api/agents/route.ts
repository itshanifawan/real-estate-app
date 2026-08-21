import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Agent from "@/models/Agent";
import { generateNextId } from "@/lib/generateId";

export async function GET() {
  try {
    await connectDB();
    const agents = await Agent.find({}).sort({ createdAt: -1 }).lean();
    return NextResponse.json({ agents });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();

    const id = await generateNextId(Agent, "AG", 1);

    const agent = await Agent.create({
      id,
      name: body.name,
      email: body.email,
      phone: body.phone,
      listings: Number(body.listings) || 0,
      dealsClosed: Number(body.dealsClosed) || 0,
      rating: Number(body.rating) || 5,
      avatar: body.avatar || `https://i.pravatar.cc/100?u=${encodeURIComponent(body.email || id)}`,
    });

    return NextResponse.json({ agent }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}