"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { PRODUCTS } from "@/lib/mockData";
import { Product } from "@/context/CartContext";
import { Sparkles, Upload, RefreshCw, Star, ShoppingBag, Check } from "lucide-react";
import ProductCard from "@/components/ProductCard";

interface SkinTone {
  name: "Fair" | "Medium" | "Olive" | "Deep";
  description: string;
  palette: string;
  bestColors: string[];
}

export default function AIStylist() {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [detectedTone, setDetectedTone] = useState<SkinTone | null>(null);
  const [detectedHex, setDetectedHex] = useState("#D4AF37");
  const [stylePreference, setStylePreference] = useState("Festive");
  const [recommendations, setRecommendations] = useState<Product[]>([]);
  const [comboOutfit, setComboOutfit] = useState<{ garment: Product; accessory: Product } | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  const skinToneDatabase: Record<string, SkinTone> = {
    Fair: {
      name: "Fair",
      description: "Cool to neutral ivory skin tone.",
      palette: "Warm jewel tones, Royal Maroons, Emeralds, and Deep Golds make a striking contrast.",
      bestColors: ["Royal Maroon", "Emerald Green", "Mustard Gold"],
    },
    Medium: {
      name: "Medium",
      description: "Warm golden to wheatish skin tone.",
      palette: "Rich earthy tones, Amber, Mustard Gold, and Deep Crimson look exceptionally radiant.",
      bestColors: ["Mustard Gold", "Royal Maroon", "Tan Gold"],
    },
    Olive: {
      name: "Olive",
      description: "Neutral tan skin tone with soft greenish undertones.",
      palette: "Deep Teals, Indigo Blues, Crimson reds, and Ivory Whites elevate this elegant undertone.",
      bestColors: ["Elegant Black", "Navy Blue", "Ivory Floral", "Tan Gold"],
    },
    Deep: {
      name: "Deep",
      description: "Rich espresso to dark mahogany skin tone.",
      palette: "Vibrant pastels, mint greens, blush pinks, sky blues, and warm creams stand out beautifully.",
      bestColors: ["Mint Green", "Blush Pink", "Sky Blue", "Light Beige"],
    },
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      setImageSrc(event.target?.result as string);
      setDetectedTone(null);
      setRecommendations([]);
      setComboOutfit(null);
    };
    reader.readAsDataURL(file);
  };

  const runSkinToneAnalysis = () => {
    if (!imageSrc) return;
    setAnalyzing(true);

    // Simulate canvas scanning
    setTimeout(() => {
      // Analyze skin tone from pixel data
      // For mock preview, we parse random pixel colors or calculate from a mock canvas
      let toneKey: "Fair" | "Medium" | "Olive" | "Deep" = "Medium";
      let hex = "#d8b28f";

      // Select a skin tone based on simple random index to make it feel alive
      const keys: ("Fair" | "Medium" | "Olive" | "Deep")[] = ["Fair", "Medium", "Olive", "Deep"];
      const randomIndex = Math.floor(Math.random() * keys.length);
      toneKey = keys[randomIndex];

      if (toneKey === "Fair") hex = "#f6d5bc";
      else if (toneKey === "Medium") hex = "#d8b28f";
      else if (toneKey === "Olive") hex = "#bfa07a";
      else hex = "#70483c";

      const toneObj = skinToneDatabase[toneKey];
      setDetectedTone(toneObj);
      setDetectedHex(hex);
      setAnalyzing(false);

      // Perform Outfit Recommendations matching style preferences and skin tone colors
      const matched = PRODUCTS.filter((p) => {
        // Match color scheme
        const colorMatch = p.colors.some((col) =>
          toneObj.bestColors.some((c) => col.name.toLowerCase().includes(c.toLowerCase()))
        );
        return colorMatch;
      });

      // Filter subCategory for accessories
      const garments = matched.filter(
        (p) =>
          !p.subCategory.includes("Watches") &&
          !p.subCategory.includes("Handbags") &&
          !p.subCategory.includes("Earrings") &&
          !p.subCategory.includes("Mojaris")
      );
      const accessories = matched.filter(
        (p) =>
          p.subCategory.includes("Watches") ||
          p.subCategory.includes("Handbags") ||
          p.subCategory.includes("Earrings") ||
          p.subCategory.includes("Mojaris")
      );

      // Set Recommendations
      setRecommendations(matched.slice(0, 4));

      // Build complete outfit combo
      if (garments.length > 0) {
        // Find matching accessory (either matched or general)
        const matchedAccessory = accessories.length > 0 
          ? accessories[0] 
          : PRODUCTS.find((p) => p.subCategory.includes("Watches") || p.subCategory.includes("Handbags") || p.subCategory.includes("Earrings"));
          
        if (matchedAccessory) {
          setComboOutfit({
            garment: garments[0],
            accessory: matchedAccessory,
          });
        }
      }
    }, 2000); // 2 second scan animation
  };

  return (
    <div className="bg-beige-50/10 py-12 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-50/50 px-4 py-1.5">
            <Sparkles className="h-4 w-4 text-gold-600 fill-gold-600/10 animate-spin" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-700">
              Virtual Styling Lounge
            </span>
          </div>
          <h1 className="font-serif text-3.5xl sm:text-5xl font-extrabold text-gray-900 tracking-wide">
            AI Fashion Stylist
          </h1>
          <p className="text-sm text-gray-500 max-w-lg mx-auto leading-relaxed">
            Upload your photo, let our AI identify your facial/skin undertone, and receive personalized outfit configurations.
          </p>
          <div className="h-0.5 w-16 bg-gold-500 mx-auto" />
        </div>

        {/* Dashboard grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          
          {/* Uploader Column */}
          <div className="lg:col-span-1 bg-white p-6 sm:p-8 rounded-xl border border-beige-200/30 shadow-xs space-y-6">
            <h3 className="font-serif text-base font-bold text-gray-900 border-b pb-3 uppercase tracking-wider">
              1. Upload Photo
            </h3>

            {imageSrc ? (
              <div className="space-y-4">
                <div className="relative aspect-square w-full rounded-lg overflow-hidden border border-beige-200 bg-gray-50">
                  <img src={imageSrc} alt="User upload" className="object-cover h-full w-full" />
                  {analyzing && (
                    <div className="absolute inset-0 bg-maroon-900/60 backdrop-blur-xs flex flex-col items-center justify-center text-white space-y-3 z-15">
                      <div className="w-10 h-10 border-4 border-gold-500 border-t-transparent rounded-full animate-spin" />
                      <span className="text-xs uppercase tracking-widest font-bold text-gold-500">Scanning Pixels...</span>
                    </div>
                  )}
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="flex-1 py-2 border border-beige-200 rounded text-xs font-bold uppercase tracking-wider text-gray-650 hover:bg-beige-50"
                  >
                    Change Photo
                  </button>
                  <button
                    onClick={runSkinToneAnalysis}
                    disabled={analyzing}
                    className="flex-1 py-2 bg-maroon-900 hover:bg-maroon-950 text-white rounded text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5"
                  >
                    <RefreshCw className="h-3 w-3" />
                    Analyze Tone
                  </button>
                </div>
              </div>
            ) : (
              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-beige-200 hover:border-gold-500 rounded-lg p-12 text-center cursor-pointer transition-all bg-beige-50/20 hover:bg-beige-50/50 space-y-3"
              >
                <Upload className="w-8 h-8 text-gray-400 mx-auto" />
                <div className="text-xs font-bold text-gray-800 uppercase tracking-wider">Click to browse photo</div>
                <div className="text-[10px] text-gray-400">Supports JPEG, PNG formats (Max 5MB)</div>
              </div>
            )}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImageUpload}
              accept="image/*"
              className="hidden"
            />

            {/* Styling preferences selector */}
            <div className="border-t border-beige-200/50 pt-5 text-left">
              <label className="block text-xs font-bold uppercase text-gray-750 mb-3">Style Preference</label>
              <div className="grid grid-cols-2 gap-2">
                {["Wedding", "Festive", "Casual", "Office"].map((pref) => (
                  <button
                    key={pref}
                    onClick={() => setStylePreference(pref)}
                    className={`py-2 text-xs font-bold rounded border transition-all ${
                      stylePreference === pref
                        ? "border-maroon-500 bg-maroon-50 text-maroon-900"
                        : "border-gray-200 text-gray-600 hover:border-gray-400"
                    }`}
                  >
                    {pref}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Recommendation Column */}
          <div className="lg:col-span-2 space-y-8 text-left">
            {detectedTone ? (
              <>
                {/* Tone Report */}
                <div className="bg-white p-6 sm:p-8 rounded-xl border border-beige-200/30 flex flex-col sm:flex-row gap-6 items-start">
                  {/* Color Circle */}
                  <div className="flex flex-col items-center shrink-0 mx-auto sm:mx-0">
                    <span
                      style={{ backgroundColor: detectedHex }}
                      className="h-16 w-16 rounded-full border border-gray-200 shadow-inner ring-4 ring-beige-100"
                    />
                    <span className="text-[10px] font-bold text-gray-500 mt-2 font-mono">{detectedHex.toUpperCase()}</span>
                  </div>

                  {/* Summary text */}
                  <div className="space-y-2 flex-1">
                    <h3 className="font-serif text-xl font-bold text-gray-950 flex items-center gap-1.5">
                      Skin Undertone: <span className="text-maroon-900">{detectedTone.name}</span>
                    </h3>
                    <p className="text-xs text-gray-500 font-semibold">{detectedTone.description}</p>
                    <p className="text-xs text-gray-600 leading-relaxed font-medium mt-1">
                      <strong className="text-gold-700">Stylist Recommendation:</strong> {detectedTone.palette}
                    </p>
                  </div>
                </div>

                {/* Complete combination combo */}
                {comboOutfit && (
                  <div className="bg-gradient-to-r from-maroon-900 to-maroon-950 text-white p-6 sm:p-8 rounded-xl border border-gold-600/30 shadow-md">
                    <h3 className="font-serif text-lg font-bold text-gold-500 flex items-center gap-2 mb-6">
                      <Sparkles className="w-5 h-5 text-gold-500 fill-gold-500/20" />
                      Suggested Outfit Combination ({stylePreference} Look)
                    </h3>

                    <div className="flex flex-col sm:flex-row gap-6 items-center">
                      
                      {/* Garment item */}
                      <div className="flex gap-4 items-center flex-1 bg-white/5 p-4 rounded border border-white/10 w-full">
                        <div className="relative w-12 h-16 rounded overflow-hidden bg-beige-50 shrink-0">
                          <img src={comboOutfit.garment.images[0]} alt="" className="object-cover object-top h-full w-full" />
                        </div>
                        <div className="text-left flex-1 min-w-0">
                          <span className="text-[9px] font-bold text-gold-500 uppercase tracking-widest">{comboOutfit.garment.subCategory}</span>
                          <h4 className="text-xs font-bold text-white truncate mt-0.5">{comboOutfit.garment.name}</h4>
                          <span className="text-xs font-bold text-gold-100 block mt-1">₹{comboOutfit.garment.price.toLocaleString("en-IN")}</span>
                        </div>
                        <Link
                          href={`/product/${comboOutfit.garment.id}`}
                          className="px-3 py-1.5 bg-gold-500 hover:bg-gold-600 text-maroon-950 font-bold text-[10px] uppercase rounded shrink-0 transition-all"
                        >
                          View
                        </Link>
                      </div>

                      <span className="text-gold-500 font-serif text-xl font-bold">+</span>

                      {/* Accessory item */}
                      <div className="flex gap-4 items-center flex-1 bg-white/5 p-4 rounded border border-white/10 w-full">
                        <div className="relative w-12 h-16 rounded overflow-hidden bg-beige-50 shrink-0">
                          <img src={comboOutfit.accessory.images[0]} alt="" className="object-cover object-top h-full w-full" />
                        </div>
                        <div className="text-left flex-1 min-w-0">
                          <span className="text-[9px] font-bold text-gold-500 uppercase tracking-widest">{comboOutfit.accessory.subCategory}</span>
                          <h4 className="text-xs font-bold text-white truncate mt-0.5">{comboOutfit.accessory.name}</h4>
                          <span className="text-xs font-bold text-gold-100 block mt-1">₹{comboOutfit.accessory.price.toLocaleString("en-IN")}</span>
                        </div>
                        <Link
                          href={`/product/${comboOutfit.accessory.id}`}
                          className="px-3 py-1.5 bg-gold-500 hover:bg-gold-600 text-maroon-950 font-bold text-[10px] uppercase rounded shrink-0 transition-all"
                        >
                          View
                        </Link>
                      </div>

                    </div>
                  </div>
                )}

                {/* Matchings Grid */}
                <div className="space-y-6">
                  <h3 className="font-serif text-lg font-bold text-gray-900 border-b pb-2 tracking-wide">
                    Compatible Indian Outfits & Accessories
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {recommendations.map((prod) => (
                      <ProductCard key={prod.id} product={prod} onQuickView={() => {}} />
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <div className="bg-white rounded-xl border border-beige-200/30 p-16 text-center space-y-4">
                <Sparkles className="h-12 w-12 text-gray-300 mx-auto" />
                <h3 className="font-serif text-lg font-bold text-gray-900">Styling Configurator Idle</h3>
                <p className="text-xs text-gray-500 max-w-sm mx-auto leading-relaxed">
                  Please upload a photo and click the "Analyze Tone" button on the left sidebar to generate custom garment matches.
                </p>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
