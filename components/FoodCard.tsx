"use client";
import { useState } from "react";
import { ShoppingBag, Check } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { MenuItem, formatPrice } from "@/data/menu";
import SafeImage from "./SafeImage";

export default function FoodCard({ item }: { item: MenuItem }) {
  const { addToCart } = useCart();
  const hasSizes = Boolean(item.sizes && item.sizes.length > 0);
  const [selectedSize, setSelectedSize] = useState(
    hasSizes && item.sizes ? item.sizes[0] : null
  );
  const [isAdded, setIsAdded] = useState(false);

  const activePrice = selectedSize ? selectedSize.price : item.price;

  const handleAddToCart = () => {
    addToCart(item, selectedSize);
    setIsAdded(true);
    window.setTimeout(() => setIsAdded(false), 1200);
  };

  return (
    <article className="group flex flex-col h-full rounded-2xl bg-[#131316] border border-white/[0.08] overflow-hidden hover:border-yellow-500/35 transition-all duration-300 hover:-translate-y-0.5">
      {/* Image */}
      <div className="aspect-[4/3] w-full overflow-hidden bg-[#1a1a1f] shrink-0">
        <SafeImage
          src={item.img}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-start justify-between gap-3 mb-1.5">
          <h3 className="font-display text-base md:text-lg font-semibold text-stone-100 leading-snug">
            {item.name}
          </h3>
          <span className="font-display text-base font-bold text-yellow-400 tabular-nums shrink-0">
            {formatPrice(activePrice)}
          </span>
        </div>

        <p className="text-xs sm:text-sm text-stone-400 leading-relaxed mb-4 flex-1">
          {item.desc}
        </p>

        {/* Inline Size Selector (no overlapping dropdown) */}
        {hasSizes && item.sizes && (
          <div className="mb-4">
            <div
              role="group"
              aria-label={`Select size for ${item.name}`}
              className="grid gap-1.5 p-1 rounded-lg bg-[#0d0d10] border border-white/[0.06]"
              style={{
                gridTemplateColumns: `repeat(${Math.min(item.sizes.length, 3)}, minmax(0, 1fr))`,
              }}
            >
              {item.sizes.map((size) => {
                const isSelected = selectedSize?.label === size.label;
                return (
                  <button
                    key={size.label}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`py-1.5 px-2 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap truncate ${
                      isSelected
                        ? "bg-yellow-500 text-stone-950 font-semibold"
                        : "text-stone-400 hover:text-stone-100 hover:bg-white/[0.04]"
                    }`}
                  >
                    {size.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Primary Add Button */}
        <button
          type="button"
          onClick={handleAddToCart}
          className={`mt-auto w-full h-11 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer ${
            isAdded
              ? "bg-emerald-600 text-white"
              : "bg-yellow-500 text-stone-950 hover:bg-yellow-400"
          }`}
        >
          {isAdded ? (
            <>
              <Check size={16} strokeWidth={2.5} />
              Added to Cart
            </>
          ) : (
            <>
              <ShoppingBag size={16} strokeWidth={2.2} />
              Add to Cart
            </>
          )}
        </button>
      </div>
    </article>
  );
}