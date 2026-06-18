"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, ChevronRight, Download, Package, Calendar, MapPin, Truck, CheckCircle } from "lucide-react";

export default function OrderConfirmation() {
  const params = useParams();
  const router = useRouter();
  const orderId = params.id as string;

  const [order, setOrder] = useState<any | null>(null);

  useEffect(() => {
    // Read from localStorage order store
    const storedOrders = localStorage.getItem("vogue_orders");
    if (storedOrders) {
      try {
        const parsed = JSON.parse(storedOrders);
        const target = parsed.find((o: any) => o.orderId === orderId);
        if (target) {
          setOrder(target);
        }
      } catch (e) {
        console.error(e);
      }
    }
  }, [orderId]);

  if (!order) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-8 text-center bg-beige-50/10">
        <h2 className="font-serif text-2xl font-bold text-gray-900 mb-2">Order Not Found</h2>
        <p className="text-sm text-gray-500 mb-6">We could not locate order details for reference ID: {orderId}.</p>
        <Link href="/shop" className="px-5 py-2.5 bg-maroon-900 text-white rounded font-bold uppercase tracking-wider text-xs">
          Continue Shopping
        </Link>
      </div>
    );
  }

  // Handle invoice simulation download
  const handleDownloadInvoice = () => {
    // Generate text/plain content for the invoice simulation
    const content = `
=========================================
          INDIAN VOGUE INVOICE
=========================================
Order ID: ${order.orderId}
Date: ${order.date}
Payment Method: ${order.payment.method}
Payment Status: ${order.payment.status}

CLIENT DETAILS:
Name: ${order.customer.name}
Mobile: ${order.customer.mobile}
Email: ${order.customer.email}
Address: ${order.customer.address}, ${order.customer.city}, ${order.customer.state} - ${order.customer.pincode}

ITEMS ORDERED:
${order.items.map((item: any) => `- ${item.name} (${item.size} / ${item.color}) x ${item.quantity} : Rs. ${(item.price * item.quantity).toLocaleString("en-IN")}`).join("\n")}

BILLING SUMMARY:
Subtotal: Rs. ${order.pricing.subtotal.toLocaleString("en-IN")}
Coupon Discount: Rs. ${order.pricing.discount.toLocaleString("en-IN")}
Delivery Charges: Rs. ${order.pricing.shipping.toLocaleString("en-IN")}
Grand Total: Rs. ${order.pricing.total.toLocaleString("en-IN")}

Thank you for shopping with Indian Vogue Haute Couture.
=========================================
    `;
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `invoice_${order.orderId}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const steps = [
    { label: "Ordered & Confirmed", desc: "Your order is logged and payment validated", status: "ORDERED", icon: <Calendar className="w-5 h-5" /> },
    { label: "Processed & Custom Fit", desc: "Fabric selected and tailor changes applied", status: "PROCESSED", icon: <Package className="w-5 h-5" /> },
    { label: "Shipped", desc: "Handed over to premium air freight services", status: "SHIPPED", icon: <Truck className="w-5 h-5" /> },
    { label: "Delivered", desc: "Out for distribution to client residence", status: "DELIVERED", icon: <CheckCircle className="w-5 h-5" /> }
  ];

  // Helper to resolve step status colors
  const getStepStatus = (index: number) => {
    const statusOrder = ["ORDERED", "PROCESSED", "SHIPPED", "DELIVERED"];
    const currentStatusIdx = statusOrder.indexOf(order.delivery.status);
    
    if (index < currentStatusIdx) return "completed";
    if (index === currentStatusIdx) return "active";
    return "pending";
  };

  return (
    <div className="bg-beige-50/10 py-12 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Banner Card */}
        <div className="bg-white border border-beige-200/30 p-8 rounded-xl text-center space-y-4 mb-10 shadow-xs">
          <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto animate-bounce" />
          <h1 className="font-serif text-3xl font-bold tracking-wide text-gray-950">
            Order Placed Successfully!
          </h1>
          <p className="text-sm text-gray-500 max-w-md mx-auto leading-relaxed">
            Thank you, <strong className="text-gray-800">{order.customer.name}</strong>. Your royal couture collection has been reserved. A confirmation invoice has been sent to your email.
          </p>
          <div className="inline-block bg-beige-50 border border-beige-200/50 rounded-sm px-4 py-2 text-xs font-bold text-maroon-900 tracking-wider">
            ORDER ID: {order.orderId}
          </div>
        </div>

        {/* Dynamic tracking panel */}
        <div className="bg-white border border-beige-200/30 p-6 sm:p-8 rounded-xl mb-10 text-left shadow-xs">
          <h2 className="font-serif text-lg font-bold text-gray-900 mb-6 uppercase tracking-wider">
            Order Shipment Status & Tracking
          </h2>

          <div className="relative border-l-2 border-beige-200 ml-4 pl-8 space-y-8 py-2">
            {steps.map((step, idx) => {
              const status = getStepStatus(idx);
              return (
                <div key={idx} className="relative">
                  {/* Step point */}
                  <span className={`absolute -left-[43px] top-0.5 flex h-7 w-7 items-center justify-center rounded-full border ring-4 ring-white ${
                    status === "completed" 
                      ? "bg-emerald-600 border-emerald-600 text-white" 
                      : status === "active"
                        ? "bg-gold-500 border-gold-500 text-white animate-pulse"
                        : "bg-white border-gray-200 text-gray-400"
                  }`}>
                    {step.icon}
                  </span>
                  
                  <div>
                    <h4 className={`text-sm font-bold tracking-wide ${
                      status === "completed" || status === "active" ? "text-gray-900" : "text-gray-400"
                    }`}>
                      {step.label}
                    </h4>
                    <p className="text-xs text-gray-500 mt-0.5">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Order details review */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start mb-10">
          {/* Shipping Address */}
          <div className="bg-white border border-beige-200/30 p-6 rounded-xl text-left space-y-4">
            <h3 className="font-serif text-base font-bold text-gray-900 border-b pb-2 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-gold-650" />
              Delivery Location
            </h3>
            <div className="text-xs space-y-1.5 text-gray-600 font-semibold">
              <div className="text-gray-900 font-bold">{order.customer.name}</div>
              <div>{order.customer.address}</div>
              <div>{order.customer.city}, {order.customer.state}</div>
              <div>Pincode: {order.customer.pincode}</div>
              <div>Phone: {order.customer.mobile}</div>
            </div>
          </div>

          {/* Pricing & Invoice CTA */}
          <div className="bg-white border border-beige-200/30 p-6 rounded-xl text-left space-y-4">
            <h3 className="font-serif text-base font-bold text-gray-900 border-b pb-2">
              Transaction Details
            </h3>
            <div className="text-xs space-y-2 text-gray-600 font-semibold">
              <div className="flex justify-between">
                <span>Payment Method</span>
                <span className="text-gray-900 uppercase">{order.payment.method}</span>
              </div>
              <div className="flex justify-between">
                <span>Transaction Status</span>
                <span className={`font-bold ${order.payment.status === "PAID" ? "text-emerald-600" : "text-amber-600"}`}>
                  {order.payment.status}
                </span>
              </div>
              <div className="flex justify-between border-t pt-2 mt-2 font-bold text-maroon-900 text-sm">
                <span>Paid Amount</span>
                <span>₹{order.pricing.total.toLocaleString("en-IN")}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Ordered items listing */}
        <div className="bg-white border border-beige-200/30 p-6 rounded-xl text-left shadow-xs mb-10">
          <h3 className="font-serif text-base font-bold text-gray-900 border-b pb-3 mb-4">
            Package Inclusions
          </h3>
          <div className="space-y-4">
            {order.items.map((item: any, index: number) => (
              <div key={index} className="flex gap-4 items-center">
                <div className="relative w-12 h-16 rounded overflow-hidden bg-beige-50 shrink-0 border">
                  <img src={item.image} alt="" className="object-cover object-top h-full w-full" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-gray-900 truncate">{item.name}</h4>
                  <div className="text-[10px] text-gray-500 font-semibold mt-0.5">
                    {item.size} • {item.color} • Qty: {item.quantity}
                  </div>
                </div>
                <span className="text-xs font-bold text-maroon-950 shrink-0">
                  ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Buttons Panel */}
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button
            onClick={handleDownloadInvoice}
            className="flex items-center justify-center gap-2 rounded border border-maroon-500 bg-white text-maroon-900 hover:bg-maroon-50 py-3 px-6 text-xs font-bold uppercase tracking-wider transition-all"
          >
            <Download className="w-4 h-4" />
            Download Invoice PDF
          </button>
          <Link
            href="/shop"
            className="flex items-center justify-center gap-2 rounded bg-maroon-900 hover:bg-maroon-950 text-white py-3 px-6 text-xs font-bold uppercase tracking-wider transition-all"
          >
            Continue Shopping
          </Link>
        </div>

      </div>
    </div>
  );
}
