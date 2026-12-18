import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import MetaPixel from "@/components/MetaPixel";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vellure | Plushé & Silk Drip | Intimate Wellness Nigeria",
  description:
    "Discover Vellure, a colorful intimate-wellness collection featuring Plushé and Silk Drip. Explore product details and shop with confidence.",
  keywords: [
    "Vellure",
    "Plushé",
    "Silk Drip",
    "intimate wellness",
    "Nigeria",
    "women's wellness",
  ],
  openGraph: {
    title: "Vellure | Plushé & Silk Drip | Intimate Wellness Nigeria",
    description:
      "Discover Vellure, a colorful intimate-wellness collection featuring Plushé and Silk Drip.",
    type: "website",
    locale: "en_NG",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="font-body bg-cream-ivory text-vellure-text antialiased">
        {children}
        <MetaPixel />
      </body>
    </html>
  );
}
