import Link from "next/link";
import ProductCard from "./ProductCard";
import { bestSellers } from "@/data/menu";

export default function BestSellers() {
  return (
    <section
      id="best-sellers"
      className="py-20 md:py-24 px-6 md:px-10 bg-[#0e0e11] border-t border-white/[0.06]"
    >
      <div className="max-w-[1280px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-medium text-yellow-400 tracking-wide mb-2">
              Guest Favorites
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-stone-100 tracking-tight">
              The Best Sellers
            </h2>
          </div>
          <Link
            href="/menu"
            className="text-sm font-medium text-stone-300 hover:text-yellow-400 transition-colors underline underline-offset-4 decoration-white/20 hover:decoration-yellow-500 whitespace-nowrap"
          >
            See full menu
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.map((item) => (
            <ProductCard key={item.name} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}