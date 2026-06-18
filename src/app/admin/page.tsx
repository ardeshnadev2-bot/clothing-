"use client";

import React, { useState, useEffect } from "react";
import { PRODUCTS } from "@/lib/mockData";
import { Product } from "@/context/CartContext";
import { LayoutDashboard, ShoppingCart, Users, PackageOpen, Plus, Trash2, Edit, CheckCircle2, TrendingUp, DollarSign } from "lucide-react";

export default function AdminPanel() {
  // Navigation Tabs
  const [activeTab, setActiveTab] = useState("dashboard");

  // Orders State (loaded from localStorage)
  const [orders, setOrders] = useState<any[]>([]);

  // Products State (loaded from localStorage, fallback to PRODUCTS)
  const [productsList, setProductsList] = useState<Product[]>([]);

  // Form states for Product Add/Edit
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [prodName, setProdName] = useState("");
  const [prodPrice, setProdPrice] = useState("");
  const [prodOrigPrice, setProdOrigPrice] = useState("");
  const [prodCategory, setProdCategory] = useState<"men" | "women" | "kids">("men");
  const [prodSubCategory, setProdSubCategory] = useState("");
  const [prodSizes, setProdSizes] = useState("S, M, L, XL");
  const [prodColors, setProdColors] = useState("Royal Maroon, Soft Gold, Elegant Black");
  const [prodImage, setProdImage] = useState("");
  const [prodDesc, setProdDesc] = useState("");
  const [prodStock, setProdStock] = useState("10");

  // Load Admin Data on Mount
  useEffect(() => {
    // 1. Load Orders
    const storedOrders = localStorage.getItem("vogue_orders");
    if (storedOrders) {
      try {
        setOrders(JSON.parse(storedOrders));
      } catch (e) {
        console.error(e);
      }
    }

    // 2. Load Products Catalog
    const storedProducts = localStorage.getItem("vogue_products");
    if (storedProducts) {
      try {
        setProductsList(JSON.parse(storedProducts));
      } catch (e) {
        console.error(e);
      }
    } else {
      setProductsList(PRODUCTS);
      localStorage.setItem("vogue_products", JSON.stringify(PRODUCTS));
    }
  }, []);

  // Sync Products list changes back to localStorage
  const syncProductsToStorage = (updatedList: Product[]) => {
    setProductsList(updatedList);
    localStorage.setItem("vogue_products", JSON.stringify(updatedList));
  };

  // Sync Orders list changes back to localStorage
  const syncOrdersToStorage = (updatedOrders: any[]) => {
    setOrders(updatedOrders);
    localStorage.setItem("vogue_orders", JSON.stringify(updatedOrders));
  };

  // 1. Dashboard Metrics Calculations
  const totalRevenue = orders.reduce((sum, o) => sum + o.pricing.total, 0);
  const totalOrdersCount = orders.length;
  const averageOrderValue = totalOrdersCount > 0 ? Math.round(totalRevenue / totalOrdersCount) : 0;
  
  // Unify unique customers lists
  const uniqueCustomers = Array.from(new Set(orders.map((o) => o.customer.email))).length;

  // 2. Orders status update handler
  const handleUpdateOrderStatus = (orderId: string, nextStatus: string) => {
    const updated = orders.map((o) => {
      if (o.orderId === orderId) {
        return {
          ...o,
          delivery: {
            ...o.delivery,
            status: nextStatus,
            statusDates: {
              ...o.delivery.statusDates,
              processed: nextStatus === "PROCESSED" || nextStatus === "SHIPPED" || nextStatus === "DELIVERED" ? new Date().toLocaleDateString("en-IN") : o.delivery.statusDates.processed,
              shipped: nextStatus === "SHIPPED" || nextStatus === "DELIVERED" ? new Date().toLocaleDateString("en-IN") : o.delivery.statusDates.shipped,
              delivered: nextStatus === "DELIVERED" ? new Date().toLocaleDateString("en-IN") : o.delivery.statusDates.delivered,
            },
          },
        };
      }
      return o;
    });
    syncOrdersToStorage(updated);
  };

  // 3. Product CRUD Handlers
  const handleProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodName || !prodPrice || !prodSubCategory || !prodImage) return;

    // Parse inputs
    const sizesArray = prodSizes.split(",").map((s) => s.trim().toUpperCase());
    const colorsArray = prodColors.split(",").map((c) => {
      const name = c.trim();
      let colorClass = "bg-gray-400";
      let hex = "#888888";

      if (name.toLowerCase().includes("maroon")) {
        colorClass = "bg-[#58111A]";
        hex = "#58111A";
      } else if (name.toLowerCase().includes("gold")) {
        colorClass = "bg-[#D4AF37]";
        hex = "#D4AF37";
      } else if (name.toLowerCase().includes("beige")) {
        colorClass = "bg-[#F5EFEB]";
        hex = "#F5EFEB";
      } else if (name.toLowerCase().includes("black")) {
        colorClass = "bg-[#1A1A1A]";
        hex = "#1A1A1A";
      } else if (name.toLowerCase().includes("white")) {
        colorClass = "bg-white border border-gray-200";
        hex = "#FFFFFF";
      } else if (name.toLowerCase().includes("pink")) {
        colorClass = "bg-[#FFD1DC]";
        hex = "#FFD1DC";
      } else if (name.toLowerCase().includes("green")) {
        colorClass = "bg-[#D0F2E3]";
        hex = "#D0F2E3";
      } else if (name.toLowerCase().includes("blue")) {
        colorClass = "bg-[#B3E5FC]";
        hex = "#B3E5FC";
      }

      return { name, class: colorClass, hex };
    });

    if (editingProduct) {
      // Edit mode
      const updated = productsList.map((p) => {
        if (p.id === editingProduct.id) {
          return {
            ...p,
            name: prodName,
            price: Number(prodPrice),
            originalPrice: prodOrigPrice ? Number(prodOrigPrice) : undefined,
            category: prodCategory,
            subCategory: prodSubCategory,
            sizes: sizesArray,
            colors: colorsArray,
            images: [prodImage],
            description: prodDesc,
            stock: Number(prodStock),
          };
        }
        return p;
      });
      syncProductsToStorage(updated);
      setEditingProduct(null);
    } else {
      // Add mode
      const newProduct: Product = {
        id: `custom-p-${Date.now()}`,
        name: prodName,
        price: Number(prodPrice),
        originalPrice: prodOrigPrice ? Number(prodOrigPrice) : undefined,
        category: prodCategory,
        subCategory: prodSubCategory,
        sizes: sizesArray,
        colors: colorsArray,
        images: [prodImage],
        description: prodDesc,
        stock: Number(prodStock),
        rating: 4.5,
        reviewsCount: 0,
        reviews: [],
      };
      syncProductsToStorage([newProduct, ...productsList]);
    }

    // Reset Form
    setProdName("");
    setProdPrice("");
    setProdOrigPrice("");
    setProdSubCategory("");
    setProdSizes("S, M, L, XL");
    setProdColors("Royal Maroon, Soft Gold, Elegant Black");
    setProdImage("");
    setProdDesc("");
    setProdStock("10");
  };

  const handleEditClick = (product: Product) => {
    setEditingProduct(product);
    setProdName(product.name);
    setProdPrice(product.price.toString());
    setProdOrigPrice(product.originalPrice ? product.originalPrice.toString() : "");
    setProdCategory(product.category);
    setProdSubCategory(product.subCategory);
    setProdSizes(product.sizes.join(", "));
    setProdColors(product.colors.map((c) => c.name).join(", "));
    setProdImage(product.images[0]);
    setProdDesc(product.description);
    setProdStock(product.stock.toString());
  };

  const handleDeleteProduct = (productId: string) => {
    const confirmed = window.confirm("Are you sure you want to delete this product from the inventory?");
    if (confirmed) {
      const updated = productsList.filter((p) => p.id !== productId);
      syncProductsToStorage(updated);
    }
  };

  return (
    <div className="bg-beige-50/10 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Header */}
        <div className="border-b border-beige-200/40 pb-6 mb-8 text-left">
          <h1 className="font-serif text-3xl font-bold tracking-wide text-gray-900">
            Brand Admin Workspace
          </h1>
          <p className="text-xs text-gray-500 mt-1">Manage catalog details, orders logistics, and view store performance.</p>
        </div>

        {/* Dashboard Tabs Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Side Navbar */}
          <nav className="lg:col-span-1 bg-white p-5 rounded-lg border border-beige-200/30 flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible shrink-0 text-left">
            {[
              { id: "dashboard", label: "Analytics", icon: <LayoutDashboard className="h-4.5 w-4.5" /> },
              { id: "products", label: "Catalog CRUD", icon: <PackageOpen className="h-4.5 w-4.5" /> },
              { id: "orders", label: `Orders (${orders.length})`, icon: <ShoppingCart className="h-4.5 w-4.5" /> },
              { id: "customers", label: `Client List (${uniqueCustomers})`, icon: <Users className="h-4.5 w-4.5" /> },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 py-2.5 px-4 rounded text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap lg:whitespace-normal ${
                  activeTab === tab.id
                    ? "bg-maroon-900 text-white"
                    : "text-gray-650 hover:bg-beige-50"
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </nav>

          {/* Main workspace */}
          <div className="lg:col-span-3 text-left">
            
            {/* 1. Dashboard Tab */}
            {activeTab === "dashboard" && (
              <div className="space-y-8">
                {/* Metrics cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    { label: "Total Gross Revenues", value: `₹${totalRevenue.toLocaleString("en-IN")}`, icon: <DollarSign className="w-5 h-5 text-emerald-600" />, desc: "Sales billing sum" },
                    { label: "Client Invoices Placed", value: totalOrdersCount, icon: <ShoppingCart className="w-5 h-5 text-gold-600" />, desc: "In-store checkouts" },
                    { label: "Average Order Value", value: `₹${averageOrderValue.toLocaleString("en-IN")}`, icon: <TrendingUp className="w-5 h-5 text-maroon-900" />, desc: "AOV performance" },
                    { label: "Registered Buyers", value: uniqueCustomers, icon: <Users className="w-5 h-5 text-gray-650" />, desc: "Unique shopper emails" },
                  ].map((metric, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-lg border border-beige-200/30 shadow-xs space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase text-gray-500 tracking-wider">{metric.label}</span>
                        {metric.icon}
                      </div>
                      <div className="text-2xl font-extrabold text-gray-900">{metric.value}</div>
                      <p className="text-[9px] text-gray-400 font-semibold">{metric.desc}</p>
                    </div>
                  ))}
                </div>

                {/* Graph chart placeholder */}
                <div className="bg-white p-6 sm:p-8 rounded-lg border border-beige-200/30">
                  <h3 className="font-serif text-base font-bold text-gray-900 mb-6 uppercase tracking-wider">
                    Sales Progression Summary
                  </h3>
                  
                  {orders.length === 0 ? (
                    <p className="text-sm text-gray-400 italic">No checkout orders placed yet. Graph reports are empty.</p>
                  ) : (
                    <div className="space-y-4">
                      {/* Bar graph simulated */}
                      <div className="flex items-end h-40 gap-4 border-b border-beige-100 pb-2">
                        {orders.slice(0, 7).reverse().map((o, idx) => {
                          const maxAmt = Math.max(...orders.map((x) => x.pricing.total));
                          const percent = Math.max(15, Math.round((o.pricing.total / maxAmt) * 100));
                          return (
                            <div key={idx} className="flex-1 flex flex-col items-center gap-1 group">
                              <span className="text-[9px] font-bold text-maroon-900 opacity-0 group-hover:opacity-100 transition-opacity">₹{o.pricing.total}</span>
                              <div
                                style={{ height: `${percent}%` }}
                                className="w-full bg-maroon-900 hover:bg-gold-500 transition-all rounded-t-xs"
                              />
                              <span className="text-[8px] text-gray-400 truncate w-full text-center font-mono">{o.orderId}</span>
                            </div>
                          );
                        })}
                      </div>
                      <p className="text-[10px] text-gray-400 font-semibold text-center mt-2">Displaying recent checkout totals. Hover to reveal values.</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* 2. Products Catalog Tab */}
            {activeTab === "products" && (
              <div className="space-y-8">
                {/* Form to Add/Edit */}
                <div className="bg-white p-6 sm:p-8 rounded-lg border border-beige-200/30">
                  <h3 className="font-serif text-base font-bold text-gray-900 border-b pb-3 mb-6 uppercase tracking-wider flex items-center gap-2">
                    <Plus className="w-5 h-5 text-gold-650" />
                    {editingProduct ? "Edit Product Details" : "Add New Garment to Catalog"}
                  </h3>

                  <form onSubmit={handleProductSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold uppercase text-gray-750 mb-1.5">Garment Title</label>
                      <input
                        type="text"
                        required
                        value={prodName}
                        onChange={(e) => setProdName(e.target.value)}
                        placeholder="e.g. Royal Silk Sherwani"
                        className="w-full border border-beige-200 rounded p-2 text-sm bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-gray-750 mb-1.5">Price in ₹</label>
                      <input
                        type="number"
                        required
                        value={prodPrice}
                        onChange={(e) => setProdPrice(e.target.value)}
                        placeholder="e.g. 15999"
                        className="w-full border border-beige-200 rounded p-2 text-sm bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-gray-755 mb-1.5">Original Price (optional)</label>
                      <input
                        type="number"
                        value={prodOrigPrice}
                        onChange={(e) => setProdOrigPrice(e.target.value)}
                        placeholder="e.g. 21999"
                        className="w-full border border-beige-200 rounded p-2 text-sm bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-gray-750 mb-1.5">Department</label>
                      <select
                        value={prodCategory}
                        onChange={(e) => setProdCategory(e.target.value as any)}
                        className="w-full border border-beige-200 rounded p-2 text-sm bg-white"
                      >
                        <option value="men">Men's wear</option>
                        <option value="women">Women's wear</option>
                        <option value="kids">Kids' wear</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-gray-750 mb-1.5">Garment Style Sub-Category</label>
                      <input
                        type="text"
                        required
                        value={prodSubCategory}
                        onChange={(e) => setProdSubCategory(e.target.value)}
                        placeholder="e.g. Sherwani, Kurta, Lehenga"
                        className="w-full border border-beige-200 rounded p-2 text-sm bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-gray-750 mb-1.5">Sizes (comma separated)</label>
                      <input
                        type="text"
                        required
                        value={prodSizes}
                        onChange={(e) => setProdSizes(e.target.value)}
                        placeholder="e.g. S, M, L, XL"
                        className="w-full border border-beige-200 rounded p-2 text-sm bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-gray-750 mb-1.5">Colors (comma separated)</label>
                      <input
                        type="text"
                        required
                        value={prodColors}
                        onChange={(e) => setProdColors(e.target.value)}
                        placeholder="e.g. Royal Maroon, Blush Pink"
                        className="w-full border border-beige-200 rounded p-2 text-sm bg-white"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold uppercase text-gray-750 mb-1.5">Unsplash Image URL</label>
                      <input
                        type="text"
                        required
                        value={prodImage}
                        onChange={(e) => setProdImage(e.target.value)}
                        placeholder="https://images.unsplash.com/..."
                        className="w-full border border-beige-200 rounded p-2 text-sm bg-white"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold uppercase text-gray-755 mb-1.5">Stock Quantity</label>
                      <input
                        type="number"
                        required
                        value={prodStock}
                        onChange={(e) => setProdStock(e.target.value)}
                        className="w-full border border-beige-200 rounded p-2 text-sm bg-white"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold uppercase text-gray-750 mb-1.5">Description text</label>
                      <textarea
                        rows={3}
                        value={prodDesc}
                        onChange={(e) => setProdDesc(e.target.value)}
                        placeholder="Details about craftsmanship, embroidery work..."
                        className="w-full border border-beige-200 rounded p-2 text-sm bg-white outline-none focus:border-gold-500"
                      />
                    </div>

                    <div className="sm:col-span-2 flex gap-2 justify-end pt-4">
                      {editingProduct && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingProduct(null);
                            setProdName("");
                            setProdPrice("");
                            setProdOrigPrice("");
                            setProdSubCategory("");
                            setProdImage("");
                            setProdDesc("");
                          }}
                          className="px-4 py-2 border border-gray-200 text-gray-650 rounded text-xs font-bold uppercase tracking-wider"
                        >
                          Cancel Edit
                        </button>
                      )}
                      <button
                        type="submit"
                        className="px-6 py-2 bg-maroon-900 hover:bg-maroon-950 text-white rounded text-xs font-bold uppercase tracking-wider"
                      >
                        {editingProduct ? "Update Product" : "Publish Product"}
                      </button>
                    </div>
                  </form>
                </div>

                {/* Products Grid list */}
                <div className="bg-white p-6 sm:p-8 rounded-lg border border-beige-200/30">
                  <h3 className="font-serif text-base font-bold text-gray-900 border-b pb-3 mb-6 uppercase tracking-wider">
                    Published Catalog Listings ({productsList.length} items)
                  </h3>

                  <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
                    {productsList.map((product) => (
                      <div key={product.id} className="flex gap-4 items-center justify-between border-b pb-3 border-beige-100">
                        <div className="flex gap-4 items-center min-w-0">
                          <div className="relative w-12 h-16 rounded overflow-hidden bg-beige-50 shrink-0">
                            <img src={product.images[0]} alt="" className="object-cover object-top h-full w-full" />
                          </div>
                          <div className="text-left min-w-0">
                            <h4 className="text-xs font-bold text-gray-900 truncate">{product.name}</h4>
                            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block mt-0.5">
                              {product.category} • {product.subCategory} • ₹{product.price.toLocaleString("en-IN")}
                            </span>
                          </div>
                        </div>

                        <div className="flex gap-2 shrink-0">
                          <button
                            onClick={() => handleEditClick(product)}
                            className="p-1.5 text-gray-400 hover:text-gold-600"
                            title="Edit Listing"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(product.id)}
                            className="p-1.5 text-gray-400 hover:text-red-500"
                            title="Delete Listing"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 3. Orders Management Tab */}
            {activeTab === "orders" && (
              <div className="bg-white p-6 sm:p-8 rounded-lg border border-beige-200/30">
                <h3 className="font-serif text-base font-bold text-gray-900 border-b pb-3 mb-6 uppercase tracking-wider">
                  Client Transactions Manager ({orders.length} orders)
                </h3>

                {orders.length === 0 ? (
                  <p className="text-sm text-gray-400 italic">No checkout orders placed yet. Waiting for clients checkout...</p>
                ) : (
                  <div className="space-y-6">
                    {orders.map((o) => (
                      <div key={o.orderId} className="border border-beige-200/60 rounded p-4 sm:p-6 space-y-4">
                        {/* Header metadata */}
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-beige-100 pb-3 gap-2">
                          <div>
                            <span className="text-xs font-bold text-maroon-900">{o.orderId}</span>
                            <span className="text-[10px] text-gray-400 block mt-0.5">{o.date}</span>
                          </div>

                          {/* Status dropdown controller */}
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Shipment:</span>
                            <select
                              value={o.delivery.status}
                              onChange={(e) => handleUpdateOrderStatus(o.orderId, e.target.value)}
                              className="border border-beige-200 rounded px-2.5 py-1 text-xs font-bold text-gray-700 bg-white"
                            >
                              <option value="ORDERED">Ordered</option>
                              <option value="PROCESSED">Processed</option>
                              <option value="SHIPPED">Shipped</option>
                              <option value="DELIVERED">Delivered</option>
                            </select>
                          </div>
                        </div>

                        {/* Customer details & pricing details */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold text-gray-600">
                          <div>
                            <strong className="text-gray-900 block mb-1">Customer Delivery:</strong>
                            {o.customer.name} ({o.customer.mobile})<br />
                            {o.customer.address}, {o.customer.city}, {o.customer.state} - {o.customer.pincode}
                          </div>
                          <div className="sm:text-right">
                            <strong className="text-gray-900 block mb-1">Payment Method:</strong>
                            Instrument: <span className="uppercase text-gray-900">{o.payment.method}</span> ({o.payment.status})<br />
                            Transaction Amount: <span className="text-maroon-900 font-extrabold text-sm block mt-1">₹{o.pricing.total.toLocaleString("en-IN")}</span>
                          </div>
                        </div>

                        {/* Package inclusion details */}
                        <div className="bg-beige-50/20 border border-beige-100 p-3.5 rounded space-y-3">
                          {o.items.map((item: any, i: number) => (
                            <div key={i} className="flex gap-4 items-center text-xs font-semibold">
                              <img src={item.image} alt="" className="w-8 h-10 object-cover object-top border" />
                              <div className="flex-1 truncate">
                                {item.name} ({item.size} / {item.color}) x {item.quantity}
                              </div>
                              <span className="text-maroon-950 font-bold">₹{(item.price * item.quantity).toLocaleString("en-IN")}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 4. Customer registry Tab */}
            {activeTab === "customers" && (
              <div className="bg-white p-6 sm:p-8 rounded-lg border border-beige-200/30">
                <h3 className="font-serif text-base font-bold text-gray-900 border-b pb-3 mb-6 uppercase tracking-wider">
                  Registered Premium Buyers Registry
                </h3>

                {orders.length === 0 ? (
                  <p className="text-sm text-gray-400 italic">No buyer registry found. Registry compiles upon client checkout.</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left border-collapse">
                      <thead>
                        <tr className="border-b border-beige-200 text-gray-400 uppercase tracking-widest font-bold">
                          <th className="py-3 px-4">Client Name</th>
                          <th className="py-3 px-4">Contact Detail</th>
                          <th className="py-3 px-4">Delivery Hub</th>
                          <th className="py-3 px-4 text-right">Gross Billing Value</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orders.map((o, index) => (
                          <tr key={index} className="border-b border-beige-100 hover:bg-beige-50/20 text-gray-700 font-semibold">
                            <td className="py-3 px-4 font-serif font-bold text-gray-900">{o.customer.name}</td>
                            <td className="py-3 px-4">
                              {o.customer.email}<br />
                              <span className="text-[10px] text-gray-450">{o.customer.mobile}</span>
                            </td>
                            <td className="py-3 px-4">
                              {o.customer.city}, {o.customer.state}<br />
                              <span className="text-[10px] text-gray-450">{o.customer.pincode}</span>
                            </td>
                            <td className="py-3 px-4 text-right text-maroon-900 font-extrabold">₹{o.pricing.total.toLocaleString("en-IN")}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
