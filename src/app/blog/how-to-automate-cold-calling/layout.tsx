import { ArticleSchema } from "@/components/ArticleSchema";
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'How to Automate Cold Calling: A Step-by-Step Guide for 2026',
  description: 'Learn how to automate cold calling with AI voice agents. This step-by-step guide covers choosing software, building scripts, launching campaigns, and measuring ROI for automated outbound calling.',
  keywords: 'how to automate cold calling, automate cold calling, cold calling automation, ai cold calling setup, automated outbound calling, cold call automation guide',
  authors: [{ name: 'Duvox Team' }],
  openGraph: {
    images: [{ url: "/logo-transparent.png", width: 800, height: 800, alt: "Duvox" }],
    title: 'How to Automate Cold Calling: A Step-by-Step Guide for 2026',
    description: 'The complete playbook for automating cold calling with AI voice agents in 2026.',
    url: 'https://aicoldcallingsoftware.com/blog/how-to-automate-cold-calling',
    siteName: 'Duvox - AI Cold Calling Software',
    locale: 'en_US',
    type: 'article',
  },
  twitter: {
    images: ["/logo-transparent.png"],
    card: 'summary',
    title: 'How to Automate Cold Calling: A Step-by-Step Guide for 2026',
    description: 'Learn how to automate cold calling with AI voice agents. Covers choosing software, building scripts, launching campaigns, and measuring ROI.',
  },
  alternates: {
    canonical: 'https://aicoldcallingsoftware.com/blog/how-to-automate-cold-calling',
  },
}

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <ArticleSchema metadata={metadata} published="2026-02-27" />
      {children}
    </>
  );
}
