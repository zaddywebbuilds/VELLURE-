"use client";

import { useState, useEffect, useRef } from "react";
import { formatPrice } from "@/lib/utils";
import { siteConfig } from "@/lib/siteConfig";

export default function MobileStickyBar() {
  const [scrolled, setScrolled] = useState(false);
  const [formVisible, setFormVisible] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });

    // Hide when the order form is in view so it doesn't overlap the form.
    const form = document.getElementById("order");
    if (form) {
      observerRef.current = new IntersectionObserver(
        ([entry]) => setFormVisible(entry.isIntersecting),
        { threshold: 0.1 }
      );
      observerRef.current.observe(form);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      observerRef.current?.disconnect();
    };
  }, []);

  if (!scrolled || formVisible) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white/95 backdrop-blur-md border-t border-electric-pink/10 shadow-lg"
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      <div className="px-4 py-3">
        <a
          href="#order"
          className="flex items-center justify-center w-full py-3.5 bg-gradient-to-r from-electric-pink to-berry-magenta text-white font-bold text-sm rounded-full hover:shadow-lg transition-shadow"
        >
          PLACE ORDER &mdash; {formatPrice(siteConfig.products.set.price)}
        </a>
      </div>
    </div>
  );
}
