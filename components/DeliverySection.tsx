import { MapPin, ArrowUpRight, Clock, Truck } from "lucide-react";
import Link from "next/link";
import { RESTAURANT_INFO, formatPrice } from "@/data/menu";

export default function DeliverySection() {
  return (
    <section className="py-20 md:py-24 px-6 md:px-10 bg-[#0e0e11] border-t border-white/[0.06]">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-stretch">
        {/* Left: Delivery Details */}
        <div className="flex flex-col justify-center">
          <p className="text-xs font-medium text-yellow-400 tracking-wide mb-2">
            Local Delivery
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-stone-100 tracking-tight mb-4">
            Hot & quick across Faisalabad
          </h2>
          <p className="text-sm sm:text-base text-stone-400 leading-relaxed max-w-md mb-8">
            Our kitchen delivers straight from opposite Govt. Nusrat Fateh Ali Khan Hospital so your food arrives hot, crisp, and ready to enjoy.
          </p>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="rounded-2xl bg-[#131316] border border-white/[0.08] p-5">
              <div className="flex items-center gap-2 text-yellow-400 text-xs font-medium mb-2">
                <Clock size={14} />
                <span>Average Time</span>
              </div>
              <p className="font-display text-2xl sm:text-3xl font-bold text-stone-100 tabular-nums">
                {RESTAURANT_INFO.deliveryTime}
              </p>
              <p className="text-xs text-stone-400 mt-1">Daily · {RESTAURANT_INFO.hours}</p>
            </div>

            <div className="rounded-2xl bg-[#131316] border border-white/[0.08] p-5">
              <div className="flex items-center gap-2 text-yellow-400 text-xs font-medium mb-2">
                <Truck size={14} />
                <span>Delivery Fee</span>
              </div>
              <p className="font-display text-2xl sm:text-3xl font-bold text-stone-100 tabular-nums">
                Free
              </p>
              <p className="text-xs text-stone-400 mt-1 tabular-nums">
                Orders over {formatPrice(RESTAURANT_INFO.freeDeliveryThreshold)}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/menu"
              className="inline-flex items-center justify-center h-11 px-6 rounded-xl bg-yellow-500 text-stone-950 font-semibold text-sm hover:bg-yellow-400 transition-colors"
            >
              Order Now
            </Link>
            <a
              href={RESTAURANT_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 h-11 px-5 rounded-xl border border-white/15 text-stone-200 font-medium text-sm hover:border-yellow-500/50 hover:text-yellow-400 transition-colors"
            >
              <MapPin size={15} />
              Open in Maps
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        {/* Right: Clean Custom Faisalabad Delivery Zone Graphic */}
        <div className="relative rounded-3xl bg-[#131316] border border-white/[0.08] p-8 flex flex-col justify-between min-h-[340px] overflow-hidden">
          {/* Concentric Radius SVG */}
          <svg
            viewBox="0 0 400 320"
            className="absolute inset-0 w-full h-full opacity-60 pointer-events-none"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="zoneGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#eab308" stopOpacity="0.18" />
                <stop offset="65%" stopColor="#eab308" stopOpacity="0.04" />
                <stop offset="100%" stopColor="#eab308" stopOpacity="0" />
              </radialGradient>
            </defs>
            {/* Subtle street grid */}
            <path
              d="M0 80 H400 M0 160 H400 M0 240 H400 M100 0 V320 M200 0 V320 M300 0 V320"
              stroke="rgba(255,255,255,0.04)"
              strokeWidth="1"
            />
            <path
              d="M40 280 L195 162 L355 55 M65 40 L205 160 L345 270"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="1.5"
            />
            <circle cx="200" cy="160" r="145" fill="url(#zoneGlow)" />
            <circle
              cx="200"
              cy="160"
              r="120"
              fill="none"
              stroke="rgba(234,179,8,0.16)"
              strokeDasharray="4 6"
              strokeWidth="1.2"
            />
            <circle
              cx="200"
              cy="160"
              r="72"
              fill="none"
              stroke="rgba(234,179,8,0.28)"
              strokeWidth="1.2"
            />
            {/* Center Kitchen Pin */}
            <circle cx="200" cy="160" r="22" fill="rgba(234,179,8,0.14)" />
            <circle cx="200" cy="160" r="9" fill="#eab308" />
            <circle cx="200" cy="160" r="4" fill="#0a0a0b" />
          </svg>

          <div className="relative z-10 flex items-center justify-between text-xs text-stone-400">
            <span className="font-medium text-stone-200">Grilloo Kitchen</span>
            <span>Faisalabad Delivery Zone</span>
          </div>

          <div className="relative z-10 mt-auto pt-6 border-t border-white/[0.08] flex items-start gap-2.5">
            <MapPin size={17} className="text-yellow-500 shrink-0 mt-0.5" />
            <p className="text-sm text-stone-300 leading-snug">
              {RESTAURANT_INFO.address}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}