"use client";
import { useState } from "react";
import { Plus, Check, Star } from "lucide-react";
import { MenuItem, formatPrice } from "@/data/menu";
import { useCart } from "@/context/CartContext";
import SafeImage from "./SafeImage";

export default function ProductCard({ item }: { item: MenuItem }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const defaultSize = item.sizes && item.sizes.length > 0 ? item.sizes[1] || item.sizes[0] : null;
  const displayPrice = defaultSize ? defaultSize.price : item.price;

  const handleAdd = () => {
    addToCart(item, defaultSize);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  };

  return (
    <article className="group flex flex-col rounded-2xl bg-[#131316] border border-white/[0.08] overflow-hidden hover:border-yellow-500/35 transition-all duration-300 hover:-translate-y-1">
      <div className="aspect-[4/3] w-full overflow-hidden bg-[#1a1a1f]">
        <SafeImage
          src={item.img}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-center justify-between gap-2 text-xs text-stone-400 mb-2">
          <span>
            {item.category
              ? item.category.charAt(0) + item.category.slice(1).toLowerCase()
              : "Signature"}
            {item.badge ? ` · ${item.badge}` : ""}
          </span>
          {item.rating && (
            <span className="inline-flex items-center gap-1 text-yellow-400 font-medium tabular-nums shrink-0">
              <Star size={12} fill="currentColor" />
              {item.rating}
            </span>
          )}
        </div>

        <h3 className="font-display text-lg font-semibold text-stone-100 leading-snug mb-1.5">
          {item.name}
        </h3>

        <p className="text-sm text-stone-400 leading-relaxed mb-5 line-clamp-2 flex-1">
          {item.desc}
        </p>

        <div className="flex items-center justify-between gap-3 pt-4 border-t border-white/[0.06] mt-auto">
          <div>
            <span className="font-display text-lg font-bold text-stone-100 tabular-nums">
              {formatPrice(displayPrice)}
            </span>
            {defaultSize && (
              <span className="block text-[11px] text-stone-400">{defaultSize.label}</span>
            )}
          </div>

          <button
            type="button"
            onClick={handleAdd}
            aria-label={`Add ${item.name} to cart`}
            className={`inline-flex items-center gap-1.5 h-10 px-4 rounded-lg text-sm font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap ${
              added
                ? "bg-emerald-600 text-white"
                : "bg-yellow-500 text-stone-950 hover:bg-yellow-400"
            }`}
          >
            {added ? (
              <>
                <Check size={15} strokeWidth={2.5} />
                Added
              </>
            ) : (
              <>
                <Plus size={16} strokeWidth={2.5} />
                Add
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}