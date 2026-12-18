type Fbq = (...args: unknown[]) => void;

// Tells Meta an order was placed. Safe to call even if the pixel is blocked.
export function trackOrderPlaced(value: number, quantity: number) {
  try {
    const fbq = (window as unknown as { fbq?: Fbq }).fbq;
    fbq?.("track", "Purchase", {
      value,
      currency: "NGN",
      content_name: "VELLURE Set",
      num_items: quantity,
    });
  } catch {
    // Never let tracking block an order.
  }
}
