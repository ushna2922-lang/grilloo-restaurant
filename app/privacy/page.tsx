import Link from "next/link";
import { Phone, Mail, ArrowLeft } from "lucide-react";
import { RESTAURANT_INFO } from "@/data/menu";

const sections = [
  {
    title: "1. Introduction",
    content:
      "At Grilloo, we respect your privacy and are committed to safeguarding your personal information. This policy explains what data we collect when you browse our website, place a delivery order, or get in touch with our team.",
  },
  {
    title: "2. Information We Collect",
    items: [
      {
        sub: "Order & Contact Details",
        desc: "When you place an order or submit the contact form, we collect your name, phone number, optional email address, and delivery address so we can fulfill your request.",
      },
      {
        sub: "Browser Storage",
        desc: "We use your browser's local storage solely to keep items in your shopping cart between visits.",
      },
    ],
  },
  {
    title: "3. How We Use Your Information",
    items: [
      {
        sub: "Order Fulfillment",
        desc: "Your contact and address information is used to prepare, confirm, and deliver your order.",
      },
      {
        sub: "Customer Support",
        desc: "We use your phone number or email to respond to inquiries, resolve order issues, and share delivery updates.",
      },
    ],
  },
  {
    title: "4. Your Rights",
    items: [
      {
        sub: "Access & Updates",
        desc: "You may request to review, update, or delete any personal information you have submitted to Grilloo by contacting our team directly.",
      },
    ],
  },
];

export default function PrivacyPolicy() {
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
            Privacy Policy
          </h1>
          <p className="text-sm sm:text-base text-stone-400 leading-relaxed">
            How Grilloo collects, uses, and protects your personal information.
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
              {sec.content && (
                <p className="text-sm leading-relaxed text-stone-400">{sec.content}</p>
              )}
              {sec.items && (
                <div className="space-y-5">
                  {sec.items.map((item) => (
                    <div key={item.sub}>
                      <h3 className="text-sm font-semibold text-stone-200 mb-1">
                        {item.sub}
                      </h3>
                      <p className="text-sm leading-relaxed text-stone-400">{item.desc}</p>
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
              Questions about this policy?
            </h3>
            <p className="text-sm text-stone-400">
              Reach out to our team anytime during operating hours.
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