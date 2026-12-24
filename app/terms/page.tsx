import Link from "next/link";
import { Phone, Mail, ArrowLeft } from "lucide-react";
import { RESTAURANT_INFO } from "@/data/menu";

const sections = [
  {
    title: "1. Introduction",
    text: "Welcome to Grilloo. These Terms of Service govern your use of our website, delivery service, and dining facilities. By placing an order or using our site, you agree to these terms.",
  },
  {
    title: "2. Orders & Pricing",
    subs: [
      {
        sub: "Order Acceptance",
        desc: "All orders are subject to item availability and kitchen confirmation. We reserve the right to cancel an order if an item is unavailable or delivery details cannot be verified.",
      },
      {
        sub: "Currency & Pricing",
        desc: "All menu prices are listed in Pakistani Rupees (PKR) and may change without prior notice.",
      },
      {
        sub: "Payment",
        desc: "We currently accept Cash on Delivery (COD) payable upon arrival.",
      },
    ],
  },
  {
    title: "3. Delivery",
    subs: [
      {
        sub: "Service Area",
        desc: `We deliver within Faisalabad around ${RESTAURANT_INFO.shortAddress}. Orders over Rs ${RESTAURANT_INFO.freeDeliveryThreshold} qualify for free delivery.`,
      },
      {
        sub: "Estimated Timing",
        desc: `Average delivery time is ${RESTAURANT_INFO.deliveryTime}, though weather, traffic, and peak evening hours may affect arrival times.`,
      },
    ],
  },
  {
    title: "4. Cancellations & Quality",
    subs: [
      {
        sub: "Cancellations",
        desc: "Orders can be cancelled before preparation begins by calling our order line promptly.",
      },
      {
        sub: "Allergies & Dietary Notes",
        desc: "Please mention any food allergies or dietary preferences in your order notes or by phone when confirming your order.",
      },
      {
        sub: "Governing Law",
        desc: "These Terms are governed by the laws of Pakistan.",
      },
    ],
  },
];

export default function TermsOfService() {
  return (
    <div className="bg-[#0a0a0b] text-stone-300 min-h-screen pt-28 pb-20 px-6 md:px-10">
      <div className="max-w-3xl mx-auto">
        <header className="pb-8 mb-10 border-b border-white/[0.08]">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-stone-400 hover:text-yellow-400 transition-colors mb-5"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>
          <p className="text-xs font-medium text-yellow-400 tracking-wide mb-2">
            Legal · Last updated September 27, 2025
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-stone-100 tracking-tight mb-3">
            Terms of Service
          </h1>
          <p className="text-sm sm:text-base text-stone-400 leading-relaxed">
            Clear terms covering ordering, pricing, delivery, and customer care at Grilloo.
          </p>
        </header>

        <div className="space-y-8">
          {sections.map((sec) => (
            <section
              key={sec.title}
              className="rounded-2xl bg-[#131316] border border-white/[0.08] p-6 sm:p-8"
            >
              <h2 className="font-display text-xl font-semibold text-stone-100 mb-4">
                {sec.title}
              </h2>
              {sec.text && (
                <p className="text-sm leading-relaxed text-stone-400">{sec.text}</p>
              )}
              {sec.subs && (
                <div className="space-y-5">
                  {sec.subs.map((s) => (
                    <div key={s.sub}>
                      <h3 className="text-sm font-semibold text-stone-200 mb-1">
                        {s.sub}
                      </h3>
                      <p className="text-sm leading-relaxed text-stone-400">{s.desc}</p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>

        <div className="mt-10 rounded-2xl bg-[#131316] border border-white/[0.08] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <h3 className="font-display text-lg font-semibold text-stone-100 mb-1">
              Questions about these terms?
            </h3>
            <p className="text-sm text-stone-400">
              Our team is happy to help clarify any details.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={`tel:${RESTAURANT_INFO.primaryPhone}`}
              className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-yellow-500 text-stone-950 font-semibold text-sm hover:bg-yellow-400 transition-colors tabular-nums"
            >
              <Phone size={15} />
              {RESTAURANT_INFO.primaryPhoneDisplay}
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 h-11 px-5 rounded-xl border border-white/15 text-stone-200 font-medium text-sm hover:border-white/30 transition-colors"
            >
              <Mail size={15} />
              Contact
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}