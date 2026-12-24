"use client";
import { useState, useMemo, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Search, X, ArrowLeft } from "lucide-react";
import FoodCard from "@/components/FoodCard";
import SafeImage from "@/components/SafeImage";
import { menuData } from "@/data/menu";

function MenuContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const catFromUrl = searchParams.get("cat");
  const active = catFromUrl ? catFromUrl.toUpperCase() : "ALL MENU";
  const [query, setQuery] = useState("");

  const handleSelectCategory = (category: string) => {
    if (category === "ALL MENU") {
      router.replace("/menu", { scroll: false });
    } else {
      router.replace(`/menu?cat=${encodeURIComponent(category.toLowerCase())}`, {
        scroll: false,
      });
    }
  };

  const filteredSections = useMemo(() => {
    const q = query.trim().toLowerCase();
    return menuData
      .filter(
        (section) =>
          active === "ALL MENU" || section.category.toUpperCase() === active
      )
      .map((section) => ({
        ...section,
        items: q
          ? section.items.filter(
              (item) =>
                item.name.toLowerCase().includes(q) ||
                item.desc.toLowerCase().includes(q) ||
                section.category.toLowerCase().includes(q)
            )
          : section.items,
      }))
      .filter((section) => section.items.length > 0);
  }, [active, query]);

  const totalMatches = filteredSections.reduce(
    (acc, section) => acc + section.items.length,
    0
  );

  return (
    <div className="bg-[#0a0a0b] min-h-screen text-stone-100 pt-20">
      {/* Compact Editorial Hero */}
      <section className="relative w-full h-[300px] sm:h-[340px] flex items-end overflow-hidden border-b border-white/[0.08]">
        <SafeImage
          src="/images/hero-pizza.jpg"
          alt="Grilloo oven-baked menu showcase"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0b] via-[#0a0a0b]/70 to-[#0a0a0b]/45" />
        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 md:px-10 pb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-stone-300 hover:text-yellow-400 transition-colors mb-4"
            >
              <ArrowLeft size={16} />
              Back to Home
            </Link>
            <p className="text-xs font-medium text-yellow-400 tracking-wide mb-2">
              Prepared Fresh Daily
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-stone-100 tracking-tight">
              Our Menu
            </h1>
            <p className="text-sm sm:text-base text-stone-300 mt-2 max-w-lg">
              Burgers, kabab crust pizzas, shawarma, crispy wings, and loaded fries crafted fresh to order.
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-80 shrink-0">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search dishes..."
              aria-label="Search menu items"
              className="w-full h-11 pl-10 pr-9 rounded-xl bg-[#131316]/90 border border-white/15 text-sm text-stone-100 placeholder:text-stone-500 focus:border-yellow-500 focus:outline-none transition-colors backdrop-blur-md"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-stone-400 hover:text-stone-100 cursor-pointer"
              >
                <X size={15} />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Sticky Category Filter Bar */}
      <div className="sticky top-20 z-40 bg-[#0a0a0b]/95 backdrop-blur-md border-b border-white/[0.08]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-3.5 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => handleSelectCategory("ALL MENU")}
            className={`h-9 px-4 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              active === "ALL MENU"
                ? "bg-yellow-500 text-stone-950 font-semibold"
                : "text-stone-400 hover:text-stone-100 hover:bg-white/[0.05]"
            }`}
          >
            All Menu
          </button>
          {menuData.map((section) => {
            const upper = section.category.toUpperCase();
            const isSelected = active === upper;
            return (
              <button
                key={section.category}
                type="button"
                onClick={() => handleSelectCategory(upper)}
                className={`h-9 px-4 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? "bg-yellow-500 text-stone-950 font-semibold"
                    : "text-stone-400 hover:text-stone-100 hover:bg-white/[0.05]"
                }`}
              >
                {section.category
                  .split(" ")
                  .map((w) => (w === "&" ? w : w.charAt(0) + w.slice(1).toLowerCase()))
                  .join(" ")}
              </button>
            );
          })}
        </div>
      </div>

      {/* Menu Grid */}
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-14">
        {query && (
          <p className="text-sm text-stone-400 mb-8 tabular-nums">
            Showing {totalMatches} {totalMatches === 1 ? "dish" : "dishes"} for{" "}
            <span className="text-stone-100 font-medium">&ldquo;{query}&rdquo;</span>
          </p>
        )}

        {filteredSections.length === 0 ? (
          <div className="rounded-2xl border border-white/[0.08] bg-[#131316] p-12 text-center">
            <h2 className="font-display text-xl font-semibold text-stone-100 mb-2">
              No matching dishes found
            </h2>
            <p className="text-sm text-stone-400 mb-6">
              Try searching for burgers, pizza, shawarma, wings, or fries.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                handleSelectCategory("ALL MENU");
              }}
              className="h-10 px-5 rounded-lg bg-yellow-500 text-stone-950 font-semibold text-sm hover:bg-yellow-400 transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-16">
            {filteredSections.map((section) => (
              <section key={section.category}>
                <div className="flex items-baseline justify-between pb-4 mb-8 border-b border-white/[0.08]">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-stone-100 tracking-tight">
                    {section.category
                      .split(" ")
                      .map((w) => (w === "&" ? w : w.charAt(0) + w.slice(1).toLowerCase()))
                      .join(" ")}
                  </h2>
                  <span className="text-xs text-stone-400 tabular-nums">
                    {section.items.length}{" "}
                    {section.items.length === 1 ? "item" : "items"}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {section.items.map((item) => (
                    <FoodCard key={item.name} item={item} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function MenuPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#0a0a0b] pt-28 px-6 md:px-10">
          <div className="max-w-[1280px] mx-auto">
            <div className="h-10 w-48 rounded-lg bg-white/5 animate-pulse mb-4" />
            <div className="h-5 w-80 rounded-lg bg-white/5 animate-pulse mb-12" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-80 rounded-2xl bg-[#131316] animate-pulse" />
              ))}
            </div>
          </div>
        </div>
      }
    >
      <MenuContent />
    </Suspense>
  );
}
