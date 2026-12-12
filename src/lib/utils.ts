import { siteConfig } from "./siteConfig";

export function getWhatsAppUrl(message: string): string {
  const phone = siteConfig.contact.whatsapp.replace(/[^0-9]/g, "");
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function formatPrice(price: string | number | null): string {
  if (price === null) return "₦[PRICE]";
  if (typeof price === "number") {
    return "₦" + price.toLocaleString("en-NG");
  }
  if (price.startsWith("[")) return "₦" + price;
  return price;
}

export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}
