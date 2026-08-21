import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Transaction from "@/models/Transaction";
import { generateNextId } from "@/lib/generateId";

export async function GET() {
  try {
    await connectDB();
    const transactions = await Transaction.find({}).sort({ createdAt: -1 }).lean();
    return NextResponse.json({ transactions });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();

    const id = await generateNextId(Transaction, "TX", 501);

    const transaction = await Transaction.create({
      id,
      property: body.property,
      buyer: body.buyer,
      seller: body.seller,
      amount: Number(body.amount),
      commission: Number(body.commission),
      status: body.status || "Pending Approval",
      date: body.date || new Date().toISOString().slice(0, 10),
    });

    return NextResponse.json({ transaction }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}