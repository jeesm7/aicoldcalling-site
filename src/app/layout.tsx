import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const dmSans = localFont({
  src: "../../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  weight: "100 1000",
  variable: "--font-display",
  display: "swap",
});

const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-body",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "../../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2",
  weight: "100 800",
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = "https://aicoldcallingsoftware.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "AI Cold Calling Software | AI SDR for Real Estate | Duvox",
    template: "%s | Duvox",
  },
  description:
    "AI cold calling software that sounds human. Full-duplex voice AI for real estate teams. Your AI SDR calls leads, qualifies them, and books appointments. No robotic pauses. No missed opportunities.",
  keywords: [
    "ai cold calling software",
    "ai cold calling",
    "ai cold calling bot",
    "ai outbound calling software",
    "ai sales calls",
    "ai calling software",
    "ai outbound calling",
    "full duplex voice ai",
    "ai voice agent",
    "real estate ai",
    "ai cold calling real estate",
    "ai appointment setter",
    "ai sdr",
    "retell ai alternative",
    "bland ai alternative",
    "vapi alternative",
  ],
  openGraph: {
    images: [{ url: "/logo-transparent.png", width: 800, height: 800, alt: "Duvox" }],
    title: "AI Cold Calling Software | AI SDR for Real Estate | Duvox",
    description:
      "AI cold calling software that sounds human. Full-duplex voice AI for real estate teams. Your AI SDR calls leads, qualifies them, and books appointments. No robotic pauses. No missed opportunities.",
    url: siteUrl,
    siteName: "Duvox",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    images: ["/logo-transparent.png"],
    card: "summary",
    title: "AI Cold Calling Software | AI SDR for Real Estate | Duvox",
    description:
      "AI cold calling software that sounds human. Full-duplex voice AI for real estate teams. Your AI SDR calls leads, qualifies them, and books appointments. No robotic pauses. No missed opportunities.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Duvox",
    logo: "https://aicoldcallingsoftware.com/logo-transparent.png",
    url: "https://aicoldcallingsoftware.com",
    description: "AI cold calling software with full-duplex voice AI for real estate teams. Calls leads, qualifies them, and books appointments automatically.",
    founder: {
      "@type": "Person",
      name: "Jess Stetson Mason",
      alternateName: "Jess Mason",
      jobTitle: "AI Automation Consultant",
      url: "https://openclawconsultant.com",
    },
    parentOrganization: {
      "@type": "Organization",
      name: "Nova Soft AI",
      url: "https://novasoftai.com",
    },
  };

  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-7V27H27DXN" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-7V27H27DXN');`,
          }}
        />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon-32.png" type="image/png" sizes="32x32" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
