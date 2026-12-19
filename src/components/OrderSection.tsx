"use client";

import { useState } from "react";
import { m } from "framer-motion";
import { siteConfig } from "@/lib/siteConfig";
import {
  asset,
  formatPrice,
  getWhatsAppUrl,
  isWhatsAppConfigured,
} from "@/lib/utils";
import { trackOrderPlaced } from "@/lib/pixel";

type Errors = Partial<Record<"fullName" | "phone" | "state", string>>;

const SET = siteConfig.products.set;

function isValidNigerianPhone(raw: string): boolean {
  const digits = raw.replace(/[^\d]/g, "");
  return /^0\d{10}$/.test(digits) || /^234\d{10}$/.test(digits);
}

export default function OrderSection() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [state, setState] = useState("");
  const [lga, setLga] = useState("");
  const [landmark, setLandmark] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [errors, setErrors] = useState<Errors>({});
  const [blocked, setBlocked] = useState(false);
  const [captured, setCaptured] = useState(false);

  const subtotal = quantity * SET.price;
  const { deliveryRangeText, payOnDelivery } = siteConfig.delivery;
  const { nafdacNumber } = siteConfig.compliance;

  function captureOrder(): boolean {
    const cfg = siteConfig.orderCapture;
    if (!cfg.formUrl) return false;

    const body = new FormData();
    const add = (key: string, value: string) => {
      if (key) body.append(key, value);
    };
    add(cfg.fields.fullName, fullName.trim());
    add(cfg.fields.phone, phone.trim());
    add(cfg.fields.state, state.trim());
    // LGA and landmark are optional on the site form. Google Forms requires
    // LGA server-side, so send an empty string; if that causes rejections,
    // mark LGA as optional in the Google Form too.
    add(cfg.fields.lga, lga.trim());
    add(cfg.fields.landmark, landmark.trim());
    add(cfg.fields.quantity, String(quantity));

    try {
      if (navigator.sendBeacon?.(cfg.formUrl, body)) return true;
      void fetch(cfg.formUrl, {
        method: "POST",
        mode: "no-cors",
        body,
        keepalive: true,
      }).catch(() => {});
      return true;
    } catch {
      return false;
    }
  }

  function validate(): Errors {
    const next: Errors = {};
    if (!fullName.trim()) next.fullName = "Please enter your full name.";
    if (!phone.trim()) next.phone = "Please enter your phone number.";
    else if (!isValidNigerianPhone(phone))
      next.phone = "Enter a Nigerian number, like 0803 123 4567.";
    if (!state.trim()) next.state = "Please enter your state.";
    return next;
  }

  function buildMessage(): string {
    const lines = [
      siteConfig.order.messageTitle,
      "",
      `Customer Name: ${fullName.trim()}`,
      `Phone Number: ${phone.trim()}`,
      `State: ${state.trim()}`,
    ];
    if (lga.trim()) lines.push(`Local Govt: ${lga.trim()}`);
    if (landmark.trim()) lines.push(`Nearest Bus Stop: ${landmark.trim()}`);
    lines.push(
      "",
      `Product: ${SET.name} (${SET.contents})`,
      `Quantity: ${quantity}`,
      `Price per set: ${formatPrice(SET.price)}`,
      `Subtotal: ${formatPrice(subtotal)}`,
      "Delivery Fee: To be confirmed",
      "",
      "Please confirm my order total, delivery fee and delivery arrangements."
    );
    return lines.join("\n");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) {
      document
        .querySelector("[data-order-error]")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    trackOrderPlaced(quantity);
    const recorded = captureOrder();

    if (isWhatsAppConfigured) {
      window.open(
        getWhatsAppUrl(buildMessage()),
        "_blank",
        "noopener,noreferrer"
      );
      return;
    }
    if (recorded) setCaptured(true);
    else setBlocked(true);
  }

  const inputClass =
    "w-full rounded-xl border border-electric-pink/25 bg-white px-4 py-3 text-vellure-text placeholder:text-vellure-text-secondary/50 focus:border-electric-pink focus:outline-none focus:ring-2 focus:ring-electric-pink/25 transition";

  return (
    <section
      id="order"
      className="relative py-6 md:py-8 overflow-hidden bg-gradient-to-br from-plushe-blush/60 via-cream-ivory to-soft-lilac/40 scroll-mt-24"
    >
      <div className="absolute top-10 -right-20 w-72 h-72 bg-electric-pink/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 -left-20 w-64 h-64 bg-orchid-purple/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-5">
          <p className="text-electric-pink text-sm font-semibold tracking-[0.25em] uppercase mb-2">
            Order
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-deep-plum leading-tight mb-2">
            {siteConfig.order.heading}
          </h2>
          <p className="text-vellure-text-secondary">
            {siteConfig.order.subheading}
          </p>
        </div>

        <m.form
          noValidate
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl shadow-xl shadow-electric-pink/10 border border-electric-pink/10 overflow-hidden"
        >
          <div className="h-2 bg-gradient-to-r from-plushe-pink via-electric-pink to-orchid-purple" />

          <div className="p-5 sm:p-7 space-y-5">
            {/* What is being ordered */}
            <div className="rounded-2xl border-2 border-electric-pink bg-electric-pink/5 p-4">
              <div className="flex items-center justify-between gap-4 mb-1">
                <div>
                  <p className="font-display font-bold text-deep-plum">
                    {SET.name}
                  </p>
                  <p className="text-sm text-vellure-text-secondary">
                    {SET.contents}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-display text-xl font-bold text-deep-plum whitespace-nowrap">
                    {formatPrice(SET.price)}
                  </p>
                  {nafdacNumber && (
                    <p className="text-xs text-vellure-text-secondary mt-0.5">
                      NAFDAC reg. no. {nafdacNumber}
                    </p>
                  )}
                </div>
              </div>
              <p className="text-xs text-vellure-text-secondary mt-2 leading-relaxed">
                {SET.setAdviceNote || SET.description}
              </p>
            </div>

            {/* Quantity */}
            <div>
              <span className="block text-sm font-semibold text-deep-plum mb-2">
                How many sets?
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  aria-label="Reduce quantity"
                  className="w-11 h-11 rounded-full border-2 border-electric-pink/25 text-electric-pink text-xl font-bold hover:bg-electric-pink/5 transition"
                >
                  &minus;
                </button>
                <input
                  type="number"
                  min={1}
                  step={1}
                  value={quantity}
                  onChange={(e) => {
                    const n = parseInt(e.target.value, 10);
                    setQuantity(Number.isNaN(n) ? 1 : Math.max(1, n));
                  }}
                  aria-label="Quantity"
                  className="w-20 text-center rounded-xl border border-electric-pink/25 bg-white px-2 py-3 font-semibold text-deep-plum focus:border-electric-pink focus:outline-none focus:ring-2 focus:ring-electric-pink/25"
                />
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  aria-label="Increase quantity"
                  className="w-11 h-11 rounded-full border-2 border-electric-pink/25 text-electric-pink text-xl font-bold hover:bg-electric-pink/5 transition"
                >
                  +
                </button>
              </div>
            </div>

            {/* Required fields */}
            <div className="grid sm:grid-cols-2 gap-4">
              <Field
                id="fullName"
                label="Full name"
                value={fullName}
                onChange={setFullName}
                error={errors.fullName}
                autoComplete="name"
                className={inputClass}
              />
              <Field
                id="phone"
                label="Phone number"
                value={phone}
                onChange={setPhone}
                error={errors.phone}
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="0803 123 4567"
                className={inputClass}
              />
              <Field
                id="state"
                label="State"
                value={state}
                onChange={setState}
                error={errors.state}
                autoComplete="address-level1"
                placeholder="Lagos"
                className={inputClass}
              />
            </div>

            {/* Optional fields */}
            <div className="grid sm:grid-cols-2 gap-4">
              <Field
                id="lga"
                label="Local government area (optional)"
                value={lga}
                onChange={setLga}
                autoComplete="address-level2"
                placeholder="Ikeja"
                className={inputClass}
              />
              <Field
                id="landmark"
                label="Nearest bus stop or landmark (optional)"
                value={landmark}
                onChange={setLandmark}
                placeholder="Berger bus stop"
                className={inputClass}
              />
            </div>

            {/* Order summary */}
            <div className="rounded-2xl bg-gradient-to-br from-plushe-blush/50 to-soft-lilac/30 border border-electric-pink/15 p-4">
              <dl className="space-y-1.5 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-vellure-text-secondary">
                    {SET.name} &times; {quantity}
                  </dt>
                  <dd className="font-medium text-deep-plum">
                    {formatPrice(subtotal)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 pt-1.5 border-t border-electric-pink/15">
                  <dt className="font-semibold text-deep-plum">Subtotal</dt>
                  <dd className="font-display text-xl font-bold text-deep-plum">
                    {formatPrice(subtotal)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-vellure-text-secondary">Delivery</dt>
                  <dd className="text-vellure-text-secondary italic">
                    {deliveryRangeText || "Confirmed when we call"}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Success / error states */}
            {captured && (
              <div className="rounded-2xl border border-green-500/30 bg-green-500/10 p-4">
                <p className="text-sm text-deep-plum leading-relaxed">
                  <strong>Order received.</strong> We have your details and
                  will call you on {phone.trim()} to confirm your total and
                  arrange delivery.
                </p>
              </div>
            )}

            {blocked && (
              <div className="rounded-2xl border border-honey-gold/40 bg-honey-gold/10 p-4">
                <p className="text-sm text-deep-plum leading-relaxed">
                  <strong>We cannot take this order yet.</strong> Our ordering
                  line is not switched on. Please check back shortly.
                </p>
              </div>
            )}

            {/* Pay on delivery badge */}
            {payOnDelivery && (
              <div className="flex items-center gap-2 justify-center">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/30 text-green-700 text-xs font-semibold">
                  <svg viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Pay on delivery
                </span>
              </div>
            )}

            {/* Primary submit button */}
            <button
              type="submit"
              className="w-full px-8 py-4 bg-gradient-to-r from-electric-pink via-berry-magenta to-orchid-purple text-white font-bold text-lg rounded-full hover:shadow-2xl hover:shadow-electric-pink/30 transition-all duration-300 hover:scale-[1.02]"
            >
              PLACE ORDER
            </button>

            {/* Secondary WhatsApp button — only shown when number is configured */}
            {isWhatsAppConfigured && (
              <a
                href={getWhatsAppUrl(
                  "Hello, I would like to ask about the VELLURE set."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full px-6 py-3 border-2 border-green-500/40 text-green-700 font-semibold rounded-full hover:bg-green-500/5 transition text-sm"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 shrink-0">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" />
                </svg>
                Chat on WhatsApp first
              </a>
            )}

            <p className="text-xs text-center text-vellure-text-secondary leading-relaxed">
              We will call you on the number you give above to confirm your
              total and the delivery fee for your area. Nothing is paid until
              you have agreed it.
            </p>

            <div className="flex items-center gap-4 pt-1">
              <img
                src={asset("/images/support-private-chat.webp")}
                alt=""
                loading="lazy"
                width={329}
                height={308}
                className="w-14 h-14 rounded-full object-cover shrink-0 shadow-md"
              />
              <p className="text-sm text-vellure-text-secondary leading-relaxed">
                A real person reads your order and replies with the total and
                delivery. No bot, no script, no judgement.
              </p>
            </div>
          </div>
        </m.form>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  className,
  ...rest
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  className: string;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange" | "value" | "id">) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-semibold text-deep-plum mb-2"
      >
        {label}
      </label>
      <input
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
        className={`${className} ${error ? "border-red-400" : ""}`}
        {...rest}
      />
      {error && (
        <p data-order-error className="mt-2 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
