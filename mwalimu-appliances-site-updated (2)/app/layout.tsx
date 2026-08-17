import type { Metadata } from "next";
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WhatsAppButton from "@/components/WhatsAppButton";
import ThemeScript from "@/components/ThemeScript";
import { BRAND } from "@/lib/constants";

export const metadata: Metadata = {
  metadataBase: new URL("https://mwalimuappliances.co.ke"),
  title: {
    default: `${BRAND.name} | Industrial Appliance Repair, Rift Valley & Central Kenya`,
    template: `%s | ${BRAND.name}`,
  },
  description:
    "Mwalimu Appliances Limited delivers expert repair, installation and maintenance of industrial and commercial appliances — refrigeration, air conditioning and electrical diagnostics across Rift Valley and Central Kenya.",
  keywords: [
    "industrial appliance repair Kenya",
    "refrigeration repair Rift Valley",
    "air conditioning services Central Kenya",
    "commercial appliance maintenance",
    "electrical diagnostics Kenya",
  ],
  openGraph: {
    title: `${BRAND.name} | Expert Care. Lasting Performance.`,
    description:
      "Professional repair, installation and maintenance of industrial and home appliances across Rift Valley and Central Kenya.",
    siteName: BRAND.name,
    locale: "en_KE",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
        <style>{`
          :root {
            --font-display: 'Space Grotesk', sans-serif;
            --font-body: 'IBM Plex Sans', sans-serif;
            --font-mono: 'IBM Plex Mono', monospace;
          }
        `}</style>
      </head>
      <body className="antialiased font-body">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-gold focus:text-navy-900 focus:px-4 focus:py-2 focus:rounded-md focus:font-semibold"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
        <WhatsAppButton />
      </body>
    </html>
  );
}
