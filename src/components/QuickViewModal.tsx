"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, Star, ShoppingBag, Heart, Check } from "lucide-react";
import { Product, useCart } from "@/context/CartContext";

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return null;
  }

  const isWishlisted = isInWishlist(product.id);
  
  // Set defaults if not selected
  const activeSize = selectedSize || product.sizes[0];
  const activeColor = selectedColor || product.colors[0]?.name;

  const handleAddToCart = () => {
    addToCart(product, activeSize, activeColor, quantity);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 1200);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity" onClick={onClose} />

      {/* Modal Content */}
      <div className="relative w-full max-w-4xl overflow-hidden rounded-xl bg-white shadow-2xl transition-all md:flex">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-gray-500 shadow-sm transition-colors hover:bg-white hover:text-gray-900 focus:outline-none"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Left: Images */}
        <div className="relative w-full md:w-1/2 aspect-square md:aspect-auto md:h-[500px] bg-beige-50">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover object-top"
          />
          {discount > 0 && (
            <span className="absolute left-4 top-4 rounded bg-maroon-500 px-2 py-0.5 text-xs font-bold tracking-wider text-white uppercase">
              {discount}% OFF
            </span>
          )}
        </div>

        {/* Right: Info */}
        <div className="flex w-full md:w-1/2 flex-col p-6 md:p-8 bg-white max-h-[500px] overflow-y-auto">
          {/* Header */}
          <div className="mb-2">
            <span className="text-xs font-bold uppercase tracking-widest text-gold-600">
              {product.category} • {product.subCategory}
            </span>
            <h2 className="font-serif text-2xl font-bold text-gray-900 tracking-wide mt-1">
              {product.name}
            </h2>
          </div>

          {/* Rating */}
          <div className="mb-4 flex items-center gap-2">
            <div className="flex items-center text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-4.5 w-4.5 ${
                    i < Math.floor(product.rating) ? "fill-amber-400" : "text-gray-200"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm font-semibold text-gray-600">{product.rating} ({product.reviewsCount} reviews)</span>
          </div>

          {/* Price */}
          <div className="mb-6 flex items-baseline gap-3">
            <span className="text-2xl font-extrabold text-maroon-900">
              ₹{product.price.toLocaleString("en-IN")}
            </span>
            {product.originalPrice && (
              <span className="text-base text-gray-400 line-through">
                ₹{product.originalPrice.toLocaleString("en-IN")}
              </span>
            )}
          </div>

          {/* Description */}
          <p className="mb-6 text-sm text-gray-600 leading-relaxed">
            {product.description}
          </p>

          {/* Sizes */}
          <div className="mb-4">
            <span className="block text-xs font-bold uppercase tracking-wider text-gray-900 mb-2">
              Select Size
            </span>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((sz) => (
                <button
                  key={sz}
                  onClick={() => setSelectedSize(sz)}
                  className={`min-w-10 rounded border py-1.5 px-3 text-xs font-bold transition-all ${
                    activeSize === sz
                      ? "border-maroon-500 bg-maroon-50 text-maroon-900"
                      : "border-gray-200 text-gray-700 hover:border-gray-900"
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Colors */}
          <div className="mb-6">
            <span className="block text-xs font-bold uppercase tracking-wider text-gray-900 mb-2">
              Select Color: <span className="font-medium text-gray-500">{activeColor}</span>
            </span>
            <div className="flex gap-3">
              {product.colors.map((col) => (
                <button
                  key={col.name}
                  onClick={() => setSelectedColor(col.name)}
                  className={`relative flex h-8 w-8 items-center justify-center rounded-full border transition-all ${
                    activeColor === col.name
                      ? "border-maroon-500 ring-2 ring-maroon-50/50"
                      : "border-gray-200 hover:border-gray-400"
                  }`}
                  title={col.name}
                >
                  <span className={`h-6 w-6 rounded-full shadow-inner ${col.class}`} />
                  {activeColor === col.name && (
                    <Check className={`absolute h-3.5 w-3.5 ${col.name === "Premium White" || col.name === "Light Beige" ? "text-gray-800" : "text-white"}`} />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity and Actions */}
          <div className="mt-auto pt-6 border-t border-beige-100/50">
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center border border-gray-200 rounded">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-1.5 text-gray-500 hover:text-gray-900 text-sm font-bold"
                >
                  -
                </button>
                <span className="px-3 py-1.5 text-sm font-bold text-gray-800">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-1.5 text-gray-500 hover:text-gray-900 text-sm font-bold"
                >
                  +
                </button>
              </div>

              <div className="text-xs font-medium text-gray-500">
                Status:{" "}
                {product.stock > 0 ? (
                  <span className="text-emerald-600 font-bold">In Stock</span>
                ) : (
                  <span className="text-red-600 font-bold">Out of Stock</span>
                )}
              </div>
            </div>

            <div className="flex gap-3">
              {product.stock > 0 ? (
                <button
                  onClick={handleAddToCart}
                  disabled={added}
                  className={`flex-1 flex items-center justify-center gap-2 rounded py-3 text-sm font-bold uppercase tracking-wider text-white shadow-sm transition-all duration-300 ${
                    added ? "bg-emerald-600 hover:bg-emerald-700" : "bg-maroon-900 hover:bg-maroon-950"
                  }`}
                >
                  {added ? (
                    <>
                      <Check className="h-4.5 w-4.5" />
                      Added to Cart
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-4.5 w-4.5" />
                      Add to Cart
                    </>
                  )}
                </button>
              ) : (
                <button
                  disabled
                  className="flex-1 rounded py-3 text-sm font-bold uppercase tracking-wider bg-gray-200 text-gray-400 cursor-not-allowed text-center"
                >
                  Sold Out
                </button>
              )}

              <button
                onClick={() => toggleWishlist(product)}
                className={`flex h-11 w-11 items-center justify-center rounded border shadow-sm transition-all hover:bg-gray-50 ${
                  isWishlisted
                    ? "border-red-200 text-red-500 bg-red-50/20"
                    : "border-gray-200 text-gray-500 hover:text-red-500"
                }`}
                aria-label="Wishlist"
              >
                <Heart className={`h-5 w-5 ${isWishlisted ? "fill-red-500" : ""}`} />
              </button>
            </div>

            <Link
              href={`/product/${product.id}`}
              onClick={onClose}
              className="mt-4 block text-center text-xs font-semibold uppercase tracking-wider text-gold-600 hover:text-gold-700 transition-colors"
            >
              View Full Details &rarr;
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
