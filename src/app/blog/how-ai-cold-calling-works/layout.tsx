import { ArticleSchema } from "@/components/ArticleSchema";
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'How AI Cold Calling Works: A Technical Breakdown',
  description: 'A deep dive into the technology behind AI cold calling. From speech recognition to natural language processing, here is how AI voice agents make outbound calls.',
  keywords: 'how ai cold calling works, ai cold calling technology, voice ai, speech recognition, natural language processing, ai voice agents, automated calling, ai sdr',
  authors: [{ name: 'Duvox Team' }],
  openGraph: {
    images: [{ url: "/logo-transparent.png", width: 800, height: 800, alt: "Duvox" }],
    title: 'How AI Cold Calling Works: A Technical Breakdown',
    description: 'A deep dive into the technology behind AI cold calling. From speech recognition to natural language processing, here is how AI voice agents make outbound calls.',
    url: 'https://aicoldcallingsoftware.com/blog/how-ai-cold-calling-works',
    siteName: 'Duvox - AI Cold Calling Software',
    locale: 'en_US',
    type: 'article',
  },
  twitter: {
    images: ["/logo-transparent.png"],
    card: 'summary',
    title: 'How AI Cold Calling Works: A Technical Breakdown',
    description: 'A deep dive into the technology behind AI cold calling. From speech recognition to natural language processing, here is how AI voice agents make outbound calls.',
  },
  alternates: {
    canonical: 'https://aicoldcallingsoftware.com/blog/how-ai-cold-calling-works',
  },
}

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <ArticleSchema metadata={metadata} published="2026-02-16" />
      {children}
    </>
  );
}