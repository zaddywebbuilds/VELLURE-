"use client";

import { useMemo, useState } from "react";
import { m } from "framer-motion";
import { siteConfig } from "@/lib/siteConfig";
import { formatPrice, getWhatsAppUrl, isWhatsAppConfigured } from "@/lib/utils";

type Selection = "plushe" | "silkDrip" | "both";

type Errors = Partial<
  Record<"fullName" | "phone" | "city" | "landmark" | "quantity", string>
>;

const { plushe, silkDrip } = siteConfig.products;
const UNIT = siteConfig.pricing.unitPrice;

// Nigerian numbers: 0803..., +234803..., 234803..., with spaces or dashes allowed.
function isValidNigerianPhone(raw: string): boolean {
  const digits = raw.replace(/[^\d]/g, "");
  if (/^0\d{10}$/.test(digits)) return true;
  if (/^234\d{10}$/.test(digits)) return true;
  return false;
}

export default function OrderSection() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [landmark, setLandmark] = useState("");
  const [selection, setSelection] = useState<Selection>("plushe");
  const [qtyPlushe, setQtyPlushe] = useState(1);
  const [qtySilkDrip, setQtySilkDrip] = useState(1);
  const [errors, setErrors] = useState<Errors>({});
  const [blocked, setBlocked] = useState(false);

  const lines = useMemo(() => {
    const out: { name: string; qty: number; amount: number }[] = [];
    if (selection === "plushe" || selection === "both") {
      out.push({ name: plushe.name, qty: qtyPlushe, amount: qtyPlushe * UNIT });
    }
    if (selection === "silkDrip" || selection === "both") {
      out.push({
        name: silkDrip.name,
        qty: qtySilkDrip,
        amount: qtySilkDrip * UNIT,
      });
    }
    return out;
  }, [selection, qtyPlushe, qtySilkDrip]);

  const subtotal = lines.reduce((sum, l) => sum + l.amount, 0);

  function validate(): Errors {
    const next: Errors = {};
    if (!fullName.trim()) next.fullName = "Please enter your full name.";
    if (!phone.trim()) next.phone = "Please enter your phone number.";
    else if (!isValidNigerianPhone(phone))
      next.phone = "Enter a Nigerian number, like 0803 123 4567.";
    if (!city.trim()) next.city = "Please enter your city.";
    if (!landmark.trim())
      next.landmark = "Please enter your nearest bus stop or landmark.";

    const qtys =
      selection === "both"
        ? [qtyPlushe, qtySilkDrip]
        : selection === "plushe"
          ? [qtyPlushe]
          : [qtySilkDrip];
    if (qtys.some((q) => !Number.isInteger(q) || q < 1))
      next.quantity = "Quantity must be at least 1.";

    return next;
  }

  function buildMessage(): string {
    const productLines = lines
      .map((l) => `${l.name} x ${l.qty} = ${formatPrice(l.amount)}`)
      .join("\n");

    return [
      siteConfig.order.messageTitle,
      "",
      `Customer Name: ${fullName.trim()}`,
      `Phone Number: ${phone.trim()}`,
      `City: ${city.trim()}`,
      `Nearest Bus Stop: ${landmark.trim()}`,
      "",
      productLines,
      `Unit Price: ${formatPrice(UNIT)}`,
      `Subtotal: ${formatPrice(subtotal)}`,
      "Delivery Fee: To be confirmed",
      "",
      "Please confirm my order total, delivery fee and delivery arrangements.",
    ].join("\n");
  }

  // The entered details stay on screen; a failed check only surfaces messages.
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
    // Sending to the placeholder number would open an empty chat with a
    // stranger, so the order is held until a real number is configured.
    if (!isWhatsAppConfigured) {
      setBlocked(true);
      return;
    }
    window.open(getWhatsAppUrl(buildMessage()), "_blank", "noopener,noreferrer");
  }

  const inputClass =
    "w-full rounded-xl border border-electric-pink/25 bg-white px-4 py-3 text-vellure-text placeholder:text-vellure-text-secondary/50 focus:border-electric-pink focus:outline-none focus:ring-2 focus:ring-electric-pink/25 transition";

  return (
    <section
      id="order"
      className="relative py-12 md:py-16 overflow-hidden bg-gradient-to-br from-plushe-blush/60 via-cream-ivory to-soft-lilac/40 scroll-mt-28"
    >
      <div className="absolute top-10 -right-20 w-80 h-80 bg-electric-pink/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 -left-20 w-72 h-72 bg-orchid-purple/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <m.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-electric-pink text-sm font-semibold tracking-[0.25em] uppercase mb-4"
          >
            Order
          </m.p>
          <m.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-deep-plum leading-tight mb-4"
          >
            {siteConfig.order.heading}
          </m.h2>
          <m.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-vellure-text-secondary text-lg max-w-xl mx-auto"
          >
            {siteConfig.order.subheading}
          </m.p>
        </div>

        <m.form
          noValidate
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.7 }}
          className="bg-white rounded-3xl shadow-xl shadow-electric-pink/10 border border-electric-pink/10 overflow-hidden"
        >
          <div className="h-2 bg-gradient-to-r from-plushe-pink via-electric-pink to-orchid-purple" />

          <div className="p-6 sm:p-8 md:p-10 space-y-6">
            {/* Product choice */}
            <fieldset>
              <legend className="block text-sm font-semibold text-deep-plum mb-3">
                Which would you like?
              </legend>
              <div className="grid sm:grid-cols-3 gap-3">
                {(
                  [
                    { id: "plushe", label: plushe.name, note: formatPrice(UNIT) },
                    { id: "silkDrip", label: silkDrip.name, note: formatPrice(UNIT) },
                    { id: "both", label: "Both products", note: `from ${formatPrice(UNIT * 2)}` },
                  ] as const
                ).map((opt) => (
                  <label
                    key={opt.id}
                    className={`cursor-pointer rounded-2xl border-2 px-4 py-4 text-center transition ${
                      selection === opt.id
                        ? "border-electric-pink bg-electric-pink/5 shadow-sm"
                        : "border-electric-pink/15 hover:border-electric-pink/40"
                    }`}
                  >
                    <input
                      type="radio"
                      name="selection"
                      value={opt.id}
                      checked={selection === opt.id}
                      onChange={() => setSelection(opt.id)}
                      className="sr-only"
                    />
                    <span className="block font-display font-bold text-deep-plum">
                      {opt.label}
                    </span>
                    <span className="block text-sm text-vellure-text-secondary mt-1">
                      {opt.note}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            {/* Quantities */}
            <div className="grid sm:grid-cols-2 gap-4">
              {(selection === "plushe" || selection === "both") && (
                <QuantityField
                  label={`${plushe.name} quantity`}
                  value={qtyPlushe}
                  onChange={setQtyPlushe}
                />
              )}
              {(selection === "silkDrip" || selection === "both") && (
                <QuantityField
                  label={`${silkDrip.name} quantity`}
                  value={qtySilkDrip}
                  onChange={setQtySilkDrip}
                />
              )}
            </div>
            {errors.quantity && <FieldError>{errors.quantity}</FieldError>}

            {/* Customer details */}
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
                id="city"
                label="City"
                value={city}
                onChange={setCity}
                error={errors.city}
                autoComplete="address-level2"
                placeholder="Lagos"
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

            {/* Order summary */}
            <div className="rounded-2xl bg-gradient-to-br from-plushe-blush/50 to-soft-lilac/30 border border-electric-pink/15 p-5">
              <h3 className="font-display font-bold text-deep-plum mb-3">
                Order summary
              </h3>
              <dl className="space-y-2 text-sm">
                {lines.map((l) => (
                  <div key={l.name} className="flex justify-between gap-4">
                    <dt className="text-vellure-text-secondary">
                      {l.name} &times; {l.qty}
                    </dt>
                    <dd className="font-medium text-deep-plum">
                      {formatPrice(l.amount)}
                    </dd>
                  </div>
                ))}
                <div className="flex justify-between gap-4 pt-2 border-t border-electric-pink/15">
                  <dt className="font-semibold text-deep-plum">Subtotal</dt>
                  <dd className="font-display text-xl font-bold text-deep-plum">
                    {formatPrice(subtotal)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-vellure-text-secondary">Delivery</dt>
                  <dd className="text-vellure-text-secondary italic">
                    Confirmed on WhatsApp
                  </dd>
                </div>
              </dl>
            </div>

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
              Tapping Place Order opens WhatsApp with your details filled in.
              Your order is only received once you send that message and we
              confirm it.
            </p>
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
      {error && <FieldError>{error}</FieldError>}
    </div>
  );
}

function QuantityField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
}) {
  return (
    <div>
      <span className="block text-sm font-semibold text-deep-plum mb-2">
        {label}
      </span>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => onChange(Math.max(1, value - 1))}
          aria-label={`Reduce ${label}`}
          className="w-11 h-11 rounded-full border-2 border-electric-pink/25 text-electric-pink text-xl font-bold hover:bg-electric-pink/5 transition"
        >
          &minus;
        </button>
        <input
          type="number"
          min={1}
          step={1}
          value={value}
          onChange={(e) => {
            const n = parseInt(e.target.value, 10);
            onChange(Number.isNaN(n) ? 1 : Math.max(1, n));
          }}
          aria-label={label}
          className="w-20 text-center rounded-xl border border-electric-pink/25 bg-white px-2 py-3 font-semibold text-deep-plum focus:border-electric-pink focus:outline-none focus:ring-2 focus:ring-electric-pink/25"
        />
        <button
          type="button"
          onClick={() => onChange(value + 1)}
          aria-label={`Increase ${label}`}
          className="w-11 h-11 rounded-full border-2 border-electric-pink/25 text-electric-pink text-xl font-bold hover:bg-electric-pink/5 transition"
        >
          +
        </button>
      </div>
    </div>
  );
}

function FieldError({ children }: { children: React.ReactNode }) {
  return (
    <p data-order-error className="mt-2 text-sm text-red-600">
      {children}
    </p>
  );
}
