import { Product } from "@/context/CartContext";

export interface Blog {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  author: string;
  readTime: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  comment: string;
  avatar: string;
}

export const PRODUCTS: Product[] = [
  // ================= MEN PRODUCTS (20 Items) =================
  {
    id: "m1",
    name: "Royal Velvet Sherwani Set",
    description: "Exquisite hand-embroidered velvet sherwani in deep royal maroon, perfect for weddings.",
    longDescription: "A masterpiece of Indian craftsmanship, this Royal Velvet Sherwani is adorned with intricate zardozi embroidery. Crafted from premium micro-velvet, it features a bandhgala collar, structured shoulders, and a flared silhouette. The set includes a matching silk churidar pajama and a gold-bordered safa (stole).",
    price: 24999,
    originalPrice: 34999,
    category: "men",
    subCategory: "Sherwani",
    images: ["https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=800&q=80"],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Royal Maroon", class: "bg-[#58111A]", hex: "#58111A" },
      { name: "Elegant Black", class: "bg-[#1A1A1A]", hex: "#1A1A1A" }
    ],
    stock: 5,
    rating: 4.9,
    reviewsCount: 18,
    reviews: [
      { id: "mr1", user: "Vikram Rathore", rating: 5, comment: "Absolutely stunning craftsmanship. Felt like royalty on my wedding day.", date: "2026-05-12" }
    ]
  },
  {
    id: "m2",
    name: "Classic Silk Kurta Pajama",
    description: "Elegant raw silk kurta in mustard gold with a comfortable cotton-silk pajama.",
    longDescription: "An elegant classic for festivals, this raw silk kurta features a clean mandarin collar, side slits, and subtle button placket detailing. Comes with an off-white cotton-silk drawstring pajama.",
    price: 3499,
    originalPrice: 4999,
    category: "men",
    subCategory: "Kurta Pajama",
    images: ["https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=800&q=80"],
    sizes: ["M", "L", "XL", "XXL"],
    colors: [
      { name: "Mustard Gold", class: "bg-[#D4AF37]", hex: "#D4AF37" },
      { name: "Royal Maroon", class: "bg-[#58111A]", hex: "#58111A" }
    ],
    stock: 15,
    rating: 4.5,
    reviewsCount: 32,
    reviews: []
  },
  {
    id: "m3",
    name: "Indo-Western Bandhgala Suit",
    description: "Modern asymmetrical cut bandhgala suit with structural tailoring.",
    longDescription: "A contemporary take on traditional evening wear, this Indo-Western Bandhgala is tailored with a slim silhouette and features an asymmetrical front button line. Made from fine terry-rayon blend fabric.",
    price: 12999,
    originalPrice: 17999,
    category: "men",
    subCategory: "Indo-Western Wear",
    images: ["https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80"],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Elegant Black", class: "bg-[#1A1A1A]", hex: "#1A1A1A" },
      { name: "Navy Blue", class: "bg-[#0E2431]", hex: "#0E2431" }
    ],
    stock: 8,
    rating: 4.7,
    reviewsCount: 24,
    reviews: []
  },
  {
    id: "m4",
    name: "Premium Linen Casual Shirt",
    description: "Breathable 100% linen shirt in pure white, offering relaxed elegance.",
    longDescription: "Elevate your casual wardrobe with this ultra-soft, enzyme-washed linen shirt. Crafted from 100% pure Irish linen. Perfect for casual dates or resort wear.",
    price: 2499,
    originalPrice: 3499,
    category: "men",
    subCategory: "Casual Shirts",
    images: ["https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=800&q=80"],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Premium White", class: "bg-[#FFFFFF] border border-gray-200", hex: "#FFFFFF" },
      { name: "Light Beige", class: "bg-[#F5EFEB]", hex: "#F5EFEB" }
    ],
    stock: 25,
    rating: 4.4,
    reviewsCount: 41,
    reviews: []
  },
  {
    id: "m5",
    name: "Classic Khaki Trousers",
    description: "Slim-fit cotton stretch trousers for everyday smart casual comfort.",
    longDescription: "Crafted from premium long-staple cotton blended with elastane, these chinos offer exceptional comfort and flexibility. Finished with a satin-smooth feel.",
    price: 1999,
    originalPrice: 2799,
    category: "men",
    subCategory: "Trousers",
    images: ["https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=800&q=80"],
    sizes: ["30", "32", "34", "36"],
    colors: [
      { name: "Light Beige", class: "bg-[#F5EFEB]", hex: "#F5EFEB" },
      { name: "Elegant Black", class: "bg-[#1A1A1A]", hex: "#1A1A1A" }
    ],
    stock: 30,
    rating: 4.2,
    reviewsCount: 15,
    reviews: []
  },
  {
    id: "m6",
    name: "Designer Velvet Blazer",
    description: "Deep maroon slim-fit velvet blazer for party wear and cocktail evenings.",
    longDescription: "Make a bold impression with this velvet blazer. Features peak lapels, double vents, and structural shoulder padding. Ideal for high-end parties.",
    price: 7999,
    originalPrice: 10999,
    category: "men",
    subCategory: "Blazers",
    images: ["https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=800&q=80"],
    sizes: ["M", "L", "XL"],
    colors: [
      { name: "Royal Maroon", class: "bg-[#58111A]", hex: "#58111A" },
      { name: "Elegant Black", class: "bg-[#1A1A1A]", hex: "#1A1A1A" }
    ],
    stock: 10,
    rating: 4.6,
    reviewsCount: 9,
    reviews: []
  },
  {
    id: "m7",
    name: "Royal Zardozi Wedding Sherwani",
    description: "Premium ivory silk sherwani featuring dense hand-carved gold zardozi stitching.",
    longDescription: "An exceptional heritage wedding outfit. The ivory silk base is meticulously embroidered with real gold-finished zari threads. Set includes raw-silk churidar and heavily bordered dupatta.",
    price: 28999,
    originalPrice: 39999,
    category: "men",
    subCategory: "Sherwani",
    images: ["https://images.unsplash.com/photo-1593032465175-481ac7f401a0?auto=format&fit=crop&w=800&q=80"],
    sizes: ["M", "L", "XL"],
    colors: [
      { name: "Light Beige", class: "bg-[#F5EFEB]", hex: "#F5EFEB" }
    ],
    stock: 3,
    rating: 5.0,
    reviewsCount: 14,
    reviews: []
  },
  {
    id: "m8",
    name: "Mandarin Collar Casual Kurta",
    description: "Lightweight cotton-linen blend short kurta in sky blue, perfect for daytime events.",
    longDescription: "An easy-going short kurta designed for premium comfort. Features a mandarin collar, rollup sleeves, and button accents. Perfect with chinos or jeans.",
    price: 1899,
    originalPrice: 2499,
    category: "men",
    subCategory: "Kurta",
    images: ["https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=800&q=80"],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Sky Blue", class: "bg-[#B3E5FC]", hex: "#B3E5FC" },
      { name: "Light Beige", class: "bg-[#F5EFEB]", hex: "#F5EFEB" }
    ],
    stock: 20,
    rating: 4.4,
    reviewsCount: 19,
    reviews: []
  },
  {
    id: "m9",
    name: "Classic Knit Polo Shirt",
    description: "Premium pima cotton polo t-shirt with ribbed collars and sleeves.",
    longDescription: "Crafted from double-knit combed pima cotton, this polo shirt offers a soft, structured fit. Features a double button placket and luxury brand crest embroidery.",
    price: 1499,
    originalPrice: 1999,
    category: "men",
    subCategory: "Polo T-Shirts",
    images: ["https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=800&q=80"],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Elegant Black", class: "bg-[#1A1A1A]", hex: "#1A1A1A" },
      { name: "Sky Blue", class: "bg-[#B3E5FC]", hex: "#B3E5FC" }
    ],
    stock: 24,
    rating: 4.3,
    reviewsCount: 30,
    reviews: []
  },
  {
    id: "m10",
    name: "Luxury Indigo Denim Jeans",
    description: "Heavy-grade selvedge denim jeans in deep indigo blue with a tapered fit.",
    longDescription: "Premium selvedge denim engineered for high durability and a tailored silhouette. Features natural fading, signature leather patch, and gold-thread stitching details.",
    price: 2999,
    originalPrice: 4299,
    category: "men",
    subCategory: "Jeans",
    images: ["https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80"],
    sizes: ["30", "32", "34", "36"],
    colors: [
      { name: "Navy Blue", class: "bg-[#0E2431]", hex: "#0E2431" }
    ],
    stock: 16,
    rating: 4.5,
    reviewsCount: 22,
    reviews: []
  },
  {
    id: "m11",
    name: "Embroidered Silk Nehru Jacket",
    description: "Luxury jacquard silk Nehru vest with floral patterns and brass buttons.",
    longDescription: "Layer your ethnic kurtas with this premium silk Nehru jacket. Rich jacquard weaving provides a textured gold finish. Perfect for mehndi and sangeet celebrations.",
    price: 3999,
    originalPrice: 5999,
    category: "men",
    subCategory: "Indo-Western Wear",
    images: ["https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80"],
    sizes: ["M", "L", "XL"],
    colors: [
      { name: "Mustard Gold", class: "bg-[#D4AF37]", hex: "#D4AF37" },
      { name: "Royal Maroon", class: "bg-[#58111A]", hex: "#58111A" }
    ],
    stock: 12,
    rating: 4.8,
    reviewsCount: 11,
    reviews: []
  },
  {
    id: "m12",
    name: "Biker Leather Zip Jacket",
    description: "Premium tanned faux-leather jacket with asymmetrical zippers and quilted pads.",
    longDescription: "Designed for modern style statement, this jacket features premium metallic hardware, side pockets, and a clean wind-resistant collar. Perfect for travel and winter casuals.",
    price: 4999,
    originalPrice: 6999,
    category: "men",
    subCategory: "Jackets",
    images: ["https://images.unsplash.com/photo-1555685812-4b943f1cb0eb?auto=format&fit=crop&w=800&q=80"],
    sizes: ["M", "L", "XL"],
    colors: [
      { name: "Elegant Black", class: "bg-[#1A1A1A]", hex: "#1A1A1A" }
    ],
    stock: 8,
    rating: 4.5,
    reviewsCount: 13,
    reviews: []
  },
  {
    id: "m13",
    name: "Heritage Gold Chronograph Watch",
    description: "Premium gold-toned metallic analogue watch with a sophisticated dial.",
    longDescription: "An elegant chronograph watch designed to complement formal and ethnic Indian outfits. Features a gold-plated stainless steel bezel, date indicator, and scratch-resistant sapphire crystal glass.",
    price: 8999,
    originalPrice: 12999,
    category: "men",
    subCategory: "Watches",
    images: ["https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80"],
    sizes: ["One Size"],
    colors: [
      { name: "Mustard Gold", class: "bg-[#D4AF37]", hex: "#D4AF37" }
    ],
    stock: 12,
    rating: 4.8,
    reviewsCount: 9,
    reviews: []
  },
  {
    id: "m14",
    name: "Handcrafted Leather Mojaris",
    description: "Traditional mojari shoes made from tanned leather with golden thread work.",
    longDescription: "Complete your wedding or festive look with these authentic Mojaris. Handcrafted by artisans in Rajasthan, they feature fine zari embroidery on premium tan leather.",
    price: 1899,
    originalPrice: 2999,
    category: "men",
    subCategory: "Ethnic Mojaris",
    images: ["https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80"],
    sizes: ["7", "8", "9", "10", "11"],
    colors: [
      { name: "Tan Gold", class: "bg-[#b07d4c]", hex: "#b07d4c" }
    ],
    stock: 20,
    rating: 4.6,
    reviewsCount: 14,
    reviews: []
  },
  {
    id: "m15",
    name: "Classic Suede Loafers",
    description: "Premium dark tan suede loafers with cushioned footbeds and rubber drivers.",
    longDescription: "A smart-casual shoe essential. Made from breathable suede leather, featuring hand-stitched detailing, leather lining, and skid-resistant rubber soles.",
    price: 3299,
    originalPrice: 4500,
    category: "men",
    subCategory: "Loafers",
    images: ["https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80"],
    sizes: ["7", "8", "9", "10"],
    colors: [
      { name: "Tan Gold", class: "bg-[#b07d4c]", hex: "#b07d4c" }
    ],
    stock: 15,
    rating: 4.4,
    reviewsCount: 17,
    reviews: []
  },
  {
    id: "m16",
    name: "Designer Suede Sneakers",
    description: "Minimalist low-top sneakers in beige suede with supportive rubber cups.",
    longDescription: "The perfect casual shoe. Built with rich suede paneling, micro-perforations for ventilation, and memory foam insoles for premium daily walking comfort.",
    price: 3899,
    originalPrice: 5499,
    category: "men",
    subCategory: "Sneakers",
    images: ["https://images.unsplash.com/photo-1579338559194-a162d19bf892?auto=format&fit=crop&w=800&q=80"],
    sizes: ["8", "9", "10", "11"],
    colors: [
      { name: "Light Beige", class: "bg-[#F5EFEB]", hex: "#F5EFEB" }
    ],
    stock: 18,
    rating: 4.7,
    reviewsCount: 12,
    reviews: []
  },
  {
    id: "m17",
    name: "Premium Leather Belt & Wallet Set",
    description: "Matching full-grain leather bifold wallet and silver-buckle belt.",
    longDescription: "An elegant accessory gift set. Crafted from oil-tanned top-grain leather. The wallet features 6 card slots, while the belt offers adjustable fit with a brushed steel buckle.",
    price: 1999,
    originalPrice: 2999,
    category: "men",
    subCategory: "Wallets",
    images: ["https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=800&q=80"],
    sizes: ["One Size"],
    colors: [
      { name: "Tan Gold", class: "bg-[#b07d4c]", hex: "#b07d4c" }
    ],
    stock: 25,
    rating: 4.5,
    reviewsCount: 8,
    reviews: []
  },
  {
    id: "m18",
    name: "Royal Oud Luxury Perfume",
    description: "Premium EDP perfume with rich notes of sandalwood, cardamom, and dark oud.",
    longDescription: "A long-lasting majestic fragrance designed for wedding and evening wear. Blends woody oud base notes with fresh spicy layers, projecting a sophisticated masculine sillage.",
    price: 4599,
    originalPrice: 5999,
    category: "men",
    subCategory: "Perfumes",
    images: ["https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=800&q=80"],
    sizes: ["100ml"],
    colors: [
      { name: "Mustard Gold", class: "bg-[#D4AF37]", hex: "#D4AF37" }
    ],
    stock: 14,
    rating: 4.9,
    reviewsCount: 16,
    reviews: []
  },
  {
    id: "m19",
    name: "Gold Plated Cufflinks & Chain",
    description: "Brass-alloy gold polished cufflinks and matching classic links chain.",
    longDescription: "Add detail to your wedding suits and sherwanis. Crafted in high-grade brass with 18k gold polishing. Cufflinks feature reliable toggle closures.",
    price: 2199,
    originalPrice: 2999,
    category: "men",
    subCategory: "Chains",
    images: ["https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80"],
    sizes: ["One Size"],
    colors: [
      { name: "Mustard Gold", class: "bg-[#D4AF37]", hex: "#D4AF37" }
    ],
    stock: 20,
    rating: 4.8,
    reviewsCount: 5,
    reviews: []
  },
  {
    id: "m20",
    name: "Classic Aviator Sunglasses",
    description: "Polarized green-lens aviator sunglasses with gold metallic rims.",
    longDescription: "Complete your summer look. Features UV400 protective polarized lenses, comfortable nose-pads, and lightweight gold-finish frame borders.",
    price: 1799,
    originalPrice: 2499,
    category: "men",
    subCategory: "Sunglasses",
    images: ["https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80"],
    sizes: ["Standard"],
    colors: [
      { name: "Mustard Gold", class: "bg-[#D4AF37]", hex: "#D4AF37" }
    ],
    stock: 30,
    rating: 4.6,
    reviewsCount: 19,
    reviews: []
  },

  // ================= WOMEN PRODUCTS (20 Items) =================
  {
    id: "w1",
    name: "Banarasi Silk Saree",
    description: "Elegant Banarasi silk saree in vermilion red with rich golden zari borders.",
    longDescription: "Woven in Varanasi, this masterfully crafted pure Katan silk saree represents India's rich weaving heritage. Adorned with a dense floral jaal border. Includes blouse piece.",
    price: 18999,
    originalPrice: 25999,
    category: "women",
    subCategory: "Sarees",
    images: ["https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80"],
    sizes: ["Free Size"],
    colors: [
      { name: "Royal Maroon", class: "bg-[#58111A]", hex: "#58111A" },
      { name: "Mustard Gold", class: "bg-[#D4AF37]", hex: "#D4AF37" }
    ],
    stock: 4,
    rating: 5.0,
    reviewsCount: 22,
    reviews: [
      { id: "wr1", user: "Priya Patel", rating: 5, comment: "Simply breathtaking! The silk is heavy and authentic. The zari is exquisite.", date: "2026-04-18" }
    ]
  },
  {
    id: "w2",
    name: "Pastel Mint Lehenga Choli",
    description: "Organza lehenga set with floral digital prints and mirror-work choli.",
    longDescription: "Step into a dream with this Pastel Mint Organza Lehenga. Features a voluminous printed skirt with double can-can lining for a royal flare. The choli is heavily embellished with mirror work.",
    price: 15499,
    originalPrice: 22499,
    category: "women",
    subCategory: "Lehengas",
    images: ["https://images.unsplash.com/photo-1610030469668-93535c17b6b3?auto=format&fit=crop&w=800&q=80"],
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Mint Green", class: "bg-[#D0F2E3]", hex: "#D0F2E3" },
      { name: "Blush Pink", class: "bg-[#FFD1DC]", hex: "#FFD1DC" }
    ],
    stock: 6,
    rating: 4.8,
    reviewsCount: 15,
    reviews: []
  },
  {
    id: "w3",
    name: "Royal Georgette Anarkali Suit",
    description: "Floor-length georgette Anarkali suit with detailed neckline embroidery.",
    longDescription: "A majestic floor-sweeping Anarkali in royal maroon georgette, featuring an intricately embroidered yoke with thread-work and sequin highlights.",
    price: 6499,
    originalPrice: 8999,
    category: "women",
    subCategory: "Anarkali Suits",
    images: ["https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Royal Maroon", class: "bg-[#58111A]", hex: "#58111A" },
      { name: "Elegant Black", class: "bg-[#1A1A1A]", hex: "#1A1A1A" }
    ],
    stock: 12,
    rating: 4.6,
    reviewsCount: 30,
    reviews: []
  },
  {
    id: "w4",
    name: "Jaipur Floral Co-Ord Set",
    description: "Chic cotton co-ord set with a short kurta and comfortable palazzo pants.",
    longDescription: "Bring breezy Jaipur prints into your wardrobe with this casual cotton co-ord set. Wide-legged palazzo trousers with pockets.",
    price: 2899,
    originalPrice: 3999,
    category: "women",
    subCategory: "Co-Ord Sets",
    images: ["https://images.unsplash.com/photo-1608748010899-18f300247112?auto=format&fit=crop&w=800&q=80"],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Ivory Floral", class: "bg-[#FDFBF7]", hex: "#FDFBF7" }
    ],
    stock: 18,
    rating: 4.4,
    reviewsCount: 19,
    reviews: []
  },
  {
    id: "w5",
    name: "Chikankari Hand-Embroidered Kurti",
    description: "Premium georgette kurti with classic white hand-spun shadow embroidery.",
    longDescription: "Made in Lucknow, this georgette kurti features elegant Chikankari embroidery. Super breathable fabric, includes a soft cotton inner lining slip.",
    price: 3299,
    originalPrice: 4500,
    category: "women",
    subCategory: "Kurtis",
    images: ["https://images.unsplash.com/photo-1618244972963-dbee1a7edc95?auto=format&fit=crop&w=800&q=80"],
    sizes: ["M", "L", "XL", "XXL"],
    colors: [
      { name: "Blush Pink", class: "bg-[#FFD1DC]", hex: "#FFD1DC" },
      { name: "Premium White", class: "bg-[#FFFFFF] border", hex: "#FFFFFF" }
    ],
    stock: 14,
    rating: 4.7,
    reviewsCount: 25,
    reviews: []
  },
  {
    id: "w6",
    name: "Kanchipuram Silk Saree",
    description: "Luxury handwoven Kanchipuram silk saree with majestic golden weave patterns.",
    longDescription: "Woven in Tamil Nadu with pure mulberry silk and silver-gold thread zari. Perfect choice for brides and royal family wedding receptions.",
    price: 22999,
    originalPrice: 29999,
    category: "women",
    subCategory: "Silk Sarees",
    images: ["https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80"],
    sizes: ["Free Size"],
    colors: [
      { name: "Mustard Gold", class: "bg-[#D4AF37]", hex: "#D4AF37" },
      { name: "Royal Maroon", class: "bg-[#58111A]", hex: "#58111A" }
    ],
    stock: 3,
    rating: 4.9,
    reviewsCount: 12,
    reviews: []
  },
  {
    id: "w7",
    name: "Embellished Wedding Gown",
    description: "Floor-length georgette wedding gown with flare net overlays and gold sequin borders.",
    longDescription: "Perfect for receptions and cocktails. Features heavy net lining to give structural flare, detailed hand-stitched sequin bodice, and see-through net sleeves.",
    price: 11499,
    originalPrice: 15999,
    category: "women",
    subCategory: "Gowns",
    images: ["https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=800&q=80"],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Blush Pink", class: "bg-[#FFD1DC]", hex: "#FFD1DC" },
      { name: "Elegant Black", class: "bg-[#1A1A1A]", hex: "#1A1A1A" }
    ],
    stock: 7,
    rating: 4.8,
    reviewsCount: 18,
    reviews: []
  },
  {
    id: "w8",
    name: "Silk Palazzo & Kurta Set",
    description: "Elegant Chanderi silk straight kurta matched with gold block-printed palazzo pants.",
    longDescription: "A comfortable, luxury clothing set for home pujas and festivals. The kurta has minor zari work on borders, paired with comfortable elasticated palazzos.",
    price: 4999,
    originalPrice: 6999,
    category: "women",
    subCategory: "Palazzo Sets",
    images: ["https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80"],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Mint Green", class: "bg-[#D0F2E3]", hex: "#D0F2E3" },
      { name: "Light Beige", class: "bg-[#F5EFEB]", hex: "#F5EFEB" }
    ],
    stock: 15,
    rating: 4.5,
    reviewsCount: 16,
    reviews: []
  },
  {
    id: "w9",
    name: "A-Line Western Midi Dress",
    description: "Lightweight georgette floral printed midi dress with ruffled tiers.",
    longDescription: "A breezy western dress with adjustable waist drawstrings, elegant ruffle detailing on the hem, and comfortable full-sleeve cuffs.",
    price: 3499,
    originalPrice: 4599,
    category: "women",
    subCategory: "Western Dresses",
    images: ["https://images.unsplash.com/photo-1589710788373-dca0e93b5cc3?auto=format&fit=crop&w=800&q=80"],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Ivory Floral", class: "bg-[#FDFBF7]", hex: "#FDFBF7" }
    ],
    stock: 22,
    rating: 4.3,
    reviewsCount: 31,
    reviews: []
  },
  {
    id: "w10",
    name: "Embellished Silk Potli Bag",
    description: "Stunning silk potli bag with gold beads, pearl handles, and drawstrings.",
    longDescription: "Accessorize your ethnic outfits with this gorgeous drawstring potli bag. Handcrafted on raw silk, it features elaborate hand embroidery, bead tassels, and pearl wrist handles.",
    price: 1499,
    originalPrice: 1999,
    category: "women",
    subCategory: "Handbags",
    images: ["https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80"],
    sizes: ["One Size"],
    colors: [
      { name: "Mustard Gold", class: "bg-[#D4AF37]", hex: "#D4AF37" },
      { name: "Royal Maroon", class: "bg-[#58111A]", hex: "#58111A" }
    ],
    stock: 20,
    rating: 4.7,
    reviewsCount: 11,
    reviews: []
  },
  {
    id: "w11",
    name: "Kundan Chandelier Earrings",
    description: "Heavy gold-plated brass earrings set with Kundan gemstones and pearls.",
    longDescription: "Make a statement with these traditional Kundan earrings. Perfect for weddings, these earrings feature high-grade synthetic gemstones laid in brass alloy with fine gold polishing.",
    price: 2499,
    originalPrice: 3999,
    category: "women",
    subCategory: "Earrings",
    images: ["https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80"],
    sizes: ["One Size"],
    colors: [
      { name: "Gold Kundan", class: "bg-[#ecc967]", hex: "#ecc967" }
    ],
    stock: 15,
    rating: 4.9,
    reviewsCount: 8,
    reviews: []
  },
  {
    id: "w12",
    name: "Royal Kundan Choker Necklace Set",
    description: "Exquisite choker set encrusted with emerald green beads, raw Kundan, and pearl strings.",
    longDescription: "Complete bridal wear. Features a flexible choker band with adjustable cord string and matching drop earrings. Plated in 22k gold micro polish.",
    price: 8499,
    originalPrice: 11999,
    category: "women",
    subCategory: "Necklaces",
    images: ["https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80"],
    sizes: ["One Size"],
    colors: [
      { name: "Gold Kundan", class: "bg-[#ecc967]", hex: "#ecc967" }
    ],
    stock: 8,
    rating: 5.0,
    reviewsCount: 16,
    reviews: []
  },
  {
    id: "w13",
    name: "Traditional Temple Bangles Set",
    description: "Set of 4 gold-plated antique temple jewelry bangles with ruby stone accents.",
    longDescription: "Antique finish brass bangles featuring intricate engravings of traditional deities, adorned with red ruby stones. Openable clasp structure.",
    price: 1899,
    originalPrice: 2799,
    category: "women",
    subCategory: "Bangles",
    images: ["https://images.unsplash.com/photo-1576053139778-7e32f2ae3cfd?auto=format&fit=crop&w=800&q=80"],
    sizes: ["2.4", "2.6", "2.8"],
    colors: [
      { name: "Mustard Gold", class: "bg-[#D4AF37]", hex: "#D4AF37" }
    ],
    stock: 16,
    rating: 4.6,
    reviewsCount: 14,
    reviews: []
  },
  {
    id: "w14",
    name: "Rose Gold Chronograph Watch",
    description: "Luxury analogue metal watch with a mother-of-pearl dial and diamond studs.",
    longDescription: "A designer watch featuring a rose gold chain, date dial, scratch-resistant glass, and quartz movement. Splash resistant up to 30m.",
    price: 6999,
    originalPrice: 9999,
    category: "women",
    subCategory: "Watches",
    images: ["https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=800&q=80"],
    sizes: ["One Size"],
    colors: [
      { name: "Mustard Gold", class: "bg-[#D4AF37]", hex: "#D4AF37" }
    ],
    stock: 10,
    rating: 4.8,
    reviewsCount: 11,
    reviews: []
  },
  {
    id: "w15",
    name: "Velvet Bridal Heels",
    description: "Stunning maroon velvet block heels with gold-thread floral embroidery.",
    longDescription: "Elevate your lehenga and saree look. Designed with a supportive 3-inch block heel, anti-slip sole, and soft memory foam insole cushioning.",
    price: 3499,
    originalPrice: 4999,
    category: "women",
    subCategory: "Heels",
    images: ["https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80"],
    sizes: ["5", "6", "7", "8"],
    colors: [
      { name: "Royal Maroon", class: "bg-[#58111A]", hex: "#58111A" }
    ],
    stock: 12,
    rating: 4.5,
    reviewsCount: 20,
    reviews: []
  },
  {
    id: "w16",
    name: "Embellished Flat Sandals",
    description: "Traditional Kolhapuri-style flats with colorful beads and leather cords.",
    longDescription: "Everyday festive wear. Made of genuine soft leather that molds to your feet, featuring handcrafted bead patterns and single toe loop design.",
    price: 1599,
    originalPrice: 2299,
    category: "women",
    subCategory: "Flats",
    images: ["https://images.unsplash.com/photo-1605763240000-7e93b172d754?auto=format&fit=crop&w=800&q=80"],
    sizes: ["5", "6", "7", "8"],
    colors: [
      { name: "Tan Gold", class: "bg-[#b07d4c]", hex: "#b07d4c" }
    ],
    stock: 25,
    rating: 4.4,
    reviewsCount: 18,
    reviews: []
  },
  {
    id: "w17",
    name: "Makeup Brush & Palette Set",
    description: "Professional cosmetics kit containing 12 makeup brushes and nude eyeshadow palette.",
    longDescription: "Features premium synthetic fiber bristles that are soft on skin, and a highly pigmented 12-shade metallic and matte eyeshadow compilation.",
    price: 2199,
    originalPrice: 2999,
    category: "women",
    subCategory: "Makeup Essentials",
    images: ["https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80"],
    sizes: ["One Size"],
    colors: [
      { name: "Blush Pink", class: "bg-[#FFD1DC]", hex: "#FFD1DC" }
    ],
    stock: 30,
    rating: 4.7,
    reviewsCount: 9,
    reviews: []
  },
  {
    id: "w18",
    name: "Gold Bridal Ring",
    description: "Adjustable 22k gold plated brass ring set with a large red ruby gemstone.",
    longDescription: "Stunning traditional statement ring. The ruby is surrounded by tiny Kundan stones, fitted with an adjustable ring band to fit any size.",
    price: 1899,
    originalPrice: 2499,
    category: "women",
    subCategory: "Rings",
    images: ["https://images.unsplash.com/photo-1576053139778-7e32f2ae3cfd?auto=format&fit=crop&w=800&q=80"],
    sizes: ["Adjustable"],
    colors: [
      { name: "Mustard Gold", class: "bg-[#D4AF37]", hex: "#D4AF37" }
    ],
    stock: 15,
    rating: 4.8,
    reviewsCount: 10,
    reviews: []
  },
  {
    id: "w19",
    name: "Cat-Eye Oversized Sunglasses",
    description: "Tinted designer sunglasses with thick tortoiseshell acetate frames.",
    longDescription: "Complete your summer look. Thick, durable frame with premium scratch-resistant lenses offering full protection against UV rays.",
    price: 1999,
    originalPrice: 2799,
    category: "women",
    subCategory: "Sunglasses",
    images: ["https://images.unsplash.com/photo-1509319117193-57bab727e09d?auto=format&fit=crop&w=800&q=80"],
    sizes: ["Standard"],
    colors: [
      { name: "Elegant Black", class: "bg-[#1A1A1A]", hex: "#1A1A1A" }
    ],
    stock: 20,
    rating: 4.6,
    reviewsCount: 13,
    reviews: []
  },
  {
    id: "w20",
    name: "Designer Floral Silk Lehenga",
    description: "Heavy Banarasi silk lehenga with a matching crop top choli and pink dupatta.",
    longDescription: "Perfect summer wedding choices. Made with pure silk yarns, rich golden weave motifs, and a matching bordered net dupatta. Full can-can included.",
    price: 24999,
    originalPrice: 34999,
    category: "women",
    subCategory: "Wedding Collection",
    images: ["https://images.unsplash.com/photo-1621184455862-c163dfb30e0f?auto=format&fit=crop&w=800&q=80"],
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Mustard Gold", class: "bg-[#D4AF37]", hex: "#D4AF37" },
      { name: "Blush Pink", class: "bg-[#FFD1DC]", hex: "#FFD1DC" }
    ],
    stock: 4,
    rating: 5.0,
    reviewsCount: 15,
    reviews: []
  },

  // ================= KIDS PRODUCTS (20 Items) =================
  {
    id: "k1",
    name: "Boys Silk Kurta Pajama Set",
    description: "Cute raw silk kurta in peach with an adjustable cotton dhoti/pajama.",
    longDescription: "Dress your little prince in style! High neck lining to prevent itching, and an off-white cotton dhoti style pajama with elastic waistband.",
    price: 1899,
    originalPrice: 2499,
    category: "kids",
    subCategory: "Kurta Pajama",
    images: ["https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?auto=format&fit=crop&w=800&q=80"],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
    colors: [
      { name: "Peach Orange", class: "bg-[#FFA07A]", hex: "#FFA07A" },
      { name: "Mustard Gold", class: "bg-[#D4AF37]", hex: "#D4AF37" }
    ],
    stock: 14,
    rating: 4.5,
    reviewsCount: 10,
    reviews: [
      { id: "kr1", user: "Meera Nair", rating: 5, comment: "My son looked adorable. Fabric is so soft.", date: "2026-05-28" }
    ]
  },
  {
    id: "k2",
    name: "Girls Ethnic Lehenga Choli Set",
    description: "Beautiful cotton lehenga choli with traditional tie-dye prints.",
    longDescription: "A festive special cotton lehenga choli for girls. Features bandhani tie-dye prints with patch mirror-work borders.",
    price: 2499,
    originalPrice: 3499,
    category: "kids",
    subCategory: "Lehenga Choli",
    images: ["https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=800&q=80"],
    sizes: ["3-4Y", "5-6Y", "7-8Y", "9-10Y"],
    colors: [
      { name: "Royal Maroon", class: "bg-[#58111A]", hex: "#58111A" },
      { name: "Blush Pink", class: "bg-[#FFD1DC]", hex: "#FFD1DC" }
    ],
    stock: 8,
    rating: 4.8,
    reviewsCount: 12,
    reviews: []
  },
  {
    id: "k3",
    name: "Kids Floral Cotton Frock",
    description: "Breathable summery frock with beautiful rose prints and ribbon bow.",
    longDescription: "A charming frock for girls. Made from premium comb-cotton, features cap sleeves and a sash tie at the back.",
    price: 1299,
    originalPrice: 1799,
    category: "kids",
    subCategory: "Frocks",
    images: ["https://images.unsplash.com/photo-1622296089863-eb7fc530daa8?auto=format&fit=crop&w=800&q=80"],
    sizes: ["2-3Y", "4-5Y", "6-7Y"],
    colors: [
      { name: "Blush Pink", class: "bg-[#FFD1DC]", hex: "#FFD1DC" }
    ],
    stock: 22,
    rating: 4.3,
    reviewsCount: 7,
    reviews: []
  },
  {
    id: "k4",
    name: "Boys Cotton Shirt & Shorts Set",
    description: "Cute casual set featuring a tropical printed shirt and denim-look shorts.",
    longDescription: "A smart-casual outfit perfect for warm days out. Printed linen-cotton blend shirt paired with elasticated shorts.",
    price: 1599,
    originalPrice: 2199,
    category: "kids",
    subCategory: "Shirt & Pant Sets",
    images: ["https://images.unsplash.com/photo-1604649155656-2e8113709f14?auto=format&fit=crop&w=800&q=80"],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
    colors: [
      { name: "Sky Blue", class: "bg-[#B3E5FC]", hex: "#B3E5FC" },
      { name: "Light Beige", class: "bg-[#F5EFEB]", hex: "#F5EFEB" }
    ],
    stock: 18,
    rating: 4.4,
    reviewsCount: 16,
    reviews: []
  },
  {
    id: "k5",
    name: "Boys Royal Wedding Sherwani",
    description: "Miniature wedding sherwani in gold and maroon brocade with white pants.",
    longDescription: "Let your boy shine at wedding receptions. Crafted in soft brocade with inner cotton lining, matched with elastic churidar pants.",
    price: 3499,
    originalPrice: 4999,
    category: "kids",
    subCategory: "Sherwani",
    images: ["https://images.unsplash.com/photo-1513531926349-466f15ec8cc7?auto=format&fit=crop&w=800&q=80"],
    sizes: ["4-5Y", "6-7Y", "8-9Y"],
    colors: [
      { name: "Mustard Gold", class: "bg-[#D4AF37]", hex: "#D4AF37" },
      { name: "Royal Maroon", class: "bg-[#58111A]", hex: "#58111A" }
    ],
    stock: 6,
    rating: 4.9,
    reviewsCount: 15,
    reviews: []
  },
  {
    id: "k6",
    name: "Girls Silk Princess Frock",
    description: "Shining art-silk frock in golden beige with layered net skirt and ribbon sash.",
    longDescription: "Elegant party-wear frock for birthday celebrations. Soft net ruffle skirt, embroidered bodice, and zipper back closure.",
    price: 1899,
    originalPrice: 2500,
    category: "kids",
    subCategory: "Frocks",
    images: ["https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=800&q=80"],
    sizes: ["3-4Y", "5-6Y", "7-8Y"],
    colors: [
      { name: "Light Beige", class: "bg-[#F5EFEB]", hex: "#F5EFEB" }
    ],
    stock: 10,
    rating: 4.5,
    reviewsCount: 11,
    reviews: []
  },
  {
    id: "k7",
    name: "Girls Cotton Kurti & Palazzo Set",
    description: "Printed cotton long kurti paired with comfortable wide-legged palazzos.",
    longDescription: "Soft, skin-friendly daily wear ethnic clothing. Features traditional floral hand-block prints, side slit cuts, and lightweight palazzo pants.",
    price: 1699,
    originalPrice: 2299,
    category: "kids",
    subCategory: "Kurtis",
    images: ["https://images.unsplash.com/photo-1622296089863-eb7fc530daa8?auto=format&fit=crop&w=800&q=80"],
    sizes: ["4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    colors: [
      { name: "Blush Pink", class: "bg-[#FFD1DC]", hex: "#FFD1DC" }
    ],
    stock: 12,
    rating: 4.6,
    reviewsCount: 9,
    reviews: []
  },
  {
    id: "k8",
    name: "Boys Denim Jogger Jeans",
    description: "Soft washed jogger jeans with elasticated leg cuffs and drawstring waist.",
    longDescription: "Play-friendly denim pants built from cotton stretch fabric, featuring 4 pockets and active elastic comfort fit for active boys.",
    price: 1199,
    originalPrice: 1699,
    category: "kids",
    subCategory: "Jeans",
    images: ["https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=80"],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
    colors: [
      { name: "Navy Blue", class: "bg-[#0E2431]", hex: "#0E2431" }
    ],
    stock: 20,
    rating: 4.2,
    reviewsCount: 14,
    reviews: []
  },
  {
    id: "k9",
    name: "Boys Printed Cotton T-Shirt",
    description: "Fun graphic printed t-shirt made of 100% breathable organic cotton.",
    longDescription: "Soft combed cotton t-shirt with crew neck and graphic prints. High color retention, perfect for playtime.",
    price: 699,
    originalPrice: 999,
    category: "kids",
    subCategory: "T-Shirts",
    images: ["https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=800&q=80"],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
    colors: [
      { name: "Sky Blue", class: "bg-[#B3E5FC]", hex: "#B3E5FC" }
    ],
    stock: 35,
    rating: 4.4,
    reviewsCount: 20,
    reviews: []
  },
  {
    id: "k10",
    name: "Girls Lace Party Dress",
    description: "Elegant tulle lace princess dress in soft pink with flared layered skirts.",
    longDescription: "The dream dress for parties. Detailed floral lace bodice, hidden zipper back, and multilayered tulle skirt with cotton lining.",
    price: 2199,
    originalPrice: 2999,
    category: "kids",
    subCategory: "Party Wear Dresses",
    images: ["https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=800&q=80"],
    sizes: ["3-4Y", "5-6Y", "7-8Y", "9-10Y"],
    colors: [
      { name: "Blush Pink", class: "bg-[#FFD1DC]", hex: "#FFD1DC" }
    ],
    stock: 8,
    rating: 4.7,
    reviewsCount: 15,
    reviews: []
  },
  {
    id: "k11",
    name: "Kids Suede Sandals",
    description: "Comfortable flats with double velcro strap fasteners and anti-slip sole.",
    longDescription: "Adjustable daily wear footwear for kids. Made of breathable fabric with lightweight flexible rubber outsoles.",
    price: 999,
    originalPrice: 1499,
    category: "kids",
    subCategory: "Sandals",
    images: ["https://images.unsplash.com/photo-1471286174240-e72e2cf5f22e?auto=format&fit=crop&w=800&q=80"],
    sizes: ["Kids 5", "Kids 6", "Kids 7", "Kids 8"],
    colors: [
      { name: "Tan Gold", class: "bg-[#b07d4c]", hex: "#b07d4c" }
    ],
    stock: 22,
    rating: 4.5,
    reviewsCount: 13,
    reviews: []
  },
  {
    id: "k12",
    name: "Kids Canvas Slip-On Shoes",
    description: "Slip-on canvas shoes with elastic gussets and high-grip rubber cups.",
    longDescription: "Durable daily wear sneakers. Machine washable canvas structure, reinforced toe caps, and soft padded footbeds.",
    price: 1299,
    originalPrice: 1899,
    category: "kids",
    subCategory: "Shoes",
    images: ["https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=800&q=80"],
    sizes: ["Kids 6", "Kids 7", "Kids 8", "Kids 9"],
    colors: [
      { name: "Navy Blue", class: "bg-[#0E2431]", hex: "#0E2431" }
    ],
    stock: 18,
    rating: 4.6,
    reviewsCount: 11,
    reviews: []
  },
  {
    id: "k13",
    name: "Kids Protective Sun Cap",
    description: "Adjustable cotton sun cap featuring cute embroidered cartoon motifs.",
    longDescription: "Keep kids protected under the sun. Made from 100% lightweight organic cotton with broad front brim and adjustable back buckle.",
    price: 499,
    originalPrice: 799,
    category: "kids",
    subCategory: "Caps",
    images: ["https://images.unsplash.com/photo-1533512930330-4ac257c86793?auto=format&fit=crop&w=800&q=80"],
    sizes: ["One Size"],
    colors: [
      { name: "Mustard Gold", class: "bg-[#D4AF37]", hex: "#D4AF37" }
    ],
    stock: 30,
    rating: 4.3,
    reviewsCount: 8,
    reviews: []
  },
  {
    id: "k14",
    name: "Kids Small Backpack",
    description: "Waterproof fabric mini backpack with multiple zipper pockets.",
    longDescription: "Perfect school or travel accessory. Padded back straps to protect shoulders, dual mesh water bottle holders, and fun key ring attachment.",
    price: 999,
    originalPrice: 1499,
    category: "kids",
    subCategory: "Bags",
    images: ["https://images.unsplash.com/photo-1566516171630-bb02627894ed?auto=format&fit=crop&w=800&q=80"],
    sizes: ["One Size"],
    colors: [
      { name: "Sky Blue", class: "bg-[#B3E5FC]", hex: "#B3E5FC" }
    ],
    stock: 15,
    rating: 4.7,
    reviewsCount: 6,
    reviews: []
  },
  {
    id: "k15",
    name: "Kids Digital Smart Watch",
    description: "Comfortable silicone strap digital watch with LED display and alarm settings.",
    longDescription: "Easy-read dial with color-backlight options. Features soft sweatproof silicone band, dual clock display, and date tracking settings.",
    price: 799,
    originalPrice: 1199,
    category: "kids",
    subCategory: "Watches",
    images: ["https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=80"],
    sizes: ["One Size"],
    colors: [
      { name: "Elegant Black", class: "bg-[#1A1A1A]", hex: "#1A1A1A" }
    ],
    stock: 25,
    rating: 4.4,
    reviewsCount: 14,
    reviews: []
  },
  {
    id: "k16",
    name: "Boys Cotton Casual Shorts",
    description: "Multipack of 2 soft cotton chino shorts with elastic tie waistband.",
    longDescription: "Daily summer essentials. Made from double-stitch organic cotton canvas, features 2 side pockets and custom drawstrings.",
    price: 999,
    originalPrice: 1499,
    category: "kids",
    subCategory: "Shorts",
    images: ["https://images.unsplash.com/photo-1604649155656-2e8113709f14?auto=format&fit=crop&w=800&q=80"],
    sizes: ["2-3Y", "4-5Y", "6-7Y"],
    colors: [
      { name: "Light Beige", class: "bg-[#F5EFEB]", hex: "#F5EFEB" }
    ],
    stock: 20,
    rating: 4.3,
    reviewsCount: 12,
    reviews: []
  },
  {
    id: "k17",
    name: "Girls Bandhani Cotton Skirt",
    description: "Flared cotton skirt featuring colorful Rajasthani tie-dye designs.",
    longDescription: "Traditional girls skirt with mirror work border details and elastic drawstrings. Lightweight fabric is highly breathable.",
    price: 1399,
    originalPrice: 1999,
    category: "kids",
    subCategory: "Casual Wear",
    images: ["https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=800&q=80"],
    sizes: ["3-4Y", "5-6Y", "7-8Y"],
    colors: [
      { name: "Blush Pink", class: "bg-[#FFD1DC]", hex: "#FFD1DC" }
    ],
    stock: 14,
    rating: 4.6,
    reviewsCount: 15,
    reviews: []
  },
  {
    id: "k18",
    name: "Girls Cotton Casual Dress",
    description: "Cute everyday floral print sleeveless dress with elastic waist cuts.",
    longDescription: "Summery A-line dress in soft woven cotton, featuring a round neck, button back closures, and a gathered ruffle hem.",
    price: 1199,
    originalPrice: 1699,
    category: "kids",
    subCategory: "Dresses",
    images: ["https://images.unsplash.com/photo-1622296089863-eb7fc530daa8?auto=format&fit=crop&w=800&q=80"],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
    colors: [
      { name: "Ivory Floral", class: "bg-[#FDFBF7]", hex: "#FDFBF7" }
    ],
    stock: 22,
    rating: 4.5,
    reviewsCount: 8,
    reviews: []
  },
  {
    id: "k19",
    name: "Boys Ethnic Nehru Jacket Set",
    description: "Cotton kurta-pajama set paired with a printed linen Nehru vest.",
    longDescription: "An elegant wedding and festival outfit set for boys. Features a solid cotton kurta, white pajama, and a printed Nehru vest jacket.",
    price: 2299,
    originalPrice: 3199,
    category: "kids",
    subCategory: "Ethnic Wear",
    images: ["https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?auto=format&fit=crop&w=800&q=80"],
    sizes: ["3-4Y", "5-6Y", "7-8Y"],
    colors: [
      { name: "Mustard Gold", class: "bg-[#D4AF37]", hex: "#D4AF37" }
    ],
    stock: 10,
    rating: 4.8,
    reviewsCount: 17,
    reviews: []
  },
  {
    id: "k20",
    name: "Girls Lehenga Choli Traditional Wear",
    description: "Elegant silk blend lehenga choli with detailed golden border patterns.",
    longDescription: "Ideal for family weddings. Embroidered top bodice, voluminous flared skirt with net linings, and a sheer pink net dupatta.",
    price: 2799,
    originalPrice: 3899,
    category: "kids",
    subCategory: "Ethnic Wear",
    images: ["https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=800&q=80"],
    sizes: ["3-4Y", "5-6Y", "7-8Y", "9-10Y"],
    colors: [
      { name: "Royal Maroon", class: "bg-[#58111A]", hex: "#58111A" }
    ],
    stock: 8,
    rating: 4.9,
    reviewsCount: 20,
    reviews: []
  }
];

export const BLOGS: Blog[] = [
  {
    id: "b1",
    title: "The Revival of Zardozi: A Royal Embroidery Craft",
    excerpt: "Discover the history, complexity, and current trends of Zardozi metal embroidery in Indian weddings.",
    content: "Zardozi is an ancient Persian art that literally translates to 'sewing with gold'. Brought to India during the Mughal era, it flourished under the patronage of Emperor Akbar. Today, designers are reviving this regal craft on velvet sherwanis and silk sarees, blending centuries-old hand stitches with contemporary silhouettes. Investing in a zardozi outfit is owning a piece of history.",
    image: "https://images.unsplash.com/photo-1593032465175-481ac7f401a0?auto=format&fit=crop&w=800&q=80",
    date: "June 10, 2026",
    author: "Malika Sen",
    readTime: "5 min read"
  },
  {
    id: "b2",
    title: "5 Indian Fashion Styling Tips for the Modern Groom",
    excerpt: "Ditch the boring colors. Read our ultimate guide to styling asymmetrical bandhgalas and wedding accessories.",
    content: "Indian weddings are no longer just about the bride's outfit. Grooms have an array of stylistic choices. From choosing the correct shoulder alignment to styling draped stoles (safas) and selecting leather mojari accents, here are five essential styling tips that will ensure you stand out. The biggest trend this season is pairing deep royal maroon with soft gold watches.",
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80",
    date: "June 14, 2026",
    author: "Kabir Roy",
    readTime: "4 min read"
  },
  {
    id: "b3",
    title: "Decoding Pastel Lehengas for Summer Weddings",
    excerpt: "Why mint greens, blush pinks, and lavenders are ruling the bridal mood boards this summer.",
    content: "Heavy reds will always have a place, but modern brides are pivoting to breezy pastel organzas and net lehengas. They offer visual lightness while retaining the luxurious embellishments. Discover how mint green and blush pink shades match beautifully with Kundan jewellery and dewy makeup looks.",
    image: "https://images.unsplash.com/photo-1610030469668-93535c17b6b3?auto=format&fit=crop&w=800&q=80",
    date: "May 29, 2026",
    author: "Ritu Kapoor",
    readTime: "6 min read"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Devika Roy",
    role: "Fashion Blogger",
    rating: 5,
    comment: "Indian Vogue is my go-to store! The velvet sherwani for my fiancé was of extremely high quality. It fits like a glove and the gold zardozi stitching was perfect.",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&h=120&q=80"
  },
  {
    id: "t2",
    name: "Siddharth Verma",
    role: "Verified Customer",
    rating: 5,
    comment: "The Virtual AI Stylist is incredibly smart. It detected my olive skin tone correctly and suggested a maroon and gold kurta combination that looked fantastic on Diwali!",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80"
  },
  {
    id: "t3",
    name: "Pooja Hegde",
    role: "Loyal Shopper",
    rating: 4.8,
    comment: "The shipping is super fast and checkout is incredibly clean. Best customer service team too, they immediately helped me change my blouse size after order placement.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80"
  }
];
