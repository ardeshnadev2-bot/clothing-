import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/db";
import { PRODUCTS } from "@/lib/mockData";

export async function GET() {
  try {
    const db = await getDatabase();
    if (db) {
      const products = await db.collection("products").find({}).toArray();
      return NextResponse.json(products);
    }
    return NextResponse.json(PRODUCTS);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const db = await getDatabase();
    if (db) {
      const result = await db.collection("products").insertOne(body);
      return NextResponse.json({ success: true, id: result.insertedId });
    }
    return NextResponse.json({ success: true, id: `mock-${Date.now()}` });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create product" }, { status: 500 });
  }
}
