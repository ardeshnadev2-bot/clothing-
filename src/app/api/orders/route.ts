import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/db";

export async function GET() {
  try {
    const db = await getDatabase();
    if (db) {
      const orders = await db.collection("orders").find({}).sort({ date: -1 }).toArray();
      return NextResponse.json(orders);
    }
    return NextResponse.json([]);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch orders" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const db = await getDatabase();
    if (db) {
      const result = await db.collection("orders").insertOne(body);
      return NextResponse.json({ success: true, id: result.insertedId });
    }
    return NextResponse.json({ success: true, orderId: body.orderId });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 });
  }
}
