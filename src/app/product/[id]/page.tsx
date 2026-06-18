"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useCart, Product } from "@/context/CartContext";
import { PRODUCTS } from "@/lib/mockData";
import { Star, ShoppingBag, Heart, Check, Truck, ShieldCheck, RefreshCw, Send } from "lucide-react";
import ProductCard from "@/components/ProductCard";

export default function ProductDetail() {
  const params = useParams();
  const router = useRouter();
  const { addToCart, toggleWishlist, isInWishlist } = useCart();

  const productId = params.id as string;
  const [product, setProduct] = useState<Product | null>(null);

  // Styling / Interaction states
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [added, setAdded] = useState(false);
  const [activeTab, setActiveTab] = useState("description");

  // Reviews submission state
  const [reviewName, setReviewName] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [customReviews, setCustomReviews] = useState<any[]>([]);

  // Find product
  useEffect(() => {
    // Check localStorage first (in case admin added products)
    const storedProducts = localStorage.getItem("vogue_products");
    let targetProduct: Product | undefined;
    if (storedProducts) {
      try {
        const parsed = JSON.parse(storedProducts) as Product[];
        targetProduct = parsed.find((p) => p.id === productId);
      } catch (e) {
        console.error(e);
      }
    }
    if (!targetProduct) {
      targetProduct = PRODUCTS.find((p) => p.id === productId);
    }

    if (targetProduct) {
      setProduct(targetProduct);
      setSelectedSize(targetProduct.sizes[0] || "");
      setSelectedColor(targetProduct.colors[0]?.name || "");
      setActiveImageIndex(0);
    }
  }, [productId]);

  if (!product) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-8 bg-beige-50/10">
        <h2 className="font-serif text-2xl font-bold text-gray-900 mb-2">Garment Not Found</h2>
        <p className="text-sm text-gray-500 mb-6">The luxury item you are looking for does not exist or has been removed.</p>
        <Link href="/shop" className="px-5 py-2.5 bg-maroon-900 text-white rounded font-bold uppercase tracking-wider text-xs">
          Return to Catalog
        </Link>
      </div>
    );
  }

  const isWishlisted = isInWishlist(product.id);
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleBuyNow = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
    router.push("/checkout");
  };

  // Submit dynamic client review
  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName || !reviewComment) return;

    const newReview = {
      id: `custom-r-${Date.now()}`,
      user: reviewName,
      rating: reviewRating,
      comment: reviewComment,
      date: new Date().toISOString().split("T")[0],
    };

    setCustomReviews([newReview, ...customReviews]);
    setReviewName("");
    setReviewComment("");
    setReviewRating(5);
  };

  // Compile reviews (mock + custom reviews submitted by user in this session)
  const allReviews = [...customReviews, ...(product.reviews || [])];

  // Related products
  const relatedProducts = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  return (
    <div className="bg-beige-50/10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb path */}
        <div className="text-xs text-gray-500 mb-8 flex items-center gap-2 text-left uppercase tracking-wider font-semibold">
          <Link href="/" className="hover:text-gold-600">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-gold-600">Shop</Link>
          <span>/</span>
          <Link href={`/shop?gender=${product.category}`} className="hover:text-gold-600">{product.category}</Link>
          <span>/</span>
          <span className="text-gray-900">{product.name}</span>
        </div>

        {/* Product core layouts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-16">
          
          {/* Images Section */}
          <div className="space-y-4">
            <div className="relative aspect-3/4 w-full overflow-hidden bg-white rounded-lg border border-beige-200/40">
              <Image
                src={product.images[activeImageIndex] || product.images[0]}
                alt={product.name}
                fill
                priority
                className="object-cover object-top"
              />
              {discount > 0 && (
                <span className="absolute left-4 top-4 rounded bg-maroon-500 px-2.5 py-1 text-xs font-bold tracking-wider text-white uppercase">
                  {discount}% OFF
                </span>
              )}
            </div>

            {/* Thumbnails row */}
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-20 h-24 overflow-hidden rounded border transition-all ${
                      activeImageIndex === idx ? "border-gold-500 ring-2 ring-gold-50/50" : "border-beige-200 hover:border-gray-400"
                    }`}
                  >
                    <Image src={img} alt="" fill className="object-cover object-top" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details Column */}
          <div className="flex flex-col text-left">
            <div className="mb-4">
              <span className="text-xs font-bold uppercase tracking-widest text-gold-600">
                {product.category} COLLECTION • {product.subCategory}
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-wide mt-2">
                {product.name}
              </h1>
            </div>

            {/* Ratings and reviews count */}
            <div className="mb-6 flex items-center gap-3 border-b border-beige-200/30 pb-4">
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
              <span className="text-sm font-semibold text-gray-700">
                {product.rating} Rating ({allReviews.length} client reviews)
              </span>
            </div>

            {/* Price Tags */}
            <div className="mb-6 flex items-baseline gap-3.5">
              <span className="text-3xl font-extrabold text-maroon-900">
                ₹{product.price.toLocaleString("en-IN")}
              </span>
              {product.originalPrice && (
                <span className="text-lg text-gray-400 line-through">
                  ₹{product.originalPrice.toLocaleString("en-IN")}
                </span>
              )}
            </div>

            {/* Highlights block */}
            <p className="text-sm text-gray-600 leading-relaxed mb-6">
              {product.description}
            </p>

            {/* Sizing list */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-900">Select Size</span>
                <span className="text-xs text-gold-600 underline cursor-pointer hover:text-gold-700">Size Chart</span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`min-w-12 rounded border py-2 px-4 text-xs font-bold transition-all ${
                      selectedSize === sz
                        ? "border-maroon-500 bg-maroon-50 text-maroon-900"
                        : "border-gray-200 text-gray-700 hover:border-gray-900"
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Colors list */}
            <div className="mb-6">
              <span className="block text-xs font-bold uppercase tracking-wider text-gray-900 mb-2">
                Select Color: <span className="font-semibold text-gray-500">{selectedColor}</span>
              </span>
              <div className="flex gap-3">
                {product.colors.map((col) => (
                  <button
                    key={col.name}
                    onClick={() => setSelectedColor(col.name)}
                    className={`relative flex h-9 w-9 items-center justify-center rounded-full border transition-all ${
                      selectedColor === col.name
                        ? "border-maroon-500 ring-2 ring-maroon-50/50"
                        : "border-gray-200 hover:border-gray-400"
                    }`}
                    title={col.name}
                  >
                    <span className={`h-7 w-7 rounded-full shadow-inner ${col.class}`} />
                    {selectedColor === col.name && (
                      <Check className={`absolute h-4 w-4 ${col.name === "Premium White" || col.name === "Light Beige" ? "text-gray-800" : "text-white"}`} />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Picker & Stock status */}
            <div className="flex items-center gap-4 mb-6 border-b border-beige-200/30 pb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-900">Quantity</span>
              <div className="flex items-center border border-gray-200 rounded">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3.5 py-2 text-gray-500 hover:text-gray-900 text-sm font-bold"
                >
                  -
                </button>
                <span className="px-3.5 py-2 text-sm font-bold text-gray-800">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3.5 py-2 text-gray-500 hover:text-gray-900 text-sm font-bold"
                >
                  +
                </button>
              </div>

              <div className="text-xs font-medium text-gray-500 ml-4">
                Status:{" "}
                {product.stock > 0 ? (
                  <span className="text-emerald-600 font-bold">In Stock (Only {product.stock} items left)</span>
                ) : (
                  <span className="text-red-650 font-bold">Out of Stock</span>
                )}
              </div>
            </div>

            {/* Actions Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              {product.stock > 0 ? (
                <>
                  <button
                    onClick={handleAddToCart}
                    disabled={added}
                    className={`flex-1 flex items-center justify-center gap-2.5 rounded py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-sm transition-all duration-300 ${
                      added ? "bg-emerald-600 hover:bg-emerald-700" : "bg-maroon-900 hover:bg-maroon-950"
                    }`}
                  >
                    {added ? (
                      <>
                        <Check className="h-5 w-5" />
                        Added to Cart
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="h-5 w-5" />
                        Add to Cart
                      </>
                    )}
                  </button>

                  <button
                    onClick={handleBuyNow}
                    className="flex-1 flex items-center justify-center gap-2.5 rounded border border-gold-600 bg-gold-500 hover:bg-gold-600 py-3.5 text-sm font-bold uppercase tracking-wider text-maroon-950 shadow-sm transition-all duration-300"
                  >
                    Buy Now
                  </button>
                </>
              ) : (
                <button
                  disabled
                  className="flex-1 rounded py-3.5 text-sm font-bold uppercase tracking-wider bg-gray-250 text-gray-400 cursor-not-allowed text-center"
                >
                  Sold Out
                </button>
              )}

              <button
                onClick={() => toggleWishlist(product)}
                className={`flex h-13 w-13 items-center justify-center rounded border shadow-sm transition-all hover:bg-gray-50 ${
                  isWishlisted
                    ? "border-red-200 text-red-500 bg-red-50/20"
                    : "border-gray-200 text-gray-500 hover:text-red-500"
                }`}
                aria-label="Wishlist"
              >
                <Heart className={`h-5.5 w-5.5 ${isWishlisted ? "fill-red-500" : ""}`} />
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 border-t border-beige-200/40 pt-6 text-center text-xs text-gray-500">
              <div className="flex flex-col items-center gap-1.5">
                <Truck className="h-5 w-5 text-gold-600" />
                <span>Express Shipping</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <ShieldCheck className="h-5 w-5 text-gold-600" />
                <span>Authentic Weaves</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <RefreshCw className="h-5 w-5 text-gold-600" />
                <span>7-Day Returns</span>
              </div>
            </div>
          </div>
        </div>

        {/* Product descriptions and specs tabs */}
        <div className="border-t border-beige-200/40 pt-10 mb-16 text-left">
          <div className="flex border-b border-beige-200/40 gap-8 mb-6">
            <button
              onClick={() => setActiveTab("description")}
              className={`pb-3 text-sm font-bold uppercase tracking-wider transition-all border-b-2 ${
                activeTab === "description" ? "border-maroon-500 text-maroon-900" : "border-transparent text-gray-400"
              }`}
            >
              Description & Specifications
            </button>
            <button
              onClick={() => setActiveTab("shipping")}
              className={`pb-3 text-sm font-bold uppercase tracking-wider transition-all border-b-2 ${
                activeTab === "shipping" ? "border-maroon-500 text-maroon-900" : "border-transparent text-gray-400"
              }`}
            >
              Shipping & Custom Alters
            </button>
          </div>

          <div className="text-sm text-gray-600 leading-relaxed max-w-4xl space-y-4">
            {activeTab === "description" ? (
              <>
                <p>{product.longDescription || product.description}</p>
                <h4 className="font-bold text-gray-900 mt-6 uppercase tracking-wider text-xs">Garment Details</h4>
                <ul className="list-disc pl-5 space-y-1 mt-2">
                  <li>Fabric: Premium Indian Weaves (Silk / Cotton / Velvet)</li>
                  <li>Embroidery: Artisanal Handwork (Zardozi / Mirror-Work / Print borders)</li>
                  <li>Fit Type: Elegant Custom Comfort Fit</li>
                  <li>Occasion: Weddings, Festivals, Royal Ceremonies</li>
                  <li>Care Instructions: Professional dry clean only.</li>
                </ul>
              </>
            ) : (
              <>
                <p>
                  Every luxury item from Indian Vogue is packaged in custom premium dust boxes to protect delicate zardozi embroidery and fine silk textures.
                </p>
                <ul className="list-disc pl-5 space-y-1 mt-2">
                  <li>Standard Domestic Shipping: 3-5 business days (Free on orders over ₹1,999).</li>
                  <li>Express Air Cargo: 1-2 business days (flat ₹350 rate).</li>
                  <li>Custom Alteration: Need custom adjustments? Select our alteration checklist on checkout, or email our stylist team with your chest/waist measurements within 12 hours of order placement. Altered items require 3 additional days.</li>
                </ul>
              </>
            )}
          </div>
        </div>

        {/* Interactive Reviews Section */}
        <section className="border-t border-beige-200/40 pt-12 text-left mb-16">
          <h2 className="font-serif text-2xl font-bold text-gray-900 mb-8">Client Reviews</h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            
            {/* Reviews list */}
            <div className="lg:col-span-2 space-y-6">
              {allReviews.length === 0 ? (
                <p className="text-sm text-gray-400 italic">No reviews submitted yet for this product. Be the first to review!</p>
              ) : (
                allReviews.map((rev) => (
                  <div key={rev.id} className="bg-white p-6 rounded border border-beige-100 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-serif text-sm font-bold text-gray-900">{rev.user}</span>
                        <span className="text-[10px] text-gray-450 font-semibold uppercase">{rev.date}</span>
                      </div>
                      <div className="flex text-amber-400 mb-3">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-3.5 w-3.5 ${
                              i < rev.rating ? "fill-amber-400 text-amber-400" : "text-gray-200"
                            }`}
                          />
                        ))}
                      </div>
                      <p className="text-xs text-gray-600 leading-relaxed">
                        "{rev.comment}"
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Reviews submission form */}
            <div className="bg-beige-50/50 p-6 rounded border border-beige-200/40">
              <h3 className="font-serif text-lg font-bold text-gray-900 mb-4">Write a Review</h3>
              <form onSubmit={handleReviewSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-750 mb-1.5">Full Name</label>
                  <input
                    type="text"
                    required
                    value={reviewName}
                    onChange={(e) => setReviewName(e.target.value)}
                    placeholder="e.g. Shalini Roy"
                    className="w-full border border-beige-200 rounded p-2 text-sm bg-white outline-none focus:border-gold-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-gray-750 mb-1.5">Rating</label>
                  <select
                    value={reviewRating}
                    onChange={(e) => setReviewRating(Number(e.target.value))}
                    className="w-full border border-beige-200 rounded p-2 text-sm bg-white font-semibold"
                  >
                    <option value="5">5 Stars (Excellent)</option>
                    <option value="4">4 Stars (Very Good)</option>
                    <option value="3">3 Stars (Good)</option>
                    <option value="2">2 Stars (Average)</option>
                    <option value="1">1 Star (Poor)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-gray-750 mb-1.5">Comments</label>
                  <textarea
                    rows={4}
                    required
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="Share your experience with fit, styling, and fabric quality..."
                    className="w-full border border-beige-200 rounded p-2 text-sm bg-white outline-none focus:border-gold-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-maroon-900 hover:bg-maroon-950 text-white font-bold uppercase tracking-wider text-xs rounded transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  Submit Review
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <section className="border-t border-beige-200/40 pt-12">
            <h2 className="font-serif text-2xl font-bold text-gray-900 mb-8 text-left">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} onQuickView={() => {}} />
              ))}
            </div>
          </section>
        )}

      </div>
    </div>
  );
}
