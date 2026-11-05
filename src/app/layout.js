import { DM_Sans, Syne } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { GoogleAnalytics } from "@next/third-parties/google";
import NextTopLoader from "nextjs-toploader";
import { preconnect } from "react-dom";

import { buildOrganizationSchema, buildWebsiteSchema } from "@/lib/seo/schema";
import JsonLd from "@/lib/seo/JsonLd";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

export const metadata = {
  title: "UpcomingOffer India's Deals Feed",
  description: "Verified loot deals, coupons and offers updated every hour.",
};

const gaId = process.env.NEXT_PUBLIC_GA_ID;

export default function RootLayout({ children }) {
  preconnect("https://m.media-amazon.com");
  return (
    <html
      lang="en"
      style={{ scrollBehavior: "auto" }}
      className={`${dmSans.variable} ${syne.variable}`}
    >
      <body className="min-h-screen flex flex-col justify-between">
        <NextTopLoader
          color="var(--color-brand)"
          height={5}
          showSpinner={false}
          shadow={false}
          crawl={true}
          speed={200}
          zIndex={9999}
        />
        <JsonLd data={buildOrganizationSchema()} />
        <JsonLd data={buildWebsiteSchema()} />

        <Header />

        <main className="flex-1">{children}</main>

        <Footer />

        {gaId && <GoogleAnalytics gaId={gaId} />}
      </body>
    </html>
  );
}
