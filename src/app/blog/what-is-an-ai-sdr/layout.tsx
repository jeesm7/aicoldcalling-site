import { ArticleSchema } from "@/components/ArticleSchema";
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'What Is an AI SDR? How AI Sales Development Reps Work in 2026',
  description: 'AI SDRs are replacing traditional sales development reps for outbound prospecting. Learn what an AI SDR is, how it works, when to use one, and how it compares to human SDRs.',
  keywords: 'ai sdr, what is an ai sdr, ai sales development representative, ai sales rep, automated sdr, ai outbound sales, ai prospecting',
  authors: [{ name: 'Duvox Team' }],
  openGraph: {
    images: [{ url: "/logo-transparent.png", width: 800, height: 800, alt: "Duvox" }],
    title: 'What Is an AI SDR? How AI Sales Development Reps Work in 2026',
    description: 'AI SDRs are replacing traditional sales development reps for outbound prospecting. Learn what an AI SDR is, how it works, and how it compares to human SDRs.',
    url: 'https://aicoldcallingsoftware.com/blog/what-is-an-ai-sdr',
    siteName: 'Duvox - AI Cold Calling Software',
    locale: 'en_US',
    type: 'article',
  },
  twitter: {
    images: ["/logo-transparent.png"],
    card: 'summary',
    title: 'What Is an AI SDR? How AI Sales Development Reps Work in 2026',
    description: 'AI SDRs are replacing traditional sales development reps for outbound prospecting. Learn what an AI SDR is, how it works, and how it compares to human SDRs.',
  },
  alternates: {
    canonical: 'https://aicoldcallingsoftware.com/blog/what-is-an-ai-sdr',
  },
}

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <ArticleSchema metadata={metadata} published="2026-02-18" />
      {children}
    </>
  );
}
