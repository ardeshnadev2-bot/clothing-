"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useCart, Product } from "@/context/CartContext";
import { PRODUCTS } from "@/lib/mockData";
import ProductCard from "@/components/ProductCard";
import QuickViewModal from "@/components/QuickViewModal";
import { Filter, SlidersHorizontal, Search, Trash2, Heart } from "lucide-react";

function ShopContent() {
  const searchParams = useSearchParams();
  const { wishlist } = useCart();

  // Search parameters preloads
  const genderParam = searchParams.get("gender");
  const searchParam = searchParams.get("search");
  const wishlistParam = searchParams.get("wishlist");

  // State filters
  const [searchQuery, setSearchQuery] = useState(searchParam || "");
  const [selectedGender, setSelectedGender] = useState<string>(genderParam || "all");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedSize, setSelectedSize] = useState<string>("all");
  const [selectedColor, setSelectedColor] = useState<string>("all");
  const [maxPrice, setMaxPrice] = useState<number>(30000);
  const [sortBy, setSortBy] = useState<string>("featured");
  
  // Show only wishlisted items state
  const [showWishlistOnly, setShowWishlistOnly] = useState<boolean>(wishlistParam === "true");

  // UI state
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Sync params when they change in URL
  useEffect(() => {
    if (genderParam) {
      setSelectedGender(genderParam);
    }
    if (searchParam !== null) {
      setSearchQuery(searchParam);
    }
    if (wishlistParam === "true") {
      setShowWishlistOnly(true);
    }
  }, [genderParam, searchParam, wishlistParam]);

  // Derived options for filters
  const subCategories = Array.from(new Set(PRODUCTS.map((p) => p.subCategory)));
  const sizes = Array.from(new Set(PRODUCTS.flatMap((p) => p.sizes)));
  const colors = Array.from(new Set(PRODUCTS.flatMap((p) => p.colors.map((c) => c.name))));

  // Filter products logic
  const filteredProducts = PRODUCTS.filter((product) => {
    // 1. Search Query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      const matchName = product.name.toLowerCase().includes(query);
      const matchDesc = product.description.toLowerCase().includes(query);
      const matchSub = product.subCategory.toLowerCase().includes(query);
      if (!matchName && !matchDesc && !matchSub) return false;
    }

    // 2. Gender / Category
    if (selectedGender !== "all" && product.category !== selectedGender) {
      return false;
    }

    // 3. Sub-Category
    if (selectedCategory !== "all" && product.subCategory !== selectedCategory) {
      return false;
    }

    // 4. Sizes
    if (selectedSize !== "all" && !product.sizes.includes(selectedSize)) {
      return false;
    }

    // 5. Colors
    if (selectedColor !== "all" && !product.colors.some((c) => c.name === selectedColor)) {
      return false;
    }

    // 6. Max Price
    if (product.price > maxPrice) {
      return false;
    }

    // 7. Wishlist Only
    if (showWishlistOnly && !wishlist.some((w) => w.id === product.id)) {
      return false;
    }

    return true;
  });

  // Sort products logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-asc":
        return a.price - b.price;
      case "price-desc":
        return b.price - a.price;
      case "rating":
        return b.rating - a.rating;
      case "newest":
        // Sort mock items based on ID
        return b.id.localeCompare(a.id);
      default:
        return 0; // Default Featured
    }
  });

  const clearAllFilters = () => {
    setSearchQuery("");
    setSelectedGender("all");
    setSelectedCategory("all");
    setSelectedSize("all");
    setSelectedColor("all");
    setMaxPrice(30000);
    setSortBy("featured");
    setShowWishlistOnly(false);
  };

  return (
    <div className="bg-beige-50/10 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="border-b border-beige-200/40 pb-6 mb-8 text-left">
          <h1 className="font-serif text-3xl font-bold tracking-wide text-gray-900">
            {showWishlistOnly ? "My Wishlist" : "Luxury Fashion Catalog"}
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            {showWishlistOnly 
              ? `Displaying your curated shortlist (${filteredProducts.length} items)`
              : `Displaying ${filteredProducts.length} premium Indian garments`
            }
          </p>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 bg-white p-4 rounded-lg border border-beige-200/30">
          <div className="relative w-full sm:max-w-xs">
            <input
              type="text"
              placeholder="Search garments..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded border border-beige-200 py-2 pl-4 pr-10 text-sm outline-none focus:border-gold-500 text-gray-900"
            />
            <Search className="absolute right-3 top-2.5 h-4.5 w-4.5 text-gray-400" />
          </div>

          <div className="flex w-full sm:w-auto items-center justify-end gap-3">
            {/* Wishlist toggle */}
            <button
              onClick={() => setShowWishlistOnly(!showWishlistOnly)}
              className={`flex items-center gap-1.5 px-4 py-2 border rounded text-xs font-semibold tracking-wider uppercase transition-colors ${
                showWishlistOnly 
                  ? "border-red-200 bg-red-50 text-red-600" 
                  : "border-beige-200 text-gray-600 hover:border-gray-900"
              }`}
            >
              <Heart className={`h-4 w-4 ${showWishlistOnly ? "fill-red-600" : ""}`} />
              Wishlist ({wishlist.length})
            </button>

            {/* Mobile Filter Button */}
            <button
              onClick={() => setShowMobileFilters(true)}
              className="lg:hidden flex items-center gap-1.5 px-4 py-2 border border-beige-200 rounded text-xs font-semibold tracking-wider uppercase text-gray-600 hover:border-gray-950"
            >
              <Filter className="h-4 w-4" />
              Filters
            </button>

            {/* Sort Selector */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider hidden sm:inline">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border border-beige-200 rounded px-3 py-2 text-xs font-bold text-gray-700 focus:border-gold-500 focus:outline-none"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Rating</option>
                <option value="newest">Newest Arrivals</option>
              </select>
            </div>
          </div>
        </div>

        {/* Main Grid Area */}
        <div className="flex gap-8 items-start">
          
          {/* Desktop Sidebar Filters */}
          <aside className="w-64 hidden lg:block bg-white p-6 rounded-lg border border-beige-200/30 shrink-0 sticky top-24">
            <div className="flex items-center justify-between border-b border-beige-100 pb-4 mb-6">
              <span className="font-serif text-base font-bold text-gray-900 tracking-wider flex items-center gap-1.5">
                <SlidersHorizontal className="h-4.5 w-4.5 text-gold-600" />
                Refine Search
              </span>
              <button
                onClick={clearAllFilters}
                className="text-[10px] font-bold tracking-widest text-maroon-900 hover:text-gold-600 uppercase flex items-center gap-1"
              >
                <Trash2 className="h-3 w-3" />
                Clear
              </button>
            </div>

            {/* Gender / Category */}
            <div className="mb-6">
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900 mb-3">Department</h4>
              <div className="flex flex-col space-y-2">
                {["all", "men", "women", "kids"].map((gender) => (
                  <button
                    key={gender}
                    onClick={() => setSelectedGender(gender)}
                    className={`text-left text-xs py-1.5 px-3 rounded uppercase tracking-wider font-bold transition-all ${
                      selectedGender === gender
                        ? "bg-maroon-900 text-white"
                        : "text-gray-600 hover:bg-beige-50"
                    }`}
                  >
                    {gender === "all" ? "All Collections" : `${gender}'s wear`}
                  </button>
                ))}
              </div>
            </div>

            {/* Sub-Category */}
            <div className="mb-6 border-t border-beige-100 pt-5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900 mb-3">Garment Type</h4>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full border border-beige-200 rounded p-2 text-xs text-gray-700 bg-white"
              >
                <option value="all">All Styles</option>
                {subCategories.map((sub) => (
                  <option key={sub} value={sub}>
                    {sub}
                  </option>
                ))}
              </select>
            </div>

            {/* Size Filter */}
            <div className="mb-6 border-t border-beige-100 pt-5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900 mb-3">Size</h4>
              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => setSelectedSize("all")}
                  className={`min-w-8 text-[10px] font-bold border rounded py-1 px-2 uppercase transition-all ${
                    selectedSize === "all"
                      ? "border-maroon-500 bg-maroon-50 text-maroon-900"
                      : "border-gray-200 text-gray-500 hover:border-gray-800"
                  }`}
                >
                  All
                </button>
                {sizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`min-w-8 text-[10px] font-bold border rounded py-1 px-2 uppercase transition-all ${
                      selectedSize === sz
                        ? "border-maroon-500 bg-maroon-50 text-maroon-900"
                        : "border-gray-200 text-gray-500 hover:border-gray-800"
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Filter */}
            <div className="mb-6 border-t border-beige-100 pt-5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900 mb-3">Color Palette</h4>
              <select
                value={selectedColor}
                onChange={(e) => setSelectedColor(e.target.value)}
                className="w-full border border-beige-200 rounded p-2 text-xs text-gray-700 bg-white"
              >
                <option value="all">All Colors</option>
                {colors.map((color) => (
                  <option key={color} value={color}>
                    {color}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Filter */}
            <div className="mb-6 border-t border-beige-100 pt-5">
              <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-gray-900 mb-2">
                <span>Max Price</span>
                <span className="text-maroon-900 font-extrabold">₹{maxPrice.toLocaleString("en-IN")}</span>
              </div>
              <input
                type="range"
                min="1000"
                max="30000"
                step="500"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full h-1 bg-beige-200 rounded-lg appearance-none cursor-pointer accent-maroon-900"
              />
              <div className="flex justify-between text-[10px] text-gray-400 mt-1.5 font-bold">
                <span>₹1,000</span>
                <span>₹30,000</span>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            {sortedProducts.length === 0 ? (
              <div className="bg-white rounded-lg border border-beige-200/30 p-16 text-center space-y-4">
                <Filter className="h-12 w-12 text-gray-300 mx-auto" />
                <h3 className="font-serif text-lg font-bold text-gray-900">No Garments Found</h3>
                <p className="text-xs text-gray-500 max-w-sm mx-auto leading-relaxed">
                  We couldn't find any items matching your selected criteria. Try adjusting your parameters or clear all filters to start fresh.
                </p>
                <button
                  onClick={clearAllFilters}
                  className="rounded bg-maroon-900 hover:bg-maroon-950 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white shadow-sm transition-all"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onQuickView={setQuickViewProduct}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Drawer Overlay */}
      {showMobileFilters && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
          <div className="fixed inset-0 bg-black/50" onClick={() => setShowMobileFilters(false)} />
          <div className="relative w-full max-w-xs bg-white h-full p-6 overflow-y-auto flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b pb-4 mb-6">
                <span className="font-serif text-base font-bold text-gray-950 tracking-wider">Filters</span>
                <button onClick={() => setShowMobileFilters(false)} className="text-sm font-bold text-gray-500 hover:text-gray-950">
                  Close
                </button>
              </div>

              {/* Department */}
              <div className="mb-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900 mb-3">Department</h4>
                <div className="flex flex-col space-y-2">
                  {["all", "men", "women", "kids"].map((gender) => (
                    <button
                      key={gender}
                      onClick={() => setSelectedGender(gender)}
                      className={`text-left text-xs py-1.5 px-3 rounded uppercase tracking-wider font-bold transition-all ${
                        selectedGender === gender ? "bg-maroon-900 text-white" : "text-gray-600 hover:bg-beige-50"
                      }`}
                    >
                      {gender === "all" ? "All Collections" : `${gender}'s wear`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sub-Category */}
              <div className="mb-6 pt-4 border-t">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900 mb-3">Garment Type</h4>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full border rounded p-2 text-xs text-gray-750 bg-white"
                >
                  <option value="all">All Styles</option>
                  {subCategories.map((sub) => (
                    <option key={sub} value={sub}>
                      {sub}
                    </option>
                  ))}
                </select>
              </div>

              {/* Size */}
              <div className="mb-6 pt-4 border-t">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-950 mb-3">Size</h4>
                <div className="flex flex-wrap gap-1.5">
                  {sizes.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`min-w-8 text-[10px] font-bold border rounded py-1 px-2 uppercase ${
                        selectedSize === sz ? "border-maroon-500 bg-maroon-50 text-maroon-900" : "border-gray-250 text-gray-600"
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6 border-t mt-6">
              <button
                onClick={() => {
                  clearAllFilters();
                  setShowMobileFilters(false);
                }}
                className="w-full py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold uppercase tracking-wider rounded mb-2"
              >
                Clear All
              </button>
              <button
                onClick={() => setShowMobileFilters(false)}
                className="w-full py-2.5 bg-maroon-900 hover:bg-maroon-950 text-white text-xs font-bold uppercase tracking-wider rounded"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Quick View Overlay */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}

export default function Shop() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-beige-50/10">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-gold-500 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Loading catalog...</p>
        </div>
      </div>
    }>
      <ShopContent />
    </Suspense>
  );
}
