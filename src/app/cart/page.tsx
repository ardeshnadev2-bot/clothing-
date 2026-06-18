"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { Trash2, ShoppingBag, ArrowRight, Sparkles, Tag, Check, X } from "lucide-react";

export default function CartPage() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    coupon,
    discountPercent,
    applyCoupon,
    removeCoupon,
    cartTotal,
    discountAmount,
    shippingFee,
    grandTotal,
  } = useCart();

  const [couponCode, setCouponCode] = useState("");
  const [couponError, setCouponError] = useState<string | null>(null);
  const [couponSuccess, setCouponSuccess] = useState<string | null>(null);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError(null);
    setCouponSuccess(null);
    
    if (!couponCode.trim()) return;

    const success = applyCoupon(couponCode);
    if (success) {
      const pct = couponCode.toUpperCase() === "ROYAL30" ? 30 : couponCode.toUpperCase() === "FESTIVE20" ? 20 : 10;
      setCouponSuccess(`Success! Code applied: ${pct}% discount`);
      setCouponCode("");
    } else {
      setCouponError("Invalid coupon code. Try 'VOGUE10', 'FESTIVE20', or 'ROYAL30'.");
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-8 bg-beige-50/10 text-center">
        <div className="rounded-full bg-beige-100 p-6 mb-6">
          <ShoppingBag className="h-10 w-10 text-gray-400" />
        </div>
        <h2 className="font-serif text-2xl font-bold text-gray-900 mb-2">Your Bag is Empty</h2>
        <p className="text-sm text-gray-500 max-w-sm mb-8 leading-relaxed">
          It looks like you haven't added any luxury garments to your collection yet. Start exploring our premium couture lines!
        </p>
        <Link
          href="/shop"
          className="rounded bg-maroon-900 hover:bg-maroon-950 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all"
        >
          Explore Collections
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-beige-50/10 py-12 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="border-b border-beige-200/40 pb-6 mb-10 text-left">
          <h1 className="font-serif text-3xl font-bold tracking-wide text-gray-900">
            Shopping Bag
          </h1>
          <p className="text-xs text-gray-500 mt-1">Review your selected pieces and enter discount codes</p>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          
          {/* Items List */}
          <div className="lg:col-span-2 space-y-6">
            {cart.map((item, index) => (
              <div
                key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}-${index}`}
                className="bg-white rounded-lg border border-beige-200/30 p-4 sm:p-6 flex flex-col sm:flex-row gap-6 relative"
              >
                {/* Product Image */}
                <div className="relative w-24 h-32 bg-beige-50 rounded overflow-hidden shrink-0 mx-auto sm:mx-0">
                  <Image
                    src={item.product.images[0]}
                    alt={item.product.name}
                    fill
                    className="object-cover object-top"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 flex flex-col justify-between text-left">
                  <div>
                    <div className="flex justify-between items-start gap-4 mb-2">
                      <h3 className="font-serif text-base font-bold text-gray-900 tracking-wide">
                        <Link href={`/product/${item.product.id}`}>{item.product.name}</Link>
                      </h3>
                      <button
                        onClick={() => removeFromCart(item.product.id, item.selectedSize, item.selectedColor)}
                        className="text-gray-400 hover:text-red-500 transition-colors shrink-0"
                        aria-label="Remove item"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>

                    {/* Sizing & color tags */}
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500 font-medium mb-4">
                      <span>
                        Size: <strong className="text-gray-800 uppercase">{item.selectedSize}</strong>
                      </span>
                      <span>
                        Color: <strong className="text-gray-800">{item.selectedColor}</strong>
                      </span>
                      {item.product.stock <= 5 && (
                        <span className="text-amber-600 font-bold">Only {item.product.stock} left</span>
                      )}
                    </div>
                  </div>

                  {/* Quantity and Price */}
                  <div className="flex justify-between items-center mt-4 pt-4 border-t border-beige-100/50">
                    <div className="flex items-center border border-gray-200 rounded scale-90 origin-left">
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.product.id,
                            item.selectedSize,
                            item.selectedColor,
                            item.quantity - 1
                          )
                        }
                        className="px-3 py-1.5 text-gray-500 hover:text-gray-900 text-sm font-bold"
                      >
                        -
                      </button>
                      <span className="px-3.5 py-1.5 text-xs font-bold text-gray-800">{item.quantity}</span>
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.product.id,
                            item.selectedSize,
                            item.selectedColor,
                            item.quantity + 1
                          )
                        }
                        className="px-3 py-1.5 text-gray-500 hover:text-gray-900 text-sm font-bold"
                      >
                        +
                      </button>
                    </div>

                    <div className="text-right">
                      <span className="text-base font-extrabold text-maroon-900">
                        ₹{(item.product.price * item.quantity).toLocaleString("en-IN")}
                      </span>
                      {item.quantity > 1 && (
                        <div className="text-[10px] text-gray-400 font-semibold">
                          (₹{item.product.price.toLocaleString("en-IN")} each)
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Cart Summary Card */}
          <aside className="space-y-6">
            
            {/* Promo Codes */}
            <div className="bg-white p-6 rounded-lg border border-beige-200/30 text-left">
              <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-gray-950 mb-3 flex items-center gap-1.5">
                <Tag className="h-4.5 w-4.5 text-gold-600" />
                Apply Coupon
              </h4>

              {coupon ? (
                <div className="bg-gold-50/50 border border-gold-500/20 rounded p-3.5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Check className="h-4.5 w-4.5 text-gold-600 shrink-0" />
                    <div className="text-xs">
                      <div className="font-bold text-maroon-900 uppercase">Coupon {coupon} Applied</div>
                      <span className="text-gray-500 font-semibold">{discountPercent}% savings active</span>
                    </div>
                  </div>
                  <button onClick={removeCoupon} className="text-gray-400 hover:text-red-500" aria-label="Remove coupon">
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter code (VOGUE10, FESTIVE20)"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="flex-1 border border-beige-200 rounded px-3 py-2 text-xs outline-none uppercase text-gray-900 font-bold placeholder-gray-450 focus:border-gold-500"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-maroon-900 hover:bg-maroon-950 text-white font-bold text-xs uppercase tracking-wider rounded"
                  >
                    Apply
                  </button>
                </form>
              )}

              {couponError && <p className="text-[10px] text-red-600 font-bold mt-2">{couponError}</p>}
              {couponSuccess && <p className="text-[10px] text-gold-600 font-bold mt-2">{couponSuccess}</p>}
              
              <div className="mt-4 pt-3 border-t border-beige-100/50 text-[10px] text-gray-450 leading-relaxed">
                <span className="font-semibold block text-gray-700 uppercase mb-1">Available Test Coupons:</span>
                • <strong className="text-gold-700">VOGUE10</strong> - 10% Off order<br />
                • <strong className="text-gold-700">FESTIVE20</strong> - 20% Off order<br />
                • <strong className="text-gold-700">ROYAL30</strong> - 30% Off order
              </div>
            </div>

            {/* Calculations Card */}
            <div className="bg-white p-6 rounded-lg border border-beige-200/30 text-left space-y-4">
              <h4 className="font-serif text-base font-bold text-gray-950 border-b pb-3 tracking-wide">
                Order Summary
              </h4>

              <div className="space-y-3.5 text-xs text-gray-600 font-semibold border-b border-beige-100/50 pb-4">
                <div className="flex justify-between">
                  <span>Bag Subtotal</span>
                  <span className="text-gray-900">₹{cartTotal.toLocaleString("en-IN")}</span>
                </div>
                
                {discountAmount > 0 && (
                  <div className="flex justify-between text-gold-600">
                    <span>Coupon Savings ({discountPercent}%)</span>
                    <span>- ₹{discountAmount.toLocaleString("en-IN")}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Delivery Charges</span>
                  <span>
                    {shippingFee === 0 ? (
                      <strong className="text-emerald-600 uppercase">Free</strong>
                    ) : (
                      `₹${shippingFee}`
                    )}
                  </span>
                </div>
                {shippingFee > 0 && (
                  <p className="text-[9px] text-gray-450 font-normal italic">
                    Add ₹{Math.max(0, 1999 - cartTotal).toLocaleString("en-IN")} more to qualify for FREE delivery!
                  </p>
                )}
              </div>

              <div className="flex justify-between items-baseline pt-2">
                <span className="text-sm font-serif font-bold text-gray-950 uppercase tracking-wide">Order Total</span>
                <span className="text-xl font-extrabold text-maroon-900">
                  ₹{grandTotal.toLocaleString("en-IN")}
                </span>
              </div>

              {/* Checkout CTA */}
              <Link
                href="/checkout"
                className="w-full flex items-center justify-center gap-2 rounded bg-maroon-900 hover:bg-maroon-950 py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-md transition-all duration-300 hover:scale-102 mt-4"
              >
                Proceed to Checkout
                <ArrowRight className="h-4 w-4" />
              </Link>

              <div className="text-[10px] text-center text-gray-400 font-semibold pt-2">
                🔒 Safe & Secure Payments via Razorpay
              </div>
            </div>
          </aside>

        </div>
      </div>
    </div>
  );
}
