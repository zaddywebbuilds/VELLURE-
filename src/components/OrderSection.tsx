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

type Errors = Partial<
  Record<"fullName" | "phone" | "state" | "lga" | "landmark", string>
>;

const SET = siteConfig.products.set;

// Nigerian numbers: 0803..., +234803..., 234803..., spaces or dashes allowed.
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

  // Copies the order to the Google Form so it is recorded even if the
  // customer never presses send in WhatsApp. Fire-and-forget by design:
  // Google answers with an opaque response, and a failure here must never
  // stop the customer continuing.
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
    add(cfg.fields.lga, lga.trim());
    add(cfg.fields.landmark, landmark.trim());
    add(cfg.fields.quantity, String(quantity));


    try {
      // sendBeacon survives the tab navigating to WhatsApp.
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
    if (!lga.trim())
      next.lga = "Please enter your local government area.";
    if (!landmark.trim())
      next.landmark = "Please enter your nearest bus stop or landmark.";
    return next;
  }

  function buildMessage(): string {
    return [
      siteConfig.order.messageTitle,
      "",
      `Customer Name: ${fullName.trim()}`,
      `Phone Number: ${phone.trim()}`,
      `State: ${state.trim()}`,
      `Local Govt: ${lga.trim()}`,
      `Nearest Bus Stop: ${landmark.trim()}`,
      "",
      `Product: ${SET.name} (${SET.contents})`,
      `Quantity: ${quantity}`,
      `Price per set: ${formatPrice(SET.price)}`,
      `Subtotal: ${formatPrice(subtotal)}`,
      "Delivery Fee: To be confirmed",
      "",
      "Please confirm my order total, delivery fee and delivery arrangements.",
    ].join("\n");
  }

  // Entered details stay on screen; a failed check only surfaces messages.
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
    // Record the order first, so it reaches the business even if the
    // customer closes WhatsApp without sending.
    const recorded = captureOrder();
    trackOrderPlaced(SET.price * quantity, quantity);

    if (isWhatsAppConfigured) {
      window.open(
        getWhatsAppUrl(buildMessage()),
        "_blank",
        "noopener,noreferrer"
      );
      return;
    }
    // No WhatsApp number yet. If the order was recorded the customer is
    // genuinely done; otherwise nothing reached anyone and we must say so.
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
            {/* What is being bought. There is only one option. */}
            <div className="rounded-2xl border-2 border-electric-pink bg-electric-pink/5 p-4 flex items-center justify-between gap-4">
              <div>
                <p className="font-display font-bold text-deep-plum">
                  {SET.name}
                </p>
                <p className="text-sm text-vellure-text-secondary">
                  {SET.contents}
                </p>
              </div>
              <p className="font-display text-xl font-bold text-deep-plum whitespace-nowrap">
                {formatPrice(SET.price)}
              </p>
            </div>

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
              <Field
                id="lga"
                label="Local government area"
                value={lga}
                onChange={setLga}
                error={errors.lga}
                autoComplete="address-level2"
                placeholder="Ikeja"
                className={inputClass}
              />
              <Field
                id="landmark"
                label="Nearest bus stop or landmark"
                value={landmark}
                onChange={setLandmark}
                error={errors.landmark}
                placeholder="Berger bus stop"
                className={inputClass}
              />
            </div>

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
                    Confirmed when we call
                  </dd>
                </div>
              </dl>
            </div>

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
                  line is not switched on. Please check back shortly, and
                  nothing you entered has been sent anywhere.
                </p>
              </div>
            )}

            <button
              type="submit"
              className="w-full px-8 py-4 bg-gradient-to-r from-electric-pink via-berry-magenta to-orchid-purple text-white font-bold text-lg rounded-full hover:shadow-2xl hover:shadow-electric-pink/30 transition-all duration-300 hover:scale-[1.02]"
            >
              PLACE ORDER
            </button>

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
