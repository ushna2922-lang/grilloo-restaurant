import { ShoppingBag, Flame, Bike } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: ShoppingBag,
    title: "Pick Your Favorites",
    desc: "Browse burgers, kabab crust pizza, shawarma, and wings. Choose your size and add items in one tap.",
  },
  {
    number: "02",
    icon: Flame,
    title: "Grilled Fresh to Order",
    desc: "Every burger, pizza, and paratha roll hits the grill only after your order comes in—never sitting under heat lamps.",
  },
  {
    number: "03",
    icon: Bike,
    title: "Delivered Hot to You",
    desc: "Carefully packed to lock in crunch and heat, dispatched quickly across Faisalabad right to your doorstep.",
  },
];

export default function FoodExperience() {
  return (
    <section className="py-20 md:py-24 px-6 md:px-10 bg-[#0a0a0b]">
      <div className="max-w-[1280px] mx-auto">
        <div className="max-w-xl mb-14">
          <p className="text-xs font-medium text-yellow-400 tracking-wide mb-2">
            How It Works
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-stone-100 tracking-tight mb-3">
            From our grill to your table
          </h2>
          <p className="text-sm sm:text-base text-stone-400 leading-relaxed">
            Simple ordering, fresh preparation, and quick local delivery every evening.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {steps.map((step) => (
            <div
              key={step.number}
              className="pt-6 border-t border-white/[0.1] flex flex-col"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="font-display text-sm font-semibold text-yellow-400 tabular-nums">
                  {step.number}
                </span>
                <step.icon size={20} className="text-stone-400" strokeWidth={1.75} />
              </div>
              <h3 className="font-display text-xl font-semibold text-stone-100 mb-2.5">
                {step.title}
              </h3>
              <p className="text-sm text-stone-400 leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}