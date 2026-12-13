import { ArticleSchema } from "@/components/ArticleSchema";
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Best AI Cold Calling Software in 2026: An Honest Comparison',
  description: 'A practical comparison of the best AI cold calling software in 2026. Covers features, pricing, voice quality, and which platform fits different use cases.',
  keywords: 'best ai cold calling software, ai cold calling software comparison, ai calling platforms 2026, top ai cold calling tools, ai dialer software',
  authors: [{ name: 'Duvox Team' }],
  openGraph: {
    images: [{ url: "/logo-transparent.png", width: 800, height: 800, alt: "Duvox" }],
    title: 'Best AI Cold Calling Software in 2026: An Honest Comparison',
    description: 'Practical comparison of the top AI cold calling platforms. Features, pricing, and honest takes.',
    url: 'https://aicoldcallingsoftware.com/blog/best-ai-cold-calling-software',
    siteName: 'Duvox - AI Cold Calling Software',
    locale: 'en_US',
    type: 'article',
  },
  twitter: {
    images: ["/logo-transparent.png"],
    card: 'summary',
    title: 'Best AI Cold Calling Software in 2026: An Honest Comparison',
    description: 'Practical comparison of the top AI cold calling platforms.',
  },
  alternates: {
    canonical: 'https://aicoldcallingsoftware.com/blog/best-ai-cold-calling-software',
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
