"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Star, Award, ShieldCheck, HeartHandshake } from "lucide-react";
import { PRODUCTS, BLOGS, TESTIMONIALS } from "@/lib/mockData";
import ProductCard from "@/components/ProductCard";
import QuickViewModal from "@/components/QuickViewModal";
import { Product } from "@/context/CartContext";

export default function Home() {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Filter collections for display
  const newArrivals = PRODUCTS.slice(0, 4);
  const trendingCollection = PRODUCTS.filter((p) => p.rating >= 4.7).slice(0, 4);
  const weddingCollection = PRODUCTS.filter(
    (p) => p.subCategory.includes("Sherwani") || p.subCategory.includes("Lehenga") || p.subCategory.includes("Saree")
  ).slice(0, 4);

  const categories = [
    {
      name: "Men",
      description: "Royal Sherwanis, Silk Kurtas & Sharp Tailored Suits",
      image: "https://images.unsplash.com/photo-1593032465175-481ac7f401a0?auto=format&fit=crop&w=800&q=80",
      href: "/shop?gender=men",
    },
    {
      name: "Women",
      description: "Designer Sarees, Exquisite Lehengas & Modern Co-Ords",
      image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80",
      href: "/shop?gender=women",
    },
    {
      name: "Kids",
      description: "Cute Ethnic Wear, Festive Frocks & Comfortable Pajamas",
      image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=800&q=80",
      href: "/shop?gender=kids",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. Hero Section */}
      <section className="relative h-[85vh] w-full overflow-hidden bg-maroon-900">
        {/* Background Image */}
        <div className="absolute inset-0 bg-black/45 z-10" />
        <Image
          src="https://images.unsplash.com/photo-1593032465175-481ac7f401a0?auto=format&fit=crop&w=1920&q=80"
          alt="Luxury Indian Ethnic Wear Model"
          fill
          priority
          className="object-cover object-center"
        />

        {/* Hero Content */}
        <div className="relative z-20 flex h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 items-center text-left">
          <div className="max-w-2xl space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-black/25 px-4 py-1.5 backdrop-blur-xs"
            >
              <Sparkles className="h-4 w-4 text-gold-500 fill-gold-500/10" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-100">
                Couture Collection 2026
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-serif text-4xl sm:text-6xl font-extrabold text-white tracking-wide leading-[1.1]"
            >
              Discover India's <br />
              <span className="text-gold-500 italic font-normal">Finest Fashion</span> Collection
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-beige-100/80 text-base sm:text-lg max-w-lg leading-relaxed font-sans"
            >
              Experience the royal heritage of hand-embroidered velvet sherwanis, heavy pure silk Banarasi sarees, and contemporary festive fits.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <Link
                href="/shop"
                className="group flex items-center gap-2 rounded bg-gold-500 hover:bg-gold-600 px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-maroon-950 shadow-md transition-all duration-300 hover:scale-103"
              >
                Shop Now
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/stylist"
                className="flex items-center gap-2 rounded border border-white/40 bg-white/5 hover:bg-white/10 px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white backdrop-blur-xs transition-all duration-300"
              >
                <Sparkles className="h-4 w-4 text-gold-500 fill-gold-500/20" />
                Virtual AI Stylist
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Decorative shadow bottom */}
        <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-beige-50/20 to-transparent z-10" />
      </section>

      {/* 2. Categories Section */}
      <section className="py-24 bg-beige-50/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold-700">
              Curated Departures
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-wide">
              Shop By Category
            </h2>
            <div className="h-0.5 w-16 bg-gold-500 mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map((cat, idx) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="group relative h-[420px] rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent z-10 transition-opacity duration-300 group-hover:opacity-90" />
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-108"
                />
                <div className="absolute inset-0 z-20 flex flex-col justify-end p-6 text-left">
                  <span className="font-serif text-3xl font-extrabold tracking-wide text-white mb-2">
                    {cat.name}
                  </span>
                  <p className="text-sm text-beige-100/70 mb-5 max-w-xs leading-relaxed">
                    {cat.description}
                  </p>
                  <Link
                    href={cat.href}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-gold-500 hover:text-white transition-colors"
                  >
                    Explore Collection
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI recommendation Banner */}
      <section className="relative overflow-hidden bg-maroon-900 py-16 text-white border-y border-gold-600/25">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-maroon-850 via-maroon-900 to-black/30 opacity-70" />
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-white/5 px-4.5 py-1.5">
            <Sparkles className="h-4.5 w-4.5 text-gold-500 fill-gold-500/25" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-gold-500">
              Virtual Styling Assistant
            </span>
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl font-extrabold tracking-wide text-white">
            Find Outfits That Complement Your Skin Tone
          </h3>
          <p className="text-sm text-beige-100/70 max-w-2xl mx-auto leading-relaxed">
            Upload your photo to let our AI scan your skin tone and match you with the perfect royal maroons, warm golds, or cool pastel outfits and matching accessories.
          </p>
          <div className="pt-2">
            <Link
              href="/stylist"
              className="inline-flex items-center gap-2 rounded bg-gold-500 hover:bg-gold-600 px-6 py-3 text-xs font-bold uppercase tracking-wider text-maroon-950 shadow-md transition-all duration-300 hover:scale-103"
            >
              Analyze My Tone Now
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. New Arrivals */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between mb-12 border-b border-beige-200/40 pb-6">
            <div className="text-left space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold-700">
                Fresh Off The Weave
              </span>
              <h2 className="font-serif text-3xl font-extrabold text-gray-900 tracking-wide">
                New Arrivals
              </h2>
            </div>
            <Link
              href="/shop"
              className="mt-4 sm:mt-0 flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-maroon-900 hover:text-gold-600 transition-colors"
            >
              View All Products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {newArrivals.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={setQuickViewProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Trending Collection */}
      <section className="py-24 bg-beige-50/10 border-t border-beige-200/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between mb-12 border-b border-beige-200/40 pb-6">
            <div className="text-left space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold-700">
                Hot Sellers
              </span>
              <h2 className="font-serif text-3xl font-extrabold text-gray-900 tracking-wide">
                Trending Now
              </h2>
            </div>
            <Link
              href="/shop?sort=rating"
              className="mt-4 sm:mt-0 flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-maroon-900 hover:text-gold-600 transition-colors"
            >
              Explore Trends
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {trendingCollection.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={setQuickViewProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Luxury brand values */}
      <section className="py-16 bg-white border-t border-beige-200/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {[
              { icon: <Award className="w-8 h-8 text-gold-600 mx-auto" />, name: "Artisanal Heritage", desc: "Every garment is woven by authentic, certified Indian weavers and embroidery masters." },
              { icon: <ShieldCheck className="w-8 h-8 text-gold-600 mx-auto" />, name: "Premium Quality Assurance", desc: "We source only pure raw Katan silk, organic long-staple cotton, and luxury velvets." },
              { icon: <Sparkles className="w-8 h-8 text-gold-600 mx-auto" />, name: "Custom Tailoring", desc: "Get outfits altered to your precise measurement specifications for the perfect fit." },
              { icon: <HeartHandshake className="w-8 h-8 text-gold-600 mx-auto" />, name: "Free Shipping & Returns", desc: "Enjoy free shipping above ₹1,999 with simple, no-questions-asked returns." },
            ].map((val, idx) => (
              <div key={idx} className="space-y-3 p-4">
                {val.icon}
                <h4 className="font-serif text-base font-bold text-gray-900 uppercase tracking-wider">{val.name}</h4>
                <p className="text-xs text-gray-500 leading-relaxed max-w-xs mx-auto">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Customer Reviews */}
      <section className="py-24 bg-beige-50/20 border-t border-beige-200/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold-700">
              Vogue Voices
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-wide">
              Client Testimonials
            </h2>
            <div className="h-0.5 w-16 bg-gold-500 mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((test) => (
              <div key={test.id} className="bg-white p-8 rounded-lg shadow-xs border border-beige-200/30 flex flex-col justify-between hover:shadow-md transition-shadow">
                <div className="space-y-4">
                  {/* rating stars */}
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(test.rating) ? "fill-amber-400" : "text-gray-200"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-sm text-gray-600 italic leading-relaxed">
                    "{test.comment}"
                  </p>
                </div>
                <div className="flex items-center gap-3 mt-6 pt-4 border-t border-beige-100/40">
                  <img
                    src={test.avatar}
                    alt={test.name}
                    className="h-10 w-10 rounded-full object-cover border border-gold-500/20"
                  />
                  <div className="text-left">
                    <h5 className="font-serif text-sm font-bold text-gray-900">{test.name}</h5>
                    <span className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold">
                      {test.role}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Fashion Blogs */}
      <section className="py-24 bg-white border-t border-beige-200/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold-700">
              Vogue Musings
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-wide">
              Fashion Blogs
            </h2>
            <div className="h-0.5 w-16 bg-gold-500 mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BLOGS.map((blog) => (
              <article key={blog.id} className="group flex flex-col overflow-hidden bg-white border border-beige-200/30 rounded-lg hover:shadow-lg transition-all duration-300">
                <div className="relative aspect-video w-full overflow-hidden bg-beige-50">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 text-left">
                  <div className="flex items-center gap-3 text-[10px] font-bold text-gold-600 uppercase mb-3">
                    <span>{blog.date}</span>
                    <span>•</span>
                    <span>{blog.readTime}</span>
                  </div>
                  <h3 className="font-serif text-lg font-bold text-gray-900 tracking-wide mb-2 line-clamp-2 group-hover:text-gold-600 transition-colors">
                    {blog.title}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed line-clamp-3 mb-4 flex-1">
                    {blog.excerpt}
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-maroon-900 hover:text-gold-600 cursor-pointer">
                    Read Post &rarr;
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Quick View Modal Overlay */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}
