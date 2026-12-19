declare global {
  interface Window {
    fbq: (...args: unknown[]) => void;
  }
}

export function trackOrderPlaced(quantity: number): void {
  if (typeof window === "undefined" || typeof window.fbq !== "function") return;
  window.fbq("track", "Purchase", {
    value: 25000 * quantity,
    currency: "NGN",
  });
}
