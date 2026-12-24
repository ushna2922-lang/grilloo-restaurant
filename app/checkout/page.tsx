"use client";
import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  User,
  MapPin,
  Banknote,
  CheckCircle2,
  ExternalLink,
  AlertCircle,
  ShoppingBag,
  Home,
} from "lucide-react";
import { useCart, CartItem } from "@/context/CartContext";
import { supabase } from "@/lib/supabaseClient";
import { RESTAURANT_INFO, formatPrice, parsePrice } from "@/data/menu";

interface FormErrors {
  name?: string;
  phone?: string;
  address?: string;
  submit?: string;
}

interface PlacedOrderReceipt {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  whatsappUrl: string;
}

export default function CheckoutPage() {
  const { cart, clearCart, subtotal } = useCart();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    notes: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [receipt, setReceipt] = useState<PlacedOrderReceipt | null>(null);

  const deliveryFee =
    cart.length === 0 || subtotal >= RESTAURANT_INFO.freeDeliveryThreshold
      ? 0
      : RESTAURANT_INFO.deliveryFee;
  const grandTotal = subtotal + deliveryFee;

  const sanitizePhone = (raw: string) => raw.replace(/[\s\-()]/g, "");

  const validate = (): boolean => {
    const next: FormErrors = {};
    const cleanPhone = sanitizePhone(formData.phone);

    if (!formData.name.trim()) {
      next.name = "Please enter your full name.";
    }

    if (!cleanPhone) {
      next.phone = "Please enter your phone number.";
    } else if (!/^03[0-9]{9}$/.test(cleanPhone)) {
      next.phone = "Enter a valid Pakistani mobile number (03XXXXXXXXX).";
    }

    if (!formData.address.trim()) {
      next.address = "Please enter your delivery address.";
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || cart.length === 0) return;

    setLoading(true);
    setErrors({});

    const cleanPhone = sanitizePhone(formData.phone);
    const orderId = `GRL-${Math.floor(1000 + Math.random() * 9000)}`;
    const snapshotItems = [...cart];

    try {
      const { error } = await supabase.from("orders").insert([
        {
          customer_name: formData.name.trim(),
          phone: cleanPhone,
          address: formData.address.trim(),
          items: snapshotItems.map((i) => ({
            name: i.name,
            size: i.size || "Default",
            qty: i.qty,
            price: parsePrice(i.price),
          })),
          total: grandTotal,
        },
      ]);

      if (error) {
        setErrors({
          submit: "We could not save your order right now. Please try again or call us directly.",
        });
        setLoading(false);
        return;
      }

      const itemLines = snapshotItems
        .map((i) => {
          const size =
            i.size && i.size !== "Default" && i.size !== "Standard"
              ? ` (${i.size})`
              : "";
          return `• ${i.name}${size} x${i.qty} = ${formatPrice(parsePrice(i.price) * i.qty)}`;
        })
        .join("\n");

      const message = [
        `New Grilloo Order (${orderId})`,
        `------------------------`,
        `Name: ${formData.name.trim()}`,
        `Phone: ${cleanPhone}`,
        `Address: ${formData.address.trim()}`,
        formData.notes.trim() ? `Notes: ${formData.notes.trim()}` : null,
        `------------------------`,
        itemLines,
        `------------------------`,
        `Subtotal: ${formatPrice(subtotal)}`,
        `Delivery: ${deliveryFee === 0 ? "Free" : formatPrice(deliveryFee)}`,
        `Total (COD): ${formatPrice(grandTotal)}`,
      ]
        .filter(Boolean)
        .join("\n");

      const whatsappUrl = `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(
        message
      )}`;

      setReceipt({
        id: orderId,
        customerName: formData.name.trim(),
        phone: cleanPhone,
        address: formData.address.trim(),
        items: snapshotItems,
        subtotal,
        deliveryFee,
        total: grandTotal,
        whatsappUrl,
      });

      clearCart();
    } catch {
      setErrors({
        submit: "Something went wrong while placing your order. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  if (receipt) {
    return (
      <div className="min-h-screen bg-[#0a0a0b] text-stone-100 pt-28 pb-20 px-6 md:px-10">
        <div className="max-w-xl mx-auto rounded-3xl bg-[#131316] border border-white/[0.08] p-8 sm:p-10 animate-fadeIn">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-11 h-11 rounded-full bg-emerald-500/15 flex items-center justify-center text-emerald-400">
              <CheckCircle2 size={24} />
            </div>
            <div>
              <p className="text-xs font-medium text-emerald-400">Order Confirmed</p>
              <h1 className="font-display text-2xl font-bold text-stone-100 tabular-nums">
                {receipt.id}
              </h1>
            </div>
          </div>

          <p className="text-sm text-stone-400 leading-relaxed mb-6">
            Thank you, <span className="text-stone-100 font-medium">{receipt.customerName}</span>. Your Cash on Delivery order is ready—tap below to send your itemized receipt directly to our kitchen on WhatsApp for instant confirmation.
          </p>

          <div className="rounded-xl bg-[#0d0d10] border border-white/[0.06] p-5 mb-6 space-y-3 text-sm">
            <div className="flex justify-between text-stone-400">
              <span>Phone</span>
              <span className="text-stone-200 tabular-nums">{receipt.phone}</span>
            </div>
            <div className="flex justify-between gap-4 text-stone-400">
              <span className="shrink-0">Deliver to</span>
              <span className="text-stone-200 text-right">{receipt.address}</span>
            </div>

            <div className="pt-3 border-t border-white/[0.06] space-y-2">
              {receipt.items.map((item) => {
                const showSize = item.size && item.size !== "Default" && item.size !== "Standard";
                return (
                  <div
                    key={`${item.name}-${item.size}`}
                    className="flex justify-between text-stone-300"
                  >
                    <span>
                      {item.qty}× {item.name}
                      {showSize ? ` (${item.size})` : ""}
                    </span>
                    <span className="tabular-nums">
                      {formatPrice(parsePrice(item.price) * item.qty)}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="pt-3 border-t border-white/[0.06] flex justify-between items-baseline">
              <span className="font-semibold text-stone-100">Total Due (COD)</span>
              <span className="font-display text-xl font-bold text-yellow-400 tabular-nums">
                {formatPrice(receipt.total)}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={receipt.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 h-12 rounded-xl bg-emerald-600 text-white font-semibold text-sm flex items-center justify-center gap-2 hover:bg-emerald-500 transition-colors"
            >
              Send on WhatsApp
              <ExternalLink size={15} />
            </a>
            <Link
              href="/menu"
              className="h-12 px-6 rounded-xl border border-white/15 text-stone-200 font-medium text-sm flex items-center justify-center hover:border-white/30 transition-colors"
            >
              Back to Menu
            </Link>
            <Link
              href="/"
              className="h-12 px-5 rounded-xl border border-white/15 text-stone-300 font-medium text-sm inline-flex items-center justify-center gap-2 hover:border-yellow-500/50 hover:text-yellow-400 transition-colors"
            >
              <Home size={15} />
              Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-stone-100 pt-28 pb-20 px-6 md:px-10">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-wrap items-center gap-5 mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-stone-400 hover:text-yellow-400 transition-colors"
          >
            <Home size={16} />
            Back to Home
          </Link>
          <span aria-hidden="true" className="text-stone-700">·</span>
          <Link
            href="/cart"
            className="inline-flex items-center gap-2 text-sm text-stone-400 hover:text-stone-100 transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Cart
          </Link>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-bold text-stone-100 tracking-tight mb-10">
          Checkout
        </h1>

        {cart.length === 0 ? (
          <div className="rounded-3xl bg-[#131316] border border-white/[0.08] py-16 px-6 text-center max-w-lg mx-auto">
            <ShoppingBag size={28} className="text-stone-500 mx-auto mb-4" />
            <h2 className="font-display text-xl font-semibold text-stone-100 mb-2">
              Nothing to check out yet
            </h2>
            <p className="text-sm text-stone-400 mb-6">
              Add items from our menu before proceeding to checkout.
            </p>
            <Link
              href="/menu"
              className="inline-flex items-center justify-center h-11 px-6 rounded-xl bg-yellow-500 text-stone-950 font-semibold text-sm hover:bg-yellow-400 transition-colors"
            >
              Browse Menu
            </Link>
          </div>
        ) : (
          <form onSubmit={handlePlaceOrder} noValidate className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
            {/* Left: Form */}
            <div className="lg:col-span-2 space-y-6">
              {errors.submit && (
                <div
                  role="alert"
                  className="flex items-start gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-sm text-red-200"
                >
                  <AlertCircle size={18} className="text-red-400 shrink-0 mt-0.5" />
                  <span>{errors.submit}</span>
                </div>
              )}

              <section className="rounded-2xl bg-[#131316] border border-white/[0.08] p-6 sm:p-8">
                <h2 className="font-display text-lg font-semibold text-stone-100 flex items-center gap-2.5 mb-6">
                  <User size={18} className="text-yellow-500" />
                  Customer Information
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="checkout-name"
                      className="block text-xs font-medium text-stone-300 mb-2"
                    >
                      Full Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      placeholder="e.g. Ali Hassan"
                      className={`w-full h-12 px-4 rounded-xl bg-[#0d0d10] border text-sm text-stone-100 placeholder:text-stone-500 focus:outline-none transition-colors ${
                        errors.name
                          ? "border-red-500/70 focus:border-red-400"
                          : "border-white/10 focus:border-yellow-500"
                      }`}
                    />
                    {errors.name && (
                      <p className="text-xs text-red-400 mt-1.5">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-phone"
                      className="block text-xs font-medium text-stone-300 mb-2"
                    >
                      Phone Number <span className="text-red-400">*</span>
                    </label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => {
                        setFormData({ ...formData, phone: e.target.value });
                        if (errors.phone) setErrors({ ...errors, phone: undefined });
                      }}
                      placeholder="03XXXXXXXXX"
                      className={`w-full h-12 px-4 rounded-xl bg-[#0d0d10] border text-sm text-stone-100 placeholder:text-stone-500 focus:outline-none transition-colors tabular-nums ${
                        errors.phone
                          ? "border-red-500/70 focus:border-red-400"
                          : "border-white/10 focus:border-yellow-500"
                      }`}
                    />
                    {errors.phone && (
                      <p className="text-xs text-red-400 mt-1.5">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="checkout-email"
                    className="block text-xs font-medium text-stone-300 mb-2"
                  >
                    Email <span className="text-stone-500">(optional)</span>
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full h-12 px-4 rounded-xl bg-[#0d0d10] border border-white/10 text-sm text-stone-100 placeholder:text-stone-500 focus:border-yellow-500 focus:outline-none transition-colors"
                  />
                </div>
              </section>

              <section className="rounded-2xl bg-[#131316] border border-white/[0.08] p-6 sm:p-8">
                <h2 className="font-display text-lg font-semibold text-stone-100 flex items-center gap-2.5 mb-6">
                  <MapPin size={18} className="text-yellow-500" />
                  Delivery Address
                </h2>

                <div>
                  <label
                    htmlFor="checkout-address"
                    className="block text-xs font-medium text-stone-300 mb-2"
                  >
                    Full Street Address & Landmark <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    id="checkout-address"
                    value={formData.address}
                    onChange={(e) => {
                      setFormData({ ...formData, address: e.target.value });
                      if (errors.address) setErrors({ ...errors, address: undefined });
                    }}
                    rows={3}
                    placeholder="House / street number, block, nearby landmark in Faisalabad"
                    className={`w-full p-4 rounded-xl bg-[#0d0d10] border text-sm text-stone-100 placeholder:text-stone-500 focus:outline-none transition-colors resize-none ${
                      errors.address
                        ? "border-red-500/70 focus:border-red-400"
                        : "border-white/10 focus:border-yellow-500"
                    }`}
                  />
                  {errors.address && (
                    <p className="text-xs text-red-400 mt-1.5">{errors.address}</p>
                  )}
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="checkout-notes"
                    className="block text-xs font-medium text-stone-300 mb-2"
                  >
                    Delivery Notes <span className="text-stone-500">(optional)</span>
                  </label>
                  <input
                    id="checkout-notes"
                    type="text"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Extra spicy, ring bell twice, no onions..."
                    className="w-full h-12 px-4 rounded-xl bg-[#0d0d10] border border-white/10 text-sm text-stone-100 placeholder:text-stone-500 focus:border-yellow-500 focus:outline-none transition-colors"
                  />
                </div>
              </section>

              <section className="rounded-2xl bg-[#131316] border border-white/[0.08] p-6 sm:p-8">
                <h2 className="font-display text-lg font-semibold text-stone-100 flex items-center gap-2.5 mb-5">
                  <Banknote size={18} className="text-yellow-500" />
                  Payment Method
                </h2>
                <div className="p-4 rounded-xl border border-yellow-500/40 bg-yellow-500/[0.06] flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="w-4 h-4 rounded-full border-2 border-yellow-500 flex items-center justify-center shrink-0">
                      <span className="w-2 h-2 rounded-full bg-yellow-500" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-stone-100">Cash on Delivery</p>
                      <p className="text-xs text-stone-400">
                        Pay in cash when your order arrives hot at your door.
                      </p>
                    </div>
                  </div>
                </div>
              </section>
            </div>

            {/* Right: Summary */}
            <aside className="lg:col-span-1 lg:sticky lg:top-28 rounded-2xl bg-[#131316] border border-white/[0.08] p-6 sm:p-7">
              <h2 className="font-display text-xl font-semibold text-stone-100 mb-5">
                Order Summary
              </h2>

              <div className="space-y-3 pb-5 mb-5 border-b border-white/[0.08] max-h-64 overflow-y-auto">
                {cart.map((item) => {
                  const showSize = item.size && item.size !== "Default" && item.size !== "Standard";
                  return (
                    <div
                      key={`${item.name}-${item.size}`}
                      className="flex justify-between gap-3 text-sm"
                    >
                      <span className="text-stone-300">
                        {item.qty}× {item.name}
                        {showSize ? ` (${item.size})` : ""}
                      </span>
                      <span className="text-stone-100 font-medium tabular-nums shrink-0">
                        {formatPrice(parsePrice(item.price) * item.qty)}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="space-y-2.5 text-sm mb-6">
                <div className="flex justify-between text-stone-400">
                  <span>Subtotal</span>
                  <span className="text-stone-200 tabular-nums">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-stone-400">
                  <span>Delivery Fee</span>
                  <span
                    className={`tabular-nums ${
                      deliveryFee === 0 ? "text-emerald-400 font-medium" : "text-stone-200"
                    }`}
                  >
                    {deliveryFee === 0 ? "Free" : formatPrice(deliveryFee)}
                  </span>
                </div>
                <div className="pt-4 border-t border-white/[0.08] flex justify-between items-baseline">
                  <span className="font-semibold text-stone-100">Total</span>
                  <span className="font-display text-2xl font-bold text-yellow-400 tabular-nums">
                    {formatPrice(grandTotal)}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full h-12 rounded-xl bg-yellow-500 text-stone-950 font-semibold text-sm hover:bg-yellow-400 disabled:opacity-60 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                {loading ? "Placing Order..." : `Place Order · ${formatPrice(grandTotal)}`}
              </button>

              <p className="text-xs text-stone-500 text-center mt-4 leading-relaxed">
                By placing your order, you agree to our{" "}
                <Link href="/terms" className="underline hover:text-stone-300">
                  Terms of Service
                </Link>
                .
              </p>
            </aside>
          </form>
        )}
      </div>
    </div>
  );
}