"use client";
import { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  ArrowLeft,
  Send,
} from "lucide-react";
import { RESTAURANT_INFO } from "@/data/menu";

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/mvzdezjg", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="bg-[#0a0a0b] min-h-screen text-stone-100 pt-28">
      {/* Header */}
      <section className="max-w-[1200px] mx-auto px-6 md:px-10 pb-12 border-b border-white/[0.08]">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-stone-400 hover:text-yellow-400 transition-colors mb-5"
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>
        <p className="text-xs font-medium text-yellow-400 tracking-wide mb-2">
          Get In Touch
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-stone-100 tracking-tight mb-3">
          Contact Grilloo
        </h1>
        <p className="text-sm sm:text-base text-stone-400 max-w-xl">
          Questions about an order, catering, or directions to our kitchen? Reach out by phone, visit us in Faisalabad, or send a quick message.
        </p>
      </section>

      {/* Main Content */}
      <section className="max-w-[1200px] mx-auto px-6 md:px-10 py-14 grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-12 items-start">
        {/* Left: Direct Contact Details */}
        <div className="lg:col-span-2 space-y-5">
          <div className="rounded-2xl bg-[#131316] border border-white/[0.08] p-6">
            <h2 className="font-display text-base font-semibold text-stone-100 flex items-center gap-2.5 mb-4">
              <Phone size={17} className="text-yellow-500" />
              Call Us
            </h2>
            <div className="space-y-2.5">
              <a
                href={`tel:${RESTAURANT_INFO.primaryPhone}`}
                className="flex items-center justify-between p-3.5 rounded-xl bg-[#0d0d10] border border-white/[0.06] text-sm text-stone-200 hover:border-yellow-500/50 transition-colors tabular-nums"
              >
                <span>{RESTAURANT_INFO.primaryPhoneDisplay}</span>
                <span className="text-xs text-yellow-400">Primary</span>
              </a>
              {RESTAURANT_INFO.secondaryPhones.map((phone) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  className="flex items-center justify-between p-3.5 rounded-xl bg-[#0d0d10] border border-white/[0.06] text-sm text-stone-200 hover:border-yellow-500/50 transition-colors tabular-nums"
                >
                  <span>{phone.label}</span>
                  <span className="text-xs text-stone-500">Order Line</span>
                </a>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-[#131316] border border-white/[0.08] p-6">
            <h2 className="font-display text-base font-semibold text-stone-100 flex items-center gap-2.5 mb-4">
              <MapPin size={17} className="text-yellow-500" />
              Visit Us
            </h2>
            <p className="text-sm text-stone-300 leading-relaxed mb-4">
              {RESTAURANT_INFO.address}
            </p>
            <a
              href={RESTAURANT_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-yellow-400 hover:text-yellow-300 transition-colors"
            >
              Open in Google Maps
              <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="rounded-2xl bg-[#131316] border border-white/[0.08] p-6 space-y-3">
            <h2 className="font-display text-base font-semibold text-stone-100 flex items-center gap-2.5">
              <Clock size={17} className="text-yellow-500" />
              Hours & Email
            </h2>
            <div className="flex justify-between text-sm text-stone-300">
              <span className="text-stone-400">Monday – Sunday</span>
              <span className="font-medium tabular-nums">{RESTAURANT_INFO.hours}</span>
            </div>
            <div className="flex justify-between text-sm text-stone-300 pt-2 border-t border-white/[0.06]">
              <span className="text-stone-400">Email</span>
              <a
                href={`mailto:${RESTAURANT_INFO.email}`}
                className="text-yellow-400 hover:underline flex items-center gap-1.5"
              >
                <Mail size={14} />
                {RESTAURANT_INFO.email}
              </a>
            </div>
          </div>
        </div>

        {/* Right: Message Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-3 rounded-2xl bg-[#131316] border border-white/[0.08] p-6 sm:p-8 space-y-5"
        >
          <input type="hidden" name="subject" value="Grilloo Contact Form Submission" />

          <div>
            <h2 className="font-display text-xl font-semibold text-stone-100 mb-1">
              Send a Message
            </h2>
            <p className="text-sm text-stone-400">
              We usually respond within a few hours during operating times.
            </p>
          </div>

          {status === "success" && (
            <div
              role="status"
              className="flex items-start gap-3 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-sm text-emerald-200"
            >
              <CheckCircle2 size={18} className="text-emerald-400 shrink-0 mt-0.5" />
              <span>Thanks for reaching out. Your message has been sent successfully.</span>
            </div>
          )}

          {status === "error" && (
            <div
              role="alert"
              className="flex items-start gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-sm text-red-200"
            >
              <AlertCircle size={18} className="text-red-400 shrink-0 mt-0.5" />
              <span>Could not send your message right now. Please try again or call us directly.</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="contact-name" className="block text-xs font-medium text-stone-300 mb-2">
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                placeholder="Your name"
                className="w-full h-12 px-4 rounded-xl bg-[#0d0d10] border border-white/10 text-sm text-stone-100 placeholder:text-stone-500 focus:border-yellow-500 focus:outline-none transition-colors"
              />
            </div>
            <div>
              <label htmlFor="contact-phone" className="block text-xs font-medium text-stone-300 mb-2">
                Phone
              </label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                required
                placeholder="03XXXXXXXXX"
                className="w-full h-12 px-4 rounded-xl bg-[#0d0d10] border border-white/10 text-sm text-stone-100 placeholder:text-stone-500 focus:border-yellow-500 focus:outline-none transition-colors tabular-nums"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="contact-email" className="block text-xs font-medium text-stone-300 mb-2">
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                placeholder="you@example.com"
                className="w-full h-12 px-4 rounded-xl bg-[#0d0d10] border border-white/10 text-sm text-stone-100 placeholder:text-stone-500 focus:border-yellow-500 focus:outline-none transition-colors"
              />
            </div>
            <div>
              <label htmlFor="contact-topic" className="block text-xs font-medium text-stone-300 mb-2">
                Topic
              </label>
              <select
                id="contact-topic"
                name="subject_topic"
                className="w-full h-12 px-4 rounded-xl bg-[#0d0d10] border border-white/10 text-sm text-stone-100 focus:border-yellow-500 focus:outline-none transition-colors"
              >
                <option value="General Inquiry">General Inquiry</option>
                <option value="Large / Catering Order">Large / Catering Order</option>
                <option value="Feedback">Feedback</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-xs font-medium text-stone-300 mb-2">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={4}
              placeholder="Tell us how we can help you..."
              className="w-full p-4 rounded-xl bg-[#0d0d10] border border-white/10 text-sm text-stone-100 placeholder:text-stone-500 focus:border-yellow-500 focus:outline-none transition-colors resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={status === "submitting"}
            className="w-full h-12 rounded-xl bg-yellow-500 text-stone-950 font-semibold text-sm flex items-center justify-center gap-2 hover:bg-yellow-400 disabled:opacity-60 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            {status === "submitting" ? (
              "Sending..."
            ) : (
              <>
                <Send size={16} />
                Send Message
              </>
            )}
          </button>
        </form>
      </section>

      {/* Bottom CTA Band */}
      <section className="border-t border-white/[0.08] bg-[#0e0e11] py-16 px-6 text-center">
        <h2 className="font-display text-3xl font-bold text-stone-100 mb-3">
          Hungry right now?
        </h2>
        <p className="text-sm text-stone-400 mb-7">
          Freshly grilled food delivered to your door in {RESTAURANT_INFO.deliveryTime}.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/menu"
            className="h-12 px-7 rounded-xl bg-yellow-500 text-stone-950 font-semibold text-sm inline-flex items-center justify-center hover:bg-yellow-400 transition-colors"
          >
            View Menu
          </Link>
          <a
            href={`tel:${RESTAURANT_INFO.primaryPhone}`}
            className="h-12 px-7 rounded-xl border border-white/15 text-stone-100 font-medium text-sm inline-flex items-center justify-center hover:border-yellow-500/60 hover:text-yellow-400 transition-colors tabular-nums"
          >
            Call {RESTAURANT_INFO.primaryPhoneDisplay}
          </a>
        </div>
      </section>
    </div>
  );
}
