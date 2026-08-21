import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Transaction from "@/models/Transaction";

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const body = await req.json();

    const update: Record<string, any> = {};
    for (const key of ["property", "buyer", "seller", "status", "date"]) {
      if (body[key] !== undefined) update[key] = body[key];
    }
    for (const key of ["amount", "commission"]) {
      if (body[key] !== undefined) update[key] = Number(body[key]);
    }

    const transaction = await Transaction.findOneAndUpdate({ id: params.id }, update, {
      new: true,
    }).lean();

    if (!transaction) return NextResponse.json({ error: "Transaction not found" }, { status: 404 });
    return NextResponse.json({ transaction });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const deleted = await Transaction.findOneAndDelete({ id: params.id }).lean();
    if (!deleted) return NextResponse.json({ error: "Transaction not found" }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}