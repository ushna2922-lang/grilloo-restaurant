"use client";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SafeImage from "./SafeImage";

const categories = [
  { name: "Burgers", query: "burgers", count: "4 items", img: "/images/hero-burger.jpg" },
  { name: "Pizza", query: "pizza", count: "2 items · 3 sizes", img: "/images/hero-pizza.jpg" },
  {
    name: "Shawarma & Parathas",
    query: "shawarma & parathas",
    count: "4 items",
    img: "/shwarama.webp",
  },
  { name: "Wings", query: "wings", count: "3 items", img: "/images/wings.jpg" },
  { name: "Fries", query: "fries", count: "4 items", img: "/images/fries.jpg" },
  { name: "Pasta", query: "pasta", count: "2 items", img: "/images/pasta.jpg" },
  { name: "Sandwiches", query: "sandwiches", count: "2 items", img: "/images/sandwich.jpg" },
  {
    name: "Spring Rolls",
    query: "spring rolls",
    count: "2 sizes",
    img: "/images/sandwich.jpg",
  },
];

export default function CategoryGrid() {
  return (
    <section className="py-20 md:py-24 px-6 md:px-10 bg-[#0a0a0b]">
      <div className="max-w-[1280px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-medium text-yellow-400 tracking-wide mb-2">
              Our Kitchen
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-stone-100 tracking-tight">
              Browse by Category
            </h2>
          </div>
          <Link
            href="/menu"
            className="text-sm font-medium text-stone-300 hover:text-yellow-400 transition-colors underline underline-offset-4 decoration-white/20 hover:decoration-yellow-500 whitespace-nowrap"
          >
            View full menu
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              href={`/menu?cat=${encodeURIComponent(cat.query)}`}
              className="group relative rounded-2xl overflow-hidden bg-[#131316] border border-white/[0.08] hover:border-yellow-500/40 transition-all duration-300 hover:-translate-y-1 flex flex-col"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#1a1a1f]">
                <SafeImage
                  src={cat.img}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="font-display text-sm md:text-base font-semibold text-stone-100 truncate">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-stone-400 mt-0.5">{cat.count}</p>
                </div>
                <ArrowUpRight
                  size={17}
                  className="text-stone-500 group-hover:text-yellow-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}