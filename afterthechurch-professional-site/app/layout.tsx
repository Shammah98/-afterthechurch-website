import type { Metadata } from "next";
import { SITE_URL } from "@/lib/seo";
import { Cormorant_Garamond, Source_Sans_3 } from "next/font/google";
import SiteAnalytics from "@/components/SiteAnalytics";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuickExit from "@/components/QuickExit";
import FloatingContactChat from "@/components/FloatingContactChat";
import "./globals.css";
import "./cosmic-theme.css";
import "./cosmic-visibility.css";
import "./footer-polish.css";
import "./safety-pink-fix.css";
import "./healing-theme.css";
import "./home-refresh.css";
import "./contact/contact.css";
import "./floating-contact-chat.css";
import "./story-search.css";
import "./analytics.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["500", "600", "700"],
  display: "swap"
});

const sans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "AfterTheChurch | Practical support after religious harm",
    template: "%s | AfterTheChurch"
  },
  description:
    "Religiously neutral educational resources, survivor stories and privacy-controlled story submission for people affected by harm in religious settings.",
  openGraph: {
    title: "AfterTheChurch",
    description: "Practical support for people rebuilding life after religious harm.",
    type: "website",
    images: ["/images/group-field.jpg"]
  },
  twitter: {
    card: "summary_large_image",
    title: "AfterTheChurch",
    description: "Practical support for people rebuilding life after religious harm.",
    images: ["/images/group-field.jpg"]
  }
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a className="skipLink" href="#main-content">Skip to main content</a>
        <Header />
        <main id="main-content">{children}</main>
        <SiteAnalytics />
        <Footer />
        <FloatingContactChat />
        <QuickExit />
      </body>
    </html>
  );
}
