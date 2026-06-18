"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, Eye, ShoppingBag, Star } from "lucide-react";
import { Product, useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
}

export default function ProductCard({ product, onQuickView }: ProductCardProps) {
  const { toggleWishlist, isInWishlist, addToCart } = useCart();
  const isWishlisted = isInWishlist(product.id);

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Default to first size and first color
    const defaultSize = product.sizes[0] || "M";
    const defaultColor = product.colors[0]?.name || "Default";
    addToCart(product, defaultSize, defaultColor, 1);
    
    // Quick notification animation via standard DOM
    const btn = e.currentTarget;
    const originalText = btn.innerHTML;
    btn.innerHTML = `<span class="text-xs">Added!</span>`;
    setTimeout(() => {
      btn.innerHTML = originalText;
    }, 1500);
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <div className="group relative flex flex-col overflow-hidden bg-white shadow-xs border border-beige-200/40 rounded-lg hover:shadow-lg transition-all duration-300">
      {/* Product Image Panel */}
      <div className="relative aspect-3/4 w-full overflow-hidden bg-beige-50">
        <Link href={`/product/${product.id}`} className="block h-full w-full">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-108"
            priority={false}
          />
        </Link>

        {/* Badges */}
        <div className="absolute left-3 top-3 z-10 flex flex-col gap-1.5">
          {discount > 0 && (
            <span className="rounded bg-maroon-500 px-2 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase">
              {discount}% OFF
            </span>
          )}
          {product.stock <= 5 && product.stock > 0 && (
            <span className="rounded bg-amber-600 px-2 py-0.5 text-[9px] font-bold tracking-wider text-white uppercase">
              Only {product.stock} left
            </span>
          )}
          {product.stock === 0 && (
            <span className="rounded bg-gray-500 px-2 py-0.5 text-[9px] font-bold tracking-wider text-white uppercase">
              Sold Out
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={handleWishlistToggle}
          className={`absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-sm transition-all duration-300 hover:bg-white hover:scale-110 ${
            isWishlisted ? "text-red-500" : "text-gray-400 hover:text-red-500"
          }`}
          aria-label="Add to Wishlist"
        >
          <Heart className={`h-5 w-5 ${isWishlisted ? "fill-red-500" : ""}`} />
        </button>

        {/* Hover Action Overlays */}
        <div className="absolute inset-x-0 bottom-0 z-10 translate-y-full p-4 transition-all duration-300 ease-out group-hover:translate-y-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent">
          <div className="flex gap-2">
            <button
              onClick={() => onQuickView(product)}
              className="flex-1 flex items-center justify-center gap-1.5 rounded bg-white/95 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-gray-900 shadow-sm transition-all hover:bg-white hover:text-gold-600"
            >
              <Eye className="h-3.5 w-3.5" />
              Quick View
            </button>
            {product.stock > 0 && (
              <button
                onClick={handleQuickAdd}
                className="flex h-8.5 w-8.5 items-center justify-center rounded bg-gold-500 text-white shadow-sm transition-all hover:bg-gold-600"
                aria-label="Quick Add to Cart"
              >
                <ShoppingBag className="h-4.5 w-4.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Product Information */}
      <div className="flex flex-1 flex-col p-4 bg-white">
        <div className="mb-1 flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-widest text-gold-600">
            {product.subCategory}
          </span>
          <span className="flex items-center gap-1 text-xs font-semibold text-gray-600">
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
            {product.rating}
          </span>
        </div>

        <h3 className="font-serif text-sm font-bold text-gray-900 tracking-wide line-clamp-1 mb-2">
          <Link href={`/product/${product.id}`}>{product.name}</Link>
        </h3>

        <p className="text-xs text-gray-500 line-clamp-2 mb-4 leading-relaxed flex-1">
          {product.description}
        </p>

        {/* Price & Colors section */}
        <div className="flex items-center justify-between mt-auto pt-2 border-t border-beige-100/30">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-bold text-maroon-900">₹{product.price.toLocaleString("en-IN")}</span>
            {product.originalPrice && (
              <span className="text-xs text-gray-400 line-through">
                ₹{product.originalPrice.toLocaleString("en-IN")}
              </span>
            )}
          </div>

          {/* Bullet colors list */}
          <div className="flex space-x-1.5">
            {product.colors.slice(0, 3).map((col) => (
              <span
                key={col.name}
                className={`h-2.5 w-2.5 rounded-full border border-gray-200/50 ${col.class}`}
                title={col.name}
              />
            ))}
            {product.colors.length > 3 && (
              <span className="text-[9px] text-gray-400 font-semibold">+{product.colors.length - 3}</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
