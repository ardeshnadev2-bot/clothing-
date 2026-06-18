"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { ShoppingBag, Heart, Sparkles, Menu, X, Search, User, ShieldAlert } from "lucide-react";

export default function Navbar() {
  const { cartCount, wishlist } = useCart();
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsOpen(false);
    }
  };

  const navLinks = [
    { name: "Men Collection", href: "/shop?gender=men" },
    { name: "Women Collection", href: "/shop?gender=women" },
    { name: "Kids Collection", href: "/shop?gender=kids" },
    { name: "Virtual AI Stylist", href: "/stylist", icon: <Sparkles className="w-4 h-4 mr-1 text-gold-500 fill-gold-500/20" /> },
    { name: "Admin Panel", href: "/admin", icon: <ShieldAlert className="w-4 h-4 mr-1 text-gray-500" /> },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-beige-200/50 bg-white/80 backdrop-blur-md transition-all duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex flex-col items-center">
              <span className="font-serif text-2xl font-bold tracking-widest text-maroon-900 uppercase">
                Indian Vogue
              </span>
              <span className="text-[9px] font-sans tracking-[0.3em] text-gold-600 uppercase -mt-1 font-semibold">
                Haute Couture
              </span>
            </Link>
          </div>

          {/* Desktop Search Bar */}
          <div className="hidden md:flex flex-1 max-w-xs mx-8">
            <form onSubmit={handleSearchSubmit} className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search collection..."
                className="w-full rounded-full border border-beige-200 bg-beige-50/30 py-2 pl-4 pr-10 text-sm outline-none transition-all duration-200 focus:border-gold-500 focus:bg-white text-gray-900"
              />
              <button type="submit" className="absolute right-3 top-2.5 text-gray-400 hover:text-gold-500">
                <Search className="h-4.5 w-4.5" />
              </button>
            </form>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (pathname.includes("/shop") && link.href.includes(pathname));
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`flex items-center text-sm font-medium tracking-wide uppercase transition-colors duration-200 ${
                    isActive
                      ? "text-maroon-500 font-semibold"
                      : "text-gray-600 hover:text-gold-600"
                  }`}
                >
                  {link.icon}
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Desktop Actions */}
          <div className="flex items-center space-x-5">
            {/* Wishlist */}
            <Link
              href="/shop?wishlist=true"
              className="relative p-2 text-gray-600 transition-colors hover:text-gold-500"
              aria-label="Wishlist"
            >
              <Heart className="h-6 w-6" />
              {wishlist.length > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-gold-500 text-[9px] font-bold text-white shadow-sm ring-2 ring-white">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Shopping Bag / Cart */}
            <Link
              href="/cart"
              className="relative p-2 text-gray-600 transition-colors hover:text-gold-500"
              aria-label="Cart"
            >
              <ShoppingBag className="h-6 w-6" />
              {cartCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-maroon-500 text-[9px] font-bold text-white shadow-sm ring-2 ring-white animate-pulse">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Profile (Simulated link) */}
            <Link
              href="/admin"
              className="hidden sm:inline-flex p-2 text-gray-600 transition-colors hover:text-gold-500"
              aria-label="Admin Profile"
            >
              <User className="h-6 w-6" />
            </Link>

            {/* Mobile Menu Button */}
            <div className="flex lg:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center rounded-md p-2 text-gray-600 hover:text-gold-600 focus:outline-none"
                aria-expanded="false"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden border-t border-beige-200 bg-white/95 backdrop-blur-md">
          <div className="space-y-1 px-4 py-4 sm:px-6">
            {/* Mobile Search Bar */}
            <form onSubmit={handleSearchSubmit} className="relative w-full mb-4">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search collection..."
                className="w-full rounded-full border border-beige-200 bg-beige-50/50 py-2 pl-4 pr-10 text-sm outline-none text-gray-900"
              />
              <button type="submit" className="absolute right-3 top-2.5 text-gray-400">
                <Search className="h-4.5 w-4.5" />
              </button>
            </form>

            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="flex items-center rounded-md px-3 py-3 text-base font-medium text-gray-700 hover:bg-beige-50 hover:text-gold-600"
              >
                {link.icon}
                {link.name}
              </Link>
            ))}

            <Link
              href="/admin"
              onClick={() => setIsOpen(false)}
              className="flex items-center rounded-md px-3 py-3 text-base font-medium text-gray-700 hover:bg-beige-50 hover:text-gold-600 sm:hidden"
            >
              <User className="w-4 h-4 mr-2 text-gray-500" />
              My Profile / Dashboard
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
