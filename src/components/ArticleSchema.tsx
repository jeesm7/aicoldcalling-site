import type { Metadata } from "next";

export function ArticleSchema({ metadata, published, modified }: {
  metadata: Metadata;
  published: string;
  modified?: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: metadata.title,
    description: metadata.description,
    mainEntityOfPage: metadata.alternates?.canonical,
    datePublished: published,
    dateModified: modified,
    author: { "@type": "Organization", name: "Duvox", url: "https://aicoldcallingsoftware.com/" },
    publisher: { "@type": "Organization", name: "Duvox", logo: "https://aicoldcallingsoftware.com/logo-transparent.png" },
  };

  return (
    <script type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
    />
  );
}
