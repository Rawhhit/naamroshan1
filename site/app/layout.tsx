import type { Metadata, Viewport } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import JsonLd from "@/components/JsonLd";
import { site } from "@/lib/site";
import "./globals.css";

const sans = Instrument_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-sans", display: "swap" });
const serif = Fraunces({ subsets: ["latin"], style: ["italic"], weight: ["500"], variable: "--font-serif", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "NaamRoshan · Get named by AI", template: "%s · NaamRoshan" },
  description: site.description,
  openGraph: { type: "website", siteName: "NaamRoshan", locale: "en_IN", images: [{ url: "/og.png", width: 1200, height: 627 }] },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#0E0D0A", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <JsonLd data={{
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: "NaamRoshan",
          url: site.url,
          logo: `${site.url}/mark.svg`,
          description: site.description,
          areaServed: { "@type": "Country", name: "India" },
          slogan: site.tagline,
          knowsAbout: ["Answer engine optimisation", "Generative engine optimisation", "Local SEO", "AI search visibility"],
        }} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Reveal />
      </body>
    </html>
  );
}
