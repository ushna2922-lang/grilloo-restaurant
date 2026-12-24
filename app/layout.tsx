import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import { CartProvider } from "@/context/CartContext";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-outfit",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Grilloo — Flame-Grilled Fast Food & Shawarma",
  description:
    "Order freshly grilled zinger burgers, kabab crust pizza, loaded fries, chicken shawarma, and oven-baked wings in Faisalabad. Fast hot delivery right to your door.",
  openGraph: {
    title: "Grilloo — Flame-Grilled Fast Food & Shawarma",
    description:
      "Freshly prepared burgers, pizza, shawarma, wings, and loaded fries delivered hot in Faisalabad.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${jakarta.variable}`}>
      <body className="antialiased bg-[#0a0a0b] text-stone-100 font-sans selection:bg-yellow-500/30 selection:text-yellow-100">
        <CartProvider>
          <Navbar />
          <SmoothScroll>
            <main className="min-h-screen">{children}</main>
            <Footer />
          </SmoothScroll>
        </CartProvider>
      </body>
    </html>
  );
}