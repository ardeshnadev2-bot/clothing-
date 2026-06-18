"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { CreditCard, Truck, ShieldCheck, CheckCircle2, ChevronRight, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, grandTotal, cartTotal, discountAmount, shippingFee, clearCart, coupon } = useCart();

  // Form states
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pincode, setPincode] = useState("");

  // Payment State
  const [paymentOption, setPaymentOption] = useState("cod");
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    // If cart is empty, redirect back to cart
    if (cart.length === 0) {
      router.push("/cart");
    }
  }, [cart, router]);

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    // Basic Validations
    if (!name || !mobile || !email || !address || !city || !state || !pincode) {
      setErrorMessage("Please complete all shipping address fields.");
      return;
    }

    if (mobile.length < 10) {
      setErrorMessage("Please enter a valid 10-digit mobile number.");
      return;
    }

    setIsProcessing(true);

    // Simulate Payment Gateway call (Razorpay session or COD loading)
    setTimeout(() => {
      const orderId = `VOGUE-${Math.floor(100000 + Math.random() * 900000)}`;
      
      const newOrder = {
        orderId,
        date: new Date().toLocaleDateString("en-IN", {
          year: "numeric",
          month: "long",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }),
        customer: { name, mobile, email, address, city, state, pincode },
        items: cart.map(item => ({
          id: item.product.id,
          name: item.product.name,
          price: item.product.price,
          quantity: item.quantity,
          size: item.selectedSize,
          color: item.selectedColor,
          image: item.product.images[0]
        })),
        pricing: {
          subtotal: cartTotal,
          discount: discountAmount,
          shipping: shippingFee,
          total: grandTotal,
          coupon: coupon
        },
        payment: {
          method: paymentOption.toUpperCase(),
          status: paymentOption === "cod" ? "PENDING" : "PAID"
        },
        delivery: {
          status: "ORDERED",
          statusDates: {
            ordered: new Date().toLocaleDateString("en-IN"),
            processed: "Pending",
            shipped: "Pending",
            delivered: "Pending"
          }
        }
      };

      // Store in localStorage Order History Database
      try {
        const existingOrders = localStorage.getItem("vogue_orders");
        const ordersList = existingOrders ? JSON.parse(existingOrders) : [];
        localStorage.setItem("vogue_orders", JSON.stringify([newOrder, ...ordersList]));
      } catch (e) {
        console.error("Failed to save order", e);
      }

      // Trigger Confetti explosion for celebration!
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });

      // Clear the Cart State
      clearCart();
      setIsProcessing(false);

      // Route to confirmation page
      router.push(`/order-confirmation/${orderId}`);
    }, 2500); // 2.5 seconds payment verification loader simulation
  };

  const paymentMethods = [
    { id: "cod", label: "Cash on Delivery (COD)", desc: "Pay with cash or UPI on delivery" },
    { id: "upi", label: "UPI (Google Pay / PhonePe / Paytm)", desc: "Instant checkout using UPI ID or scan QR" },
    { id: "card", label: "Credit / Debit Card", desc: "Visa, Mastercard, RuPay cards supported" },
    { id: "netbanking", label: "Net Banking", desc: "Select from all major Indian banks" }
  ];

  if (cart.length === 0) {
    return null; // Let the useEffect redirect handle it
  }

  return (
    <div className="bg-beige-50/10 py-12 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb path */}
        <div className="text-[10px] font-bold uppercase tracking-wider text-gray-500 mb-8 flex items-center gap-2 text-left">
          <Link href="/cart" className="hover:text-gold-600">Shopping Bag</Link>
          <ChevronRight className="w-3 h-3 text-gray-400" />
          <span className="text-gray-900">Checkout Delivery & Payment</span>
        </div>

        {isProcessing ? (
          <div className="max-w-xl mx-auto bg-white border border-beige-200/30 p-12 rounded-lg text-center shadow-lg space-y-6">
            <div className="w-16 h-16 border-4 border-maroon-500 border-t-transparent rounded-full animate-spin mx-auto" />
            <h3 className="font-serif text-xl font-bold text-gray-950">Verifying Payment Transaction...</h3>
            <p className="text-xs text-gray-500 max-w-sm mx-auto leading-relaxed">
              Please do not refresh the page or click back. We are communicating with Razorpay gateways and creating your royal invoice details.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
            
            {/* Form Section */}
            <form onSubmit={handlePlaceOrder} className="lg:col-span-2 space-y-8 text-left">
              
              {/* Shipping Form */}
              <div className="bg-white p-6 sm:p-8 rounded-lg border border-beige-200/30 shadow-xs space-y-5">
                <h2 className="font-serif text-lg font-bold text-gray-900 border-b pb-3 uppercase tracking-wider flex items-center gap-2">
                  <Truck className="h-5 w-5 text-gold-600" />
                  Client Shipping Details
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold uppercase text-gray-700 mb-1.5">Full Name</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Vikramaditya Singh"
                      className="w-full border border-beige-200 rounded px-3 py-2.5 text-sm bg-white outline-none focus:border-gold-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-700 mb-1.5">Mobile Number (10 digits)</label>
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value.replace(/\D/g, ""))}
                      placeholder="e.g. 9876543210"
                      className="w-full border border-beige-200 rounded px-3 py-2.5 text-sm bg-white outline-none focus:border-gold-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-750 mb-1.5">Email Address</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. royal@indianvogue.com"
                      className="w-full border border-beige-200 rounded px-3 py-2.5 text-sm bg-white outline-none focus:border-gold-500"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold uppercase text-gray-750 mb-1.5">Delivery Address</label>
                    <input
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Apartment, suite, street name"
                      className="w-full border border-beige-200 rounded px-3 py-2.5 text-sm bg-white outline-none focus:border-gold-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-750 mb-1.5">City</label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. Jaipur"
                      className="w-full border border-beige-200 rounded px-3 py-2.5 text-sm bg-white outline-none focus:border-gold-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-750 mb-1.5">State</label>
                    <input
                      type="text"
                      required
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      placeholder="e.g. Rajasthan"
                      className="w-full border border-beige-200 rounded px-3 py-2.5 text-sm bg-white outline-none focus:border-gold-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-750 mb-1.5">Pincode (6 digits)</label>
                    <input
                      type="text"
                      required
                      maxLength={6}
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value.replace(/\D/g, ""))}
                      placeholder="e.g. 302001"
                      className="w-full border border-beige-200 rounded px-3 py-2.5 text-sm bg-white outline-none focus:border-gold-500"
                    />
                  </div>
                </div>
              </div>

              {/* Payment selection */}
              <div className="bg-white p-6 sm:p-8 rounded-lg border border-beige-200/30 shadow-xs space-y-5">
                <h2 className="font-serif text-lg font-bold text-gray-900 border-b pb-3 uppercase tracking-wider flex items-center gap-2">
                  <CreditCard className="h-5 w-5 text-gold-600" />
                  Select Payment Option
                </h2>

                <div className="space-y-3">
                  {paymentMethods.map((method) => (
                    <label
                      key={method.id}
                      className={`flex items-start gap-4 p-4 border rounded-lg cursor-pointer transition-all ${
                        paymentOption === method.id
                          ? "border-maroon-500 bg-maroon-50/10"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment_option"
                        value={method.id}
                        checked={paymentOption === method.id}
                        onChange={() => setPaymentOption(method.id)}
                        className="mt-1 accent-maroon-900 h-4.5 w-4.5"
                      />
                      <div>
                        <div className="text-sm font-bold text-gray-900">{method.label}</div>
                        <div className="text-xs text-gray-500 mt-0.5">{method.desc}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {errorMessage && (
                <div className="bg-red-50 border border-red-200 text-red-750 text-xs font-semibold p-4 rounded text-center">
                  ⚠️ {errorMessage}
                </div>
              )}
            </form>

            {/* Sticky Order Review Panel */}
            <aside className="space-y-6 text-left">
              
              {/* Product list */}
              <div className="bg-white p-6 rounded-lg border border-beige-200/30">
                <h3 className="font-serif text-base font-bold text-gray-950 border-b pb-3 mb-4">
                  Bag Review ({cart.reduce((c, i) => c + i.quantity, 0)})
                </h3>

                <div className="space-y-4 max-h-[220px] overflow-y-auto pr-2">
                  {cart.map((item, index) => (
                    <div key={index} className="flex gap-4 items-center">
                      <div className="relative w-12 h-16 rounded overflow-hidden bg-beige-50 shrink-0 border border-beige-100">
                        <img src={item.product.images[0]} alt="" className="object-cover object-top h-full w-full" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-bold text-gray-900 truncate">{item.product.name}</h4>
                        <div className="text-[10px] text-gray-500 font-semibold mt-0.5">
                          {item.selectedSize} • {item.selectedColor} • Qty: {item.quantity}
                        </div>
                      </div>
                      <span className="text-xs font-bold text-maroon-950 shrink-0">
                        ₹{(item.product.price * item.quantity).toLocaleString("en-IN")}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price Calculations */}
              <div className="bg-white p-6 rounded-lg border border-beige-200/30 space-y-4 shadow-sm">
                <h3 className="font-serif text-base font-bold text-gray-950 border-b pb-3 tracking-wide">
                  Bill Summary
                </h3>

                <div className="space-y-3.5 text-xs text-gray-600 font-semibold border-b border-beige-100/50 pb-4">
                  <div className="flex justify-between">
                    <span>Bag Subtotal</span>
                    <span className="text-gray-900">₹{cartTotal.toLocaleString("en-IN")}</span>
                  </div>

                  {discountAmount > 0 && (
                    <div className="flex justify-between text-gold-650">
                      <span>Promo Savings</span>
                      <span>- ₹{discountAmount.toLocaleString("en-IN")}</span>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <span>Delivery Fee</span>
                    <span>
                      {shippingFee === 0 ? (
                        <span className="text-emerald-600 font-bold uppercase">Free</span>
                      ) : (
                        `₹${shippingFee}`
                      )}
                    </span>
                  </div>
                </div>

                <div className="flex justify-between items-baseline pt-2">
                  <span className="text-sm font-serif font-bold text-gray-950 uppercase tracking-wide">Grand Total</span>
                  <span className="text-lg font-extrabold text-maroon-900">
                    ₹{grandTotal.toLocaleString("en-IN")}
                  </span>
                </div>

                {/* Submit button inside sidebar card for high layout visibility */}
                <button
                  onClick={handlePlaceOrder}
                  className="w-full flex items-center justify-center gap-2 rounded bg-maroon-900 hover:bg-maroon-950 py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-md transition-all duration-300 hover:scale-102 mt-4"
                >
                  Confirm & Place Order
                </button>

                <div className="text-[9px] text-gray-400 leading-normal text-center pt-2">
                  By placing your order, you agree to our client terms, custom alterations scheduling, and luxury logistics guidelines.
                </div>
              </div>

            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
