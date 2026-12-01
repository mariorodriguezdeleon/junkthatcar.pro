import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { DRAFT_MODE, SITE } from "@/lib/constants";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const liveMetadata: Metadata = {
  title: {
    default: "Junk That Car — We Buy Junk Cars for Cash | Free Towing",
    template: "%s | Junk That Car",
  },
  description:
    "Sell your junk car for top dollar in the Seattle metro area. Free towing, instant quotes, same-day pickup. We buy cars in any condition — running, wrecked, or totaled.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://junkthatcar.pro"),
  keywords: ["junk car removal", "sell junk car", "cash for cars", "free towing", "Seattle", "junk car buyer"],
  icons: {
    icon: "/images/favicon.png",
    shortcut: "/images/favicon.png",
    apple: "/images/favicon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Junk That Car",
    title: "Junk That Car — We Buy Junk Cars for Cash",
    description: "Sell your junk car for top dollar. Free towing, instant quotes, same-day pickup.",
    images: [{ url: "/images/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Junk That Car — We Buy Junk Cars for Cash",
    description: "Sell your junk car for top dollar. Free towing, instant quotes, same-day pickup.",
    images: ["/images/og-image.png"],
  },
  robots: { index: true, follow: true },
};

/*
 * Draft mode (2026-12-01): JTC is not operating, so the site is parked.
 * One placeholder page, no nav, no form, no phone number, and every response
 * carries noindex/nofollow so nothing re-enters the index while it is idle.
 * See DRAFT_MODE in src/lib/constants.ts.
 */
const draftMetadata: Metadata = {
  ...liveMetadata,
  title: `${SITE.name} — site in progress`,
  description: `${SITE.name} is not operating at the moment. This site is intentionally offline until it is.`,
  robots: { index: false, follow: false, nocache: true },
};

export const metadata: Metadata = DRAFT_MODE ? draftMetadata : liveMetadata;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-brand-950 text-slate-100">
        {!DRAFT_MODE && <JsonLd />}
        {!DRAFT_MODE && <Header />}
        <main className="flex-1">{children}</main>
        {!DRAFT_MODE && <Footer />}
      </body>
    </html>
  );
}
