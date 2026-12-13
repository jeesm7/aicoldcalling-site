import { ArticleSchema } from "@/components/ArticleSchema";
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'AI Cold Calling for Insurance: How Agents Are Booking More Appointments in 2026',
  description: 'Learn how AI cold calling for insurance works. Discover how insurance agents and agencies use AI voice agents to qualify leads, book appointments, and grow their book of business faster in 2026.',
  keywords: 'ai cold calling for insurance, ai cold calling insurance agents, automated cold calling insurance, ai insurance leads, voice ai for insurance, insurance cold calling software',
  authors: [{ name: 'Duvox Team' }],
  openGraph: {
    images: [{ url: "/logo-transparent.png", width: 800, height: 800, alt: "Duvox" }],
    title: 'AI Cold Calling for Insurance: How Agents Are Booking More Appointments in 2026',
    description: 'How insurance agents and agencies use AI voice agents to qualify leads and book more appointments.',
    url: 'https://aicoldcallingsoftware.com/blog/ai-cold-calling-insurance',
    siteName: 'Duvox - AI Cold Calling Software',
    locale: 'en_US',
    type: 'article',
  },
  twitter: {
    images: ["/logo-transparent.png"],
    card: 'summary',
    title: 'AI Cold Calling for Insurance: How Agents Are Booking More Appointments in 2026',
    description: 'How insurance agents and agencies use AI voice agents to qualify leads and book more appointments.',
  },
  alternates: {
    canonical: 'https://aicoldcallingsoftware.com/blog/ai-cold-calling-insurance',
  },
}

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <ArticleSchema metadata={metadata} published="2026-02-26" />
      {children}
    </>
  );
}
