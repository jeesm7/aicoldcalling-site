import { ArticleSchema } from "@/components/ArticleSchema";
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'AI Outbound Calling ROI: What to Realistically Expect in 2026',
  description: 'A realistic breakdown of AI outbound calling ROI. Covers cost per call, conversion rates, time savings, and how to calculate whether AI calling makes sense for your business.',
  keywords: 'ai outbound calling roi, ai calling roi, ai cold calling cost, ai sdr roi, voice ai roi calculator, ai calling return on investment',
  authors: [{ name: 'Duvox Team' }],
  openGraph: {
    images: [{ url: "/logo-transparent.png", width: 800, height: 800, alt: "Duvox" }],
    title: 'AI Outbound Calling ROI: What to Realistically Expect in 2026',
    description: 'Real numbers on AI outbound calling costs, conversion rates, and return on investment.',
    url: 'https://aicoldcallingsoftware.com/blog/ai-outbound-calling-roi',
    siteName: 'Duvox - AI Cold Calling Software',
    locale: 'en_US',
    type: 'article',
  },
  twitter: {
    images: ["/logo-transparent.png"],
    card: 'summary',
    title: 'AI Outbound Calling ROI: What to Realistically Expect in 2026',
    description: 'Real numbers on AI outbound calling costs, conversion rates, and return on investment.',
  },
  alternates: {
    canonical: 'https://aicoldcallingsoftware.com/blog/ai-outbound-calling-roi',
  },
}

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ArticleSchema metadata={metadata} published="2026-03-04" modified="2026-12-12" />
      {children}
    </>
  );
}
