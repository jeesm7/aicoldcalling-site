import { ArticleSchema } from "@/components/ArticleSchema";
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'AI Cold Calling vs Human SDRs: An Honest Comparison for 2026',
  description: 'AI cold calling vs human SDRs compared across cost, speed, conversion rates, scalability, and conversation quality. Real data to help you decide the right mix for your sales team in 2026.',
  keywords: 'ai cold calling vs human sdr, ai vs human sales, automated cold calling comparison, ai sdr vs human sdr, cold calling automation vs manual',
  authors: [{ name: 'Duvox Team' }],
  openGraph: {
    images: [{ url: "/logo-transparent.png", width: 800, height: 800, alt: "Duvox" }],
    title: 'AI Cold Calling vs Human SDRs: An Honest Comparison for 2026',
    description: 'AI cold calling vs human SDRs compared across cost, speed, conversion, and quality. Real data for 2026.',
    url: 'https://aicoldcallingsoftware.com/blog/ai-cold-calling-vs-human-sdr',
    siteName: 'Duvox - AI Cold Calling Software',
    locale: 'en_US',
    type: 'article',
  },
  twitter: {
    images: ["/logo-transparent.png"],
    card: 'summary',
    title: 'AI Cold Calling vs Human SDRs: An Honest Comparison for 2026',
    description: 'AI cold calling vs human SDRs compared across cost, speed, conversion rates, scalability, and conversation quality.',
  },
  alternates: {
    canonical: 'https://aicoldcallingsoftware.com/blog/ai-cold-calling-vs-human-sdr',
  },
}

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <ArticleSchema metadata={metadata} published="2026-02-24" />
      {children}
    </>
  );
}
