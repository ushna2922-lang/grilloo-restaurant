"use client";
import { motion } from "framer-motion";
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { RESTAURANT_INFO, formatPrice, parsePrice } from "@/data/menu";
import SafeImage from "./SafeImage";

export default function CartDrawer({ onClose }: { onClose: () => void }) {
  const { cart, updateQty, removeItem, subtotal, totalItems } = useCart();
  const remainingForFree = Math.max(0, RESTAURANT_INFO.freeDeliveryThreshold - subtotal);
  const deliveryFee =
    cart.length === 0 || subtotal >= RESTAURANT_INFO.freeDeliveryThreshold
      ? 0
      : RESTAURANT_INFO.deliveryFee;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping cart">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
      />

      <motion.aside
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 28, stiffness: 260 }}
        className="relative w-full max-w-[420px] h-full bg-[#111114] border-l border-white/[0.08] flex flex-col shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/[0.08]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag size={19} className="text-yellow-500" />
            <h2 className="font-display text-lg font-bold text-stone-100">
              Your Order
            </h2>
            <span className="text-sm text-stone-400 tabular-nums">
              · {totalItems} {totalItems === 1 ? "item" : "items"}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart drawer"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-stone-400 hover:text-stone-100 hover:bg-white/5 transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Free Delivery Progress */}
        {cart.length > 0 && (
          <div className="px-6 py-3.5 bg-[#16161a] border-b border-white/[0.06]">
            <p className="text-xs text-stone-300 mb-2 tabular-nums">
              {remainingForFree === 0
                ? "You unlocked free delivery on this order."
                : `Add ${formatPrice(remainingForFree)} more for free delivery.`}
            </p>
            <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-yellow-500 transition-all duration-300"
                style={{
                  width: `${Math.min(
                    100,
                    (subtotal / RESTAURANT_INFO.freeDeliveryThreshold) * 100
                  )}%`,
                }}
              />
            </div>
          </div>
        )}

        {/* Items List */}
        <div className="flex-1 overflow-y-auto px-6 py-5 divide-y divide-white/[0.06]">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <div className="w-14 h-14 rounded-full bg-white/[0.04] flex items-center justify-center mb-4">
                <ShoppingBag size={24} className="text-stone-500" />
              </div>
              <h3 className="font-display text-lg font-semibold text-stone-100 mb-2">
                Your cart is empty
              </h3>
              <p className="text-sm text-stone-400 mb-6 max-w-[240px]">
                Explore our burgers, kabab crust pizza, and freshly grilled shawarma.
              </p>
              <Link
                href="/menu"
                onClick={onClose}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-yellow-500 text-stone-950 font-semibold text-sm hover:bg-yellow-400 transition-colors"
              >
                Browse Menu
                <ArrowRight size={16} />
              </Link>
            </div>
          ) : (
            cart.map((item) => {
              const showSize = item.size && item.size !== "Default" && item.size !== "Standard";
              const lineTotal = parsePrice(item.price) * item.qty;

              return (
                <div key={`${item.name}-${item.size}`} className="py-4 first:pt-0 flex gap-4">
                  <SafeImage
                    src={item.img}
                    alt={item.name}
                    className="w-20 h-20 rounded-xl object-cover shrink-0 bg-[#1a1a1f]"
                  />
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-semibold text-sm text-stone-100 leading-snug">
                          {item.name}
                        </h4>
                        <span className="font-semibold text-sm text-stone-100 tabular-nums shrink-0">
                          {formatPrice(lineTotal)}
                        </span>
                      </div>
                      {showSize && (
                        <p className="text-xs text-stone-400 mt-0.5">{item.size}</p>
                      )}
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center rounded-lg border border-white/10 bg-[#18181d]">
                        <button
                          type="button"
                          onClick={() => updateQty(item.name, item.size, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="w-8 h-8 flex items-center justify-center text-stone-300 hover:text-white transition-colors cursor-pointer"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-8 text-center text-xs font-semibold text-stone-100 tabular-nums">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.name, item.size, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="w-8 h-8 flex items-center justify-center text-stone-300 hover:text-white transition-colors cursor-pointer"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(item.name, item.size)}
                        aria-label={`Remove ${item.name}`}
                        className="p-2 text-stone-500 hover:text-red-400 transition-colors cursor-pointer"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Actions */}
        {cart.length > 0 && (
          <div className="px-6 py-5 border-t border-white/[0.08] bg-[#131317] space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-stone-400">
                <span>Subtotal</span>
                <span className="tabular-nums text-stone-200">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-stone-400">
                <span>Delivery</span>
                <span className={`tabular-nums ${deliveryFee === 0 ? "text-emerald-400 font-medium" : "text-stone-200"}`}>
                  {deliveryFee === 0 ? "Free" : formatPrice(deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between items-baseline pt-2.5 mt-2.5 border-t border-white/[0.08]">
                <span className="font-semibold text-stone-100">Total</span>
                <span className="font-display text-xl font-bold text-yellow-400 tabular-nums">
                  {formatPrice(subtotal + deliveryFee)}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <Link
                href="/checkout"
                onClick={onClose}
                className="w-full h-12 rounded-xl bg-yellow-500 text-stone-950 font-semibold text-sm flex items-center justify-center gap-2 hover:bg-yellow-400 transition-colors"
              >
                Proceed to Checkout
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/cart"
                onClick={onClose}
                className="w-full h-11 rounded-xl border border-white/15 text-stone-200 font-medium text-sm flex items-center justify-center hover:border-white/30 hover:bg-white/[0.03] transition-colors"
              >
                View Full Cart
              </Link>
            </div>
          </div>
        )}
      </motion.aside>
    </div>
  );
}