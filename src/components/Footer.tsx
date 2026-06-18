"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, Heart } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-maroon-900 text-beige-100/90 pt-16 pb-8 border-t border-gold-700/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand Col */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <span className="font-serif text-2xl font-bold tracking-widest text-white uppercase block">
                Indian Vogue
              </span>
              <span className="text-[8px] font-sans tracking-[0.3em] text-gold-500 uppercase font-semibold block -mt-1">
                Haute Couture
              </span>
            </Link>
            <p className="text-sm text-beige-100/60 leading-relaxed max-w-sm">
              Discover the absolute finest of luxury Indian ethnic wear. Seamlessly blending centuries-old weaving heritage with high modern tailoring.
            </p>
            <div className="flex space-x-4 pt-2">
              {/* Fake social icons */}
              {["Facebook", "Instagram", "Pinterest", "Twitter"].map((social) => (
                <span
                  key={social}
                  className="text-xs uppercase tracking-widest hover:text-gold-500 cursor-pointer transition-colors"
                >
                  {social[0]}
                </span>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-white text-base tracking-wider uppercase mb-6 font-semibold">
              Collections
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/shop?gender=men" className="hover:text-gold-500 transition-colors">
                  Men's Designer Wear
                </Link>
              </li>
              <li>
                <Link href="/shop?gender=women" className="hover:text-gold-500 transition-colors">
                  Women's Bridal & Sarees
                </Link>
              </li>
              <li>
                <Link href="/shop?gender=kids" className="hover:text-gold-500 transition-colors">
                  Kids' Ethnic Collection
                </Link>
              </li>
              <li>
                <Link
                  href="/stylist"
                  className="flex items-center text-gold-500 hover:text-gold-400 transition-colors font-medium"
                >
                  <Sparkles className="w-3.5 h-3.5 mr-1" />
                  AI Fashion Stylist
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-serif text-white text-base tracking-wider uppercase mb-6 font-semibold">
              Client Relations
            </h4>
            <ul className="space-y-3 text-sm text-beige-100/70">
              <li>
                <span className="hover:text-gold-500 cursor-pointer transition-colors">Shipping & Returns</span>
              </li>
              <li>
                <span className="hover:text-gold-500 cursor-pointer transition-colors">Custom Tailoring Consults</span>
              </li>
              <li>
                <span className="hover:text-gold-500 cursor-pointer transition-colors">Track Your Order</span>
              </li>
              <li>
                <span className="hover:text-gold-500 cursor-pointer transition-colors">FAQs & Support</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-serif text-white text-base tracking-wider uppercase mb-6 font-semibold">
              The Vogue Letter
            </h4>
            <p className="text-sm text-beige-100/60 leading-relaxed mb-4">
              Subscribe to receive updates on new arrivals, royal collection launches, and styling blogs.
            </p>
            {subscribed ? (
              <p className="text-gold-500 text-sm font-medium">Thank you for subscribing to our mailing list.</p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-4 py-2 bg-white/10 rounded-sm border border-gold-700/20 text-white placeholder-beige-100/40 text-sm focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-gold-500 hover:bg-gold-600 text-maroon-950 font-semibold text-xs tracking-wider uppercase rounded-sm transition-all duration-300"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Footer bottom */}
        <div className="border-t border-gold-700/20 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-beige-100/40">
          <p>© {new Date().getFullYear()} Indian Vogue. All Rights Reserved.</p>
          <p className="flex items-center mt-4 sm:mt-0">
            Made with <Heart className="w-3 h-3 text-red-500 mx-1 fill-red-500" /> in India for a luxury shopping experience.
          </p>
          <div className="flex space-x-3 mt-4 sm:mt-0">
            {["Razorpay", "UPI", "Visa", "Mastercard", "COD"].map((pay) => (
              <span key={pay} className="border border-white/10 px-2 py-0.5 rounded text-[10px] tracking-widest text-white/50">
                {pay}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
