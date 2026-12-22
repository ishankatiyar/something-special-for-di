import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Dancing_Script, Lora, Noto_Serif_Devanagari } from "next/font/google";
import { content } from "@/content/personal-content";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-lora",
  display: "swap",
});

const dancing = Dancing_Script({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-dancing",
  display: "swap",
});

const devanagari = Noto_Serif_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500"],
  variable: "--font-deva-serif",
  display: "swap",
});

// Set NEXT_PUBLIC_SITE_URL when building for your real domain so link
// previews can find the share image, e.g. https://pyari-di.pages.dev
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: content.site.title,
  // Deliberately generic — no personal letters appear in link previews.
  description: content.site.shareDescription,
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
  openGraph: {
    title: content.site.title,
    description: content.site.shareDescription,
    type: "website",
    // A generic lotus image — never a personal letter. Replace public/og-image.png if you like (1200×630).
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: content.site.shareDescription }],
  },
  twitter: {
    card: "summary_large_image",
    title: content.site.title,
    description: content.site.shareDescription,
    images: ["/og-image.png"],
  },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#FAF7F0",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${lora.variable} ${dancing.variable} ${devanagari.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
