"use client";

import { siteConfig } from "@/lib/siteConfig";
import { getWhatsAppUrl, isWhatsAppConfigured } from "@/lib/utils";

const footerLinks = {
  shop: [
    { label: "Shop Plushé", href: "#plushe" },
    { label: "Shop Silk Drip", href: "#silkdrip" },
    { label: "The Duo Bundle", href: "#shop" },
  ],
  company: [
    { label: "About Vellure", href: "#why-vellure" },
    { label: "Contact", href: "#contact" },
    { label: "FAQs", href: "#faq" },
  ],
  legal: [
    { label: "Shipping Information", href: "#faq" },
    { label: "Refund Policy", href: "#faq" },
    { label: "Privacy Policy", href: "#" },
    { label: "Terms & Conditions", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer id="contact" className="relative bg-deep-plum text-white overflow-hidden">
      {/* Top wave */}
      <div className="wave-divider">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none">
          <path
            d="M0,30 C240,60 480,0 720,30 C960,60 1200,0 1440,30 L1440,0 L0,0 Z"
            fill="var(--cream-ivory)"
          />
        </svg>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10 mb-14">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-3xl font-bold tracking-wider mb-3">
              {siteConfig.brand.name}
            </h2>
            <p className="text-white/60 font-display italic text-sm mb-6">
              {siteConfig.brand.tagline}
            </p>
            <p className="text-white/50 text-sm leading-relaxed mb-6 max-w-xs">
              Intimate wellness with the beauty, privacy and care you deserve.
              Made for Nigerian women who value confidence and clarity.
            </p>

            {/* Social links */}
            <div className="flex gap-4">
              <a
                href={siteConfig.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-electric-pink/30 transition-colors"
                aria-label="Instagram"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              {isWhatsAppConfigured && (
              <a
                href={getWhatsAppUrl("Hi Vellure!")}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-green-500/30 transition-colors"
                aria-label="WhatsApp"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" fillRule="evenodd" clipRule="evenodd" />
                </svg>
              </a>
              )}
            </div>
          </div>

          {/* Link columns */}
          <div>
            <h3 className="font-display font-bold text-sm tracking-wider uppercase mb-4 text-honey-gold">
              Shop
            </h3>
            <ul className="space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/60 text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold text-sm tracking-wider uppercase mb-4 text-honey-gold">
              Company
            </h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/60 text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold text-sm tracking-wider uppercase mb-4 text-honey-gold">
              Legal
            </h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/60 text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/40">
          <div className="flex flex-col gap-1 items-center md:items-start">
            <p>&copy; {new Date().getFullYear()} {siteConfig.brand.name}. All rights reserved.</p>
            {siteConfig.compliance.nafdacNumber && (
              <p className="text-xs">NAFDAC reg. no. {siteConfig.compliance.nafdacNumber}</p>
            )}
            {siteConfig.contact.businessName && (
              <p className="text-xs">{siteConfig.contact.businessName}</p>
            )}
            {siteConfig.contact.businessAddress && (
              <p className="text-xs">{siteConfig.contact.businessAddress}</p>
            )}
            {siteConfig.contact.businessPhone && (
              <p className="text-xs">{siteConfig.contact.businessPhone}</p>
            )}
          </div>
          <p className="text-xs max-w-md md:text-right">
            Plushé and Silk Drip are oral syrups. This page is not medical
            advice. Speak to a pharmacist or doctor before use if you are
            pregnant, breastfeeding, taking medication or managing a health
            condition.
          </p>
        </div>
      </div>
    </footer>
  );
}
