"use client";

import { useState, useEffect } from "react";
import { siteConfig } from "@/lib/siteConfig";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "The Collection", href: "#collection" },
  { label: "Meet Plushé", href: "#plushe" },
  { label: "Meet Silk Drip", href: "#silkdrip" },
  { label: "Why Vellure", href: "#why-vellure" },
  { label: "FAQs", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "relative transition-all duration-500",
        scrolled
          ? "bg-cream-ivory/95 backdrop-blur-md shadow-lg shadow-electric-pink/5"
          : "bg-transparent"
      )}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#" className="flex-shrink-0 group" aria-label="Vellure home">
            <span
              className={cn(
                "font-display text-2xl md:text-3xl font-bold tracking-wider transition-colors duration-300",
                scrolled ? "text-deep-plum" : "text-white"
              )}
            >
              {siteConfig.brand.name}
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  "px-3 py-2 text-sm font-medium rounded-full transition-all duration-300 hover:bg-electric-pink/10",
                  scrolled
                    ? "text-deep-plum hover:text-electric-pink"
                    : "text-white/90 hover:text-white"
                )}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#shop"
              className="ml-3 px-6 py-2.5 bg-gradient-to-r from-electric-pink to-berry-magenta text-white text-sm font-semibold rounded-full hover:shadow-lg hover:shadow-electric-pink/30 transition-all duration-300 hover:scale-105"
            >
              Shop Now
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={cn(
              "lg:hidden relative w-10 h-10 flex items-center justify-center rounded-full transition-colors",
              scrolled ? "text-deep-plum" : "text-white"
            )}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <div className="w-6 h-5 relative flex flex-col justify-between">
              <span
                className={cn(
                  "block h-0.5 rounded-full transition-all duration-300 origin-center",
                  scrolled ? "bg-deep-plum" : "bg-white",
                  menuOpen && "rotate-45 translate-y-[9px]"
                )}
              />
              <span
                className={cn(
                  "block h-0.5 rounded-full transition-all duration-300",
                  scrolled ? "bg-deep-plum" : "bg-white",
                  menuOpen && "opacity-0 scale-x-0"
                )}
              />
              <span
                className={cn(
                  "block h-0.5 rounded-full transition-all duration-300 origin-center",
                  scrolled ? "bg-deep-plum" : "bg-white",
                  menuOpen && "-rotate-45 -translate-y-[9px]"
                )}
              />
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <div
        className={cn(
          "lg:hidden absolute top-full left-0 right-0 h-screen bg-cream-ivory/98 backdrop-blur-xl transition-all duration-500",
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        )}
      >
        <div className="flex flex-col items-center justify-center h-full gap-6 pb-20">
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-deep-plum text-2xl font-display font-semibold tracking-wide hover:text-electric-pink transition-colors"
              style={{ transitionDelay: menuOpen ? `${i * 60}ms` : "0ms" }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#shop"
            onClick={() => setMenuOpen(false)}
            className="mt-4 px-10 py-3.5 bg-gradient-to-r from-electric-pink to-berry-magenta text-white text-lg font-semibold rounded-full hover:shadow-xl transition-all"
          >
            Shop Now
          </a>
        </div>
      </div>
    </header>
  );
}
