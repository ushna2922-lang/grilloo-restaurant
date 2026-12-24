"use client";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Menu, X, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import CartDrawer from "./CartDrawer";
import { useCart } from "@/context/CartContext";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Menu", href: "/menu" },
  { name: "Contact", href: "/contact" },
  { name: "Cart", href: "/cart" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalItems, isCartOpen, openCart, closeCart, lastAdded } = useCart();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        closeCart();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeCart]);

  useEffect(() => {
    if (mobileMenuOpen || isCartOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen, isCartOpen]);

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 h-20 bg-[#0a0a0b]/90 backdrop-blur-md border-b border-white/[0.08]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 h-full flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <Link
            href="/"
            className="font-display text-2xl md:text-[26px] font-extrabold tracking-tight text-stone-100 whitespace-nowrap shrink-0"
          >
            <span className="text-red-500">G</span>rilloo
          </Link>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8"
          >
            {navLinks.map((link) => {
              const isActive =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? "text-stone-100"
                      : "text-stone-400 hover:text-stone-100"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-line"
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-yellow-500"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action (Cart Drawer) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={openCart}
              aria-label={`Open cart, ${totalItems} items`}
              className="relative inline-flex items-center gap-2.5 h-10 px-4 rounded-lg bg-yellow-500 text-stone-950 font-semibold text-sm hover:bg-yellow-400 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <ShoppingBag size={16} strokeWidth={2.2} />
              <span className="hidden sm:inline">Order</span>
              <span
                className={`inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded text-xs font-bold tabular-nums ${
                  totalItems > 0
                    ? "bg-stone-950 text-yellow-400"
                    : "bg-stone-950/15 text-stone-950"
                }`}
              >
                {totalItems}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/10 text-stone-200 hover:border-yellow-500/60 hover:text-yellow-400 transition-colors cursor-pointer"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Subtle Added-to-Cart Toast */}
      <AnimatePresence>
        {lastAdded && !isCartOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.22 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[90] w-[calc(100%-2rem)] max-w-sm"
          >
            <div className="flex items-center justify-between gap-4 px-4 py-3 rounded-xl bg-[#18181c] border border-white/10 shadow-2xl">
              <div className="flex items-center gap-2.5 min-w-0">
                <CheckCircle2 size={18} className="text-emerald-400 shrink-0" />
                <p className="text-sm text-stone-100 truncate">
                  Added <span className="font-semibold">{lastAdded}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={openCart}
                className="text-xs font-semibold text-yellow-400 hover:text-yellow-300 whitespace-nowrap shrink-0 cursor-pointer"
              >
                View Cart
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] bg-[#0a0a0b]/98 backdrop-blur-md flex flex-col p-6 md:hidden"
          >
            <div className="flex items-center justify-between h-12 mb-10">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="font-display text-2xl font-extrabold tracking-tight text-stone-100"
              >
                <span className="text-red-500">G</span>rilloo
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="w-11 h-11 rounded-lg border border-white/15 flex items-center justify-center text-stone-200 hover:border-yellow-500/60 hover:text-yellow-400 transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            <nav className="flex flex-col divide-y divide-white/[0.08]">
              {navLinks.map((link, i) => {
                const isActive =
                  link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                return (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.22 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center justify-between py-5 text-2xl font-display font-semibold transition-colors ${
                        isActive ? "text-yellow-400" : "text-stone-100 hover:text-yellow-400"
                      }`}
                    >
                      <span>{link.name}</span>
                      {link.href === "/cart" && totalItems > 0 && (
                        <span className="text-sm font-sans tabular-nums text-stone-400">
                          {totalItems} {totalItems === 1 ? "item" : "items"}
                        </span>
                      )}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="mt-auto pt-8 border-t border-white/[0.08]">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openCart();
                }}
                className="w-full h-12 rounded-xl bg-yellow-500 text-stone-950 font-semibold text-sm flex items-center justify-center gap-2 hover:bg-yellow-400 transition-colors cursor-pointer"
              >
                <ShoppingBag size={18} />
                Open Cart ({totalItems})
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Slide-over Cart Drawer */}
      <AnimatePresence>{isCartOpen && <CartDrawer onClose={closeCart} />}</AnimatePresence>
    </>
  );
}