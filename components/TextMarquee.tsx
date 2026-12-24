"use client";

const items = [
  "Flame Grilled Daily",
  "Fresh Hand-Tossed Dough",
  "Crisp House Sauces",
  "Served Hot in Faisalabad",
];

export default function TextMarquee() {
  return (
    <div
      aria-hidden="true"
      className="w-full py-6 overflow-hidden bg-[#0a0a0b] border-y border-white/[0.06] select-none"
    >
      <div className="animate-marquee-slow items-center">
        {[...items, ...items, ...items, ...items].map((phrase, i) => (
          <span
            key={i}
            className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-stone-800 whitespace-nowrap px-8"
          >
            {phrase}
          </span>
        ))}
      </div>
    </div>
  );
}