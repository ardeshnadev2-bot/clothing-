import { NextResponse } from "next/server";
import Razorpay from "razorpay";

export async function POST(request: Request) {
  try {
    const { amount, currency } = await request.json();
    
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (keyId && keySecret) {
      const razorpay = new Razorpay({
        key_id: keyId,
        key_secret: keySecret,
      });

      const order = await razorpay.orders.create({
        amount: Math.round(amount * 100), // Razorpay operates in paisa
        currency: currency || "INR",
        receipt: `receipt_${Date.now()}`,
      });

      return NextResponse.json({ success: true, orderId: order.id });
    }

    return NextResponse.json({
      success: true,
      orderId: `order_mock_${Date.now()}`,
      message: "Mock Razorpay Session Initialized (No API keys provided)",
    });
  } catch (error) {
    return NextResponse.json({ error: "Payment initiation failed" }, { status: 500 });
  }
}
