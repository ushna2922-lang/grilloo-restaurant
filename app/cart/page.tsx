"use client";
import Link from "next/link";
import { Trash2, Plus, Minus, ArrowRight, ArrowLeft, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { RESTAURANT_INFO, formatPrice, parsePrice } from "@/data/menu";
import SafeImage from "@/components/SafeImage";

export default function CartPage() {
  const { cart, updateQty, removeItem, clearCart, subtotal, totalItems } = useCart();
  const remainingForFree = Math.max(0, RESTAURANT_INFO.freeDeliveryThreshold - subtotal);
  const deliveryFee =
    cart.length === 0 || subtotal >= RESTAURANT_INFO.freeDeliveryThreshold
      ? 0
      : RESTAURANT_INFO.deliveryFee;
  const total = subtotal + deliveryFee;

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-stone-100 pt-28 pb-20 px-6 md:px-10">
      <div className="max-w-[1200px] mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-stone-400 hover:text-yellow-400 transition-colors mb-5"
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>

        <div className="flex flex-wrap items-end justify-between gap-4 pb-6 mb-10 border-b border-white/[0.08]">
          <div>
            <p className="text-xs font-medium text-yellow-400 tracking-wide mb-2">
              Order Review
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-stone-100 tracking-tight">
              Your Cart
              {totalItems > 0 && (
                <span className="text-stone-400 font-medium text-2xl ml-3 tabular-nums">
                  ({totalItems})
                </span>
              )}
            </h1>
          </div>

          {cart.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="text-sm text-stone-400 hover:text-red-400 transition-colors cursor-pointer"
            >
              Clear cart
            </button>
          )}
        </div>

        {cart.length === 0 ? (
          <div className="rounded-3xl bg-[#131316] border border-white/[0.08] py-20 px-6 text-center max-w-xl mx-auto">
            <div className="w-16 h-16 rounded-full bg-white/[0.04] flex items-center justify-center mx-auto mb-5">
              <ShoppingBag size={28} className="text-stone-500" />
            </div>
            <h2 className="font-display text-2xl font-semibold text-stone-100 mb-2">
              Your cart is empty
            </h2>
            <p className="text-sm text-stone-400 mb-8 max-w-sm mx-auto">
              Looks like you haven&apos;t added any dishes yet. Check out our burgers, pizzas, wings, and shawarma wraps.
            </p>
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 h-12 px-7 rounded-xl bg-yellow-500 text-stone-950 font-semibold text-sm hover:bg-yellow-400 transition-colors"
            >
              Browse Menu
              <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
            {/* Cart Items */}
            <div className="lg:col-span-2 divide-y divide-white/[0.08] rounded-2xl bg-[#131316] border border-white/[0.08] px-5 sm:px-7">
              {cart.map((item) => {
                const showSize = item.size && item.size !== "Default" && item.size !== "Standard";
                const unitPrice = parsePrice(item.price);
                const lineTotal = unitPrice * item.qty;

                return (
                  <div
                    key={`${item.name}-${item.size}`}
                    className="py-5 flex items-center gap-4 sm:gap-6"
                  >
                    <SafeImage
                      src={item.img}
                      alt={item.name}
                      className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl object-cover shrink-0 bg-[#1a1a1f]"
                    />

                    <div className="flex-1 min-w-0">
                      <h3 className="font-display text-base sm:text-lg font-semibold text-stone-100 truncate">
                        {item.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-stone-400 mt-0.5 tabular-nums">
                        {showSize ? `${item.size} · ` : ""}
                        {formatPrice(unitPrice)} each
                      </p>

                      <div className="flex items-center gap-4 mt-3.5">
                        <div className="inline-flex items-center rounded-lg border border-white/10 bg-[#0d0d10]">
                          <button
                            type="button"
                            onClick={() => updateQty(item.name, item.size, -1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="w-9 h-9 flex items-center justify-center text-stone-300 hover:text-white transition-colors cursor-pointer"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="w-8 text-center text-sm font-semibold text-stone-100 tabular-nums">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQty(item.name, item.size, 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="w-9 h-9 flex items-center justify-center text-stone-300 hover:text-white transition-colors cursor-pointer"
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(item.name, item.size)}
                          className="inline-flex items-center gap-1.5 text-xs text-stone-400 hover:text-red-400 transition-colors cursor-pointer"
                        >
                          <Trash2 size={14} />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <p className="font-display text-base sm:text-lg font-bold text-stone-100 tabular-nums">
                        {formatPrice(lineTotal)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Order Summary */}
            <aside className="lg:col-span-1 lg:sticky lg:top-28 rounded-2xl bg-[#131316] border border-white/[0.08] p-6 sm:p-7">
              <h2 className="font-display text-xl font-semibold text-stone-100 mb-5">
                Order Summary
              </h2>

              <div className="mb-6 pb-5 border-b border-white/[0.08]">
                <p className="text-xs text-stone-300 mb-2 tabular-nums">
                  {remainingForFree === 0
                    ? "Free delivery unlocked for this order."
                    : `Add ${formatPrice(remainingForFree)} more to unlock free delivery.`}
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

              <div className="space-y-3 text-sm mb-6">
                <div className="flex justify-between text-stone-400">
                  <span>Subtotal</span>
                  <span className="text-stone-200 tabular-nums">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-stone-400">
                  <span>Delivery Fee</span>
                  <span className={`tabular-nums ${deliveryFee === 0 ? "text-emerald-400 font-medium" : "text-stone-200"}`}>
                    {deliveryFee === 0 ? "Free" : formatPrice(deliveryFee)}
                  </span>
                </div>
                <div className="pt-4 border-t border-white/[0.08] flex justify-between items-baseline">
                  <span className="font-semibold text-stone-100">Total</span>
                  <span className="font-display text-2xl font-bold text-yellow-400 tabular-nums">
                    {formatPrice(total)}
                  </span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="w-full h-12 rounded-xl bg-yellow-500 text-stone-950 font-semibold text-sm flex items-center justify-center gap-2 hover:bg-yellow-400 transition-colors mb-3"
              >
                Proceed to Checkout
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/menu"
                className="w-full h-11 rounded-xl border border-white/15 text-stone-300 font-medium text-sm flex items-center justify-center hover:border-white/30 hover:text-stone-100 transition-colors"
              >
                Add More Items
              </Link>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}