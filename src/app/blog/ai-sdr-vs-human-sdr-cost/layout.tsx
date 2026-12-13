import { ArticleSchema } from "@/components/ArticleSchema";
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'AI SDR vs Human SDR: The Real Cost Breakdown for 2026',
  description: 'A detailed cost comparison of AI SDRs versus human SDRs. Covers salary, tools, overhead, per-call costs, and total cost of ownership for outbound sales teams.',
  keywords: 'ai sdr vs human sdr cost, ai sdr cost, human sdr cost, ai sales rep cost comparison, sdr cost breakdown 2026',
  authors: [{ name: 'Duvox Team' }],
  openGraph: {
    images: [{ url: "/logo-transparent.png", width: 800, height: 800, alt: "Duvox" }],
    title: 'AI SDR vs Human SDR: The Real Cost Breakdown for 2026',
    description: 'Detailed cost comparison of AI SDRs versus human SDRs for outbound sales.',
    url: 'https://aicoldcallingsoftware.com/blog/ai-sdr-vs-human-sdr-cost',
    siteName: 'Duvox - AI Cold Calling Software',
    locale: 'en_US',
    type: 'article',
  },
  twitter: {
    images: ["/logo-transparent.png"],
    card: 'summary',
    title: 'AI SDR vs Human SDR: The Real Cost Breakdown for 2026',
    description: 'Detailed cost comparison: AI SDRs vs human SDRs for outbound sales.',
  },
  alternates: {
    canonical: 'https://aicoldcallingsoftware.com/blog/ai-sdr-vs-human-sdr-cost',
  },
}

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ArticleSchema metadata={metadata} published="2026-03-04" />
      {children}
    </>
  );
}
