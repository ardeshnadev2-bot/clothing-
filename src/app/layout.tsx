import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Indian Vogue | Premium Indian Fashion & Couture",
  description: "Discover the finest luxury ethnic clothing, designer sarees, wedding sherwanis, and lehengas. Experience a royal shopping catalog at Indian Vogue.",
  keywords: "Indian fashion, wedding wear, ethnic wear, designer sarees, silk sarees, kurtas, lehengas, sherwani, Indian Vogue",
};

export default function RootLayout({
  children,
  modal,
}: Readonly<{
  children: React.ReactNode;
  modal?: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-beige-50/20 text-gray-900 font-sans selection:bg-maroon-100 selection:text-maroon-900">
        <CartProvider>
          <Navbar />
          <main className="flex-1 flex flex-col">{children}</main>
          {modal}
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
