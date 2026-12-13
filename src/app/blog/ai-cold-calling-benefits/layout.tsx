import { ArticleSchema } from "@/components/ArticleSchema";
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '7 Benefits of AI Cold Calling That Change Your Sales Pipeline',
  description: 'Discover the 7 key benefits of AI cold calling: faster qualification, higher conversion rates, 24/7 operation, cost savings, zero fatigue, better data, and 10x scale. Real numbers from 2026 deployments.',
  keywords: 'benefits of ai cold calling, ai cold calling advantages, ai sales benefits, automated cold calling, ai sdr benefits, cold calling automation',
  authors: [{ name: 'Duvox Team' }],
  openGraph: {
    images: [{ url: "/logo-transparent.png", width: 800, height: 800, alt: "Duvox" }],
    title: '7 Benefits of AI Cold Calling That Change Your Sales Pipeline',
    description: 'How AI cold calling gives you a competitive edge in 2026.',
    url: 'https://aicoldcallingsoftware.com/blog/ai-cold-calling-benefits',
    siteName: 'Duvox - AI Cold Calling Software',
    locale: 'en_US',
    type: 'article',
  },
  twitter: {
    images: ["/logo-transparent.png"],
    card: 'summary',
    title: '7 Benefits of AI Cold Calling That Change Your Sales Pipeline',
    description: 'Discover the 7 key benefits of AI cold calling: faster qualification, higher conversion rates, 24/7 operation, cost savings, zero fatigue, better data, and 10x scale.',
  },
  alternates: {
    canonical: 'https://aicoldcallingsoftware.com/blog/ai-cold-calling-benefits',
  },
}

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <ArticleSchema metadata={metadata} published="2026-02-19" />
      {children}
    </>
  );
}
