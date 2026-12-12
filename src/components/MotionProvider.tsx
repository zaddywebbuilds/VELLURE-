"use client";

import { useEffect } from "react";
import { LazyMotion, domAnimation } from "framer-motion";
import type { ReactNode } from "react";

// Ships only the DOM animation feature set instead of the whole motion bundle.
// Every animated element on the page uses `m.*`, which needs this provider above it.
export default function MotionProvider({ children }: { children: ReactNode }) {
  // Scroll reveals render at opacity:0 in the static HTML, so on a slow
  // connection a phone can scroll into blank sections before React arrives.
  // globals.css overrides those inline styles until this class lands.
  useEffect(() => {
    document.documentElement.classList.add("hydrated");
  }, []);

  return <LazyMotion features={domAnimation}>{children}</LazyMotion>;
}
