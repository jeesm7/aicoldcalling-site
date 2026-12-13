import { ArticleSchema } from "@/components/ArticleSchema";
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'AI Cold Calling for Mortgage Leads: How Loan Officers Are Closing More in 2026',
  description: 'How mortgage brokers and loan officers use AI cold calling to qualify leads, book appointments, and close more loans. Covers setup, scripts, compliance, and ROI.',
  keywords: 'ai cold calling mortgage, ai cold calling mortgage leads, ai calling for loan officers, mortgage lead generation ai, automated mortgage calls',
  authors: [{ name: 'Duvox Team' }],
  openGraph: {
    images: [{ url: "/logo-transparent.png", width: 800, height: 800, alt: "Duvox" }],
    title: 'AI Cold Calling for Mortgage Leads: How Loan Officers Are Closing More in 2026',
    description: 'The complete guide to using AI voice agents for mortgage lead qualification and appointment booking.',
    url: 'https://aicoldcallingsoftware.com/blog/ai-cold-calling-mortgage-leads',
    siteName: 'Duvox - AI Cold Calling Software',
    locale: 'en_US',
    type: 'article',
  },
  twitter: {
    images: ["/logo-transparent.png"],
    card: 'summary',
    title: 'AI Cold Calling for Mortgage Leads: How Loan Officers Are Closing More in 2026',
    description: 'How mortgage brokers use AI cold calling to qualify leads and book more appointments.',
  },
  alternates: {
    canonical: 'https://aicoldcallingsoftware.com/blog/ai-cold-calling-mortgage-leads',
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
