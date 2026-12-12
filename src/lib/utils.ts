import { siteConfig } from "./siteConfig";

// GitHub Pages serves a project repo from /<repo>/, so every absolute asset
// URL needs that prefix. next.config.ts reads the same variable for basePath.
// Plain <img>/<video> tags are not rewritten by basePath, hence these helpers.
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
  return `${BASE_PATH}${path}`;
}

/** Builds a srcSet from a slug, e.g. "/images/empathy-01" + [640, 1280]. */
export function srcSetFor(base: string, widths: number[]): string {
  return widths.map((w) => `${asset(`${base}-${w}w.webp`)} ${w}w`).join(", ");
}

/** False while siteConfig still holds the placeholder number. */
export const isWhatsAppConfigured = !/x/i.test(siteConfig.contact.whatsapp);

export function getWhatsAppUrl(message: string): string {
  const phone = siteConfig.contact.whatsapp.replace(/[^0-9]/g, "");
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function formatPrice(price: number): string {
  return "₦" + price.toLocaleString("en-NG");
}

export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}
