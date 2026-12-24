"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import SafeImage from "./SafeImage";

const slides = [
  {
    id: 1,
    kicker: "Most Ordered · Fresh Off the Grill",
    titleTop: "Smoke, Crunch,",
    titleAccent: "Pure Flavor.",
    subtitle:
      "Crispy buttermilk zinger fillets, griddle-seared chapli burgers, and house sauces built fresh to order.",
    cta: "Explore Menu",
    ctaHref: "/menu",
    secondary: "Burgers",
    secondaryHref: "/menu?cat=burgers",
    img: "/images/hero-burger.jpg",
    alt: "Stacked crispy zinger and grilled beef smash burger with melted cheddar",
  },
  {
    id: 2,
    kicker: "Stone-Oven Signature",
    titleTop: "Hand-Tossed",
    titleAccent: "Kabab Crust.",
    subtitle:
      "Bubbling mozzarella, charred seekh kabab stuffed edges, roasted peppers, and fresh oregano.",
    cta: "Order Pizza",
    ctaHref: "/menu?cat=pizza",
    secondary: "Full Menu",
    secondaryHref: "/menu",
    img: "/images/hero-pizza.jpg",
    alt: "Oven-baked supreme kabab crust pizza with melted mozzarella",
  },
  {
    id: 3,
    kicker: "Faisalabad Classic · Daily 5 PM – 1 AM",
    titleTop: "Warm Pita,",
    titleAccent: "Spiced Shawarma.",
    subtitle:
      "Juicy char-grilled chicken wrapped in soft toasted flatbread with crunchy pickles and garlic tahini.",
    cta: "Order Shawarma",
    ctaHref: "/menu?cat=shawarma%20%26%20parathas",
    secondary: "See Best Sellers",
    secondaryHref: "#best-sellers",
    img: "/shwarama.webp",
    alt: "Steaming grilled chicken shawarma wrap on dark slate",
  },
];

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const current = slides[index];
  const prevSlide = () => setIndex((prev) => (prev - 1 + slides.length) % slides.length);
  const nextSlide = () => setIndex((prev) => (prev + 1) % slides.length);

  return (
    <section
      aria-label="Featured dishes"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative w-full min-h-[600px] h-[88vh] max-h-[860px] pt-20 bg-[#0a0a0b] overflow-hidden border-b border-white/[0.08]"
    >
      {/* Background Photography */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={current.id}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 z-0"
        >
          <SafeImage
            src={current.img}
            alt={current.alt}
            className="w-full h-full object-cover object-center"
          />
          {/* Directional contrast scrim for crisp WCAG AA legibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0b]/95 via-[#0a0a0b]/65 to-[#0a0a0b]/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0b] via-transparent to-[#0a0a0b]/40" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-6 md:px-10 h-full flex items-center">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl"
          >
            <p className="text-xs sm:text-sm font-medium text-yellow-400 tracking-wide mb-4">
              {current.kicker}
            </p>

            <h1 className="font-display text-[clamp(2.6rem,6vw,4.75rem)] font-extrabold leading-[1.03] tracking-tight text-stone-100 mb-5">
              {current.titleTop}
              <br />
              <span className="text-yellow-400">{current.titleAccent}</span>
            </h1>

            <p className="text-base sm:text-lg text-stone-300 leading-relaxed max-w-md mb-8">
              {current.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href={current.ctaHref}
                className="inline-flex items-center gap-2.5 h-12 px-7 rounded-xl bg-yellow-500 text-stone-950 font-semibold text-sm hover:bg-yellow-400 transition-colors whitespace-nowrap"
              >
                {current.cta}
                <ArrowRight size={17} />
              </Link>
              <Link
                href={current.secondaryHref}
                className="inline-flex items-center h-12 px-6 rounded-xl border border-white/20 text-stone-100 font-medium text-sm hover:border-yellow-500/60 hover:text-yellow-400 transition-colors whitespace-nowrap bg-black/25 backdrop-blur-sm"
              >
                {current.secondary}
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Carousel Controls */}
      <div className="absolute bottom-7 left-0 right-0 z-20">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {slides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show slide ${i + 1}: ${s.titleTop} ${s.titleAccent}`}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  index === i
                    ? "w-10 bg-yellow-500"
                    : "w-3 bg-white/30 hover:bg-white/60"
                }`}
              />
            ))}
          </div>

          <div className="hidden sm:flex items-center gap-2">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous slide"
              className="w-10 h-10 rounded-lg border border-white/15 bg-black/40 backdrop-blur-sm flex items-center justify-center text-stone-200 hover:border-yellow-500/60 hover:text-yellow-400 transition-colors cursor-pointer"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="w-10 h-10 rounded-lg border border-white/15 bg-black/40 backdrop-blur-sm flex items-center justify-center text-stone-200 hover:border-yellow-500/60 hover:text-yellow-400 transition-colors cursor-pointer"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
