"use client";
import Link from "next/link";

const highlights = [
  { label: "Zinger Burgers", href: "/menu?cat=burgers" },
  { label: "Kabab Crust Pizza", href: "/menu?cat=pizza" },
  { label: "Chicken Shawarma", href: "/menu?cat=shawarma%20%26%20parathas" },
  { label: "Hot & Oven Wings", href: "/menu?cat=wings" },
  { label: "Loaded Cheese Fries", href: "/menu?cat=fries" },
  { label: "Crunchy Cream Pasta", href: "/menu?cat=pasta" },
  { label: "Club Sandwiches", href: "/menu?cat=sandwiches" },
  { label: "Crispy Spring Rolls", href: "/menu?cat=spring%20rolls" },
];

export default function CategoryBar() {
  return (
    <div className="w-full bg-[#0f0f12] border-b border-white/[0.08] py-4 overflow-hidden">
      <div className="animate-marquee items-center">
        {[...highlights, ...highlights].map((item, i) => (
          <Link
            key={`${item.label}-${i}`}
            href={item.href}
            className="inline-flex items-center text-sm font-medium text-stone-300 hover:text-yellow-400 transition-colors whitespace-nowrap px-6"
          >
            <span>{item.label}</span>
            <span aria-hidden="true" className="ml-6 text-stone-600">
              ·
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}