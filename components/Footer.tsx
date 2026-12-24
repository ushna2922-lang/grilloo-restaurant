import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";
import Link from "next/link";
import { RESTAURANT_INFO } from "@/data/menu";

function SocialIcons() {
  return (
    <div className="flex items-center gap-3">
      <a
        href={`https://wa.me/${RESTAURANT_INFO.whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="w-10 h-10 rounded-lg border border-white/10 bg-white/[0.03] flex items-center justify-center text-stone-300 hover:border-yellow-500/60 hover:text-yellow-400 transition-colors"
      >
        <FaWhatsapp size={17} />
      </a>
      <a
        href="https://instagram.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Grilloo on Instagram"
        className="w-10 h-10 rounded-lg border border-white/10 bg-white/[0.03] flex items-center justify-center text-stone-300 hover:border-yellow-500/60 hover:text-yellow-400 transition-colors"
      >
        <FaInstagram size={17} />
      </a>
      <a
        href="https://facebook.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Grilloo on Facebook"
        className="w-10 h-10 rounded-lg border border-white/10 bg-white/[0.03] flex items-center justify-center text-stone-300 hover:border-yellow-500/60 hover:text-yellow-400 transition-colors"
      >
        <FaFacebook size={17} />
      </a>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#08080a] text-stone-400 border-t border-white/[0.08]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 pb-12">
          {/* Brand Column */}
          <div>
            <Link
              href="/"
              className="font-display text-3xl font-extrabold tracking-tight text-stone-100 inline-block mb-3"
            >
              <span className="text-red-500">G</span>rilloo
            </Link>
            <p className="text-sm leading-relaxed text-stone-400 mb-5 max-w-[260px]">
              Flame-grilled burgers, kabab crust pizza, and spiced shawarma made fresh to order in Faisalabad.
            </p>
            <div className="inline-flex items-center gap-2 text-xs font-medium text-yellow-400">
              <Clock size={14} />
              <span>{RESTAURANT_INFO.hoursLabel}</span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-display text-sm font-semibold text-stone-100 mb-4">
              Explore
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/" className="hover:text-yellow-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/menu" className="hover:text-yellow-400 transition-colors">
                  Full Menu
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-yellow-400 transition-colors">
                  Your Cart
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-yellow-400 transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Categories */}
          <div>
            <h4 className="font-display text-sm font-semibold text-stone-100 mb-4">
              Favorites
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/menu?cat=burgers"
                  className="hover:text-yellow-400 transition-colors"
                >
                  Burgers
                </Link>
              </li>
              <li>
                <Link
                  href="/menu?cat=pizza"
                  className="hover:text-yellow-400 transition-colors"
                >
                  Kabab Crust Pizza
                </Link>
              </li>
              <li>
                <Link
                  href="/menu?cat=shawarma%20%26%20parathas"
                  className="hover:text-yellow-400 transition-colors"
                >
                  Shawarma & Parathas
                </Link>
              </li>
              <li>
                <Link
                  href="/menu?cat=fries"
                  className="hover:text-yellow-400 transition-colors"
                >
                  Loaded Fries
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-sm font-semibold text-stone-100 mb-4">
              Find Us
            </h4>
            <div className="space-y-3.5 text-sm mb-6">
              <a
                href={RESTAURANT_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 hover:text-yellow-400 transition-colors"
              >
                <MapPin size={16} className="text-yellow-500 shrink-0 mt-0.5" />
                <span>{RESTAURANT_INFO.address}</span>
              </a>
              <a
                href={`tel:${RESTAURANT_INFO.primaryPhone}`}
                className="flex items-center gap-2.5 hover:text-yellow-400 transition-colors tabular-nums"
              >
                <Phone size={16} className="text-yellow-500 shrink-0" />
                <span>{RESTAURANT_INFO.primaryPhoneDisplay}</span>
              </a>
              <a
                href={`mailto:${RESTAURANT_INFO.email}`}
                className="flex items-center gap-2.5 hover:text-yellow-400 transition-colors"
              >
                <Mail size={16} className="text-yellow-500 shrink-0" />
                <span>{RESTAURANT_INFO.email}</span>
              </a>
            </div>
            <SocialIcons />
          </div>
        </div>

        <div className="pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>© {new Date().getFullYear()} Grilloo. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-stone-200 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-stone-200 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}