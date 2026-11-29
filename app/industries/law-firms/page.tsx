import type { Metadata } from 'next';
import LawFirmsPage from '@/page-components/industries/LawFirmsPage';
import { lawFirmsFaqs, buildFaqSchema } from '@/data/industryFaqs';

// ─── SEO Metadata ────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: "Legal AI Governance & Technology Governance for Law Firms | Centience",
  description: "AI governance for legal practice. Client confidentiality protected. Privilege risk managed. ABA and state bar professional responsibility alignment.",
  keywords: ["legal AI governance","law firm AI governance","ABA technology governance","attorney client confidentiality governance","legal cybersecurity governance","law firm data security","state bar technology requirements","legal technology governance","law firm AI compliance","privilege risk AI"],
  alternates: {
    canonical: "https://centience.ai/industries/law-firms",
  },
  openGraph: {
    title: "Legal AI Governance & Technology Governance for Law Firms | Centience",
    description: "Centience governs AI adoption in legal practice — protecting client confidentiality, managing privilege risk, and meeting ABA and state bar professional responsibility requirements. Governance that is run, checked, and documented for law firms deploying AI.",
    url: "https://centience.ai/industries/law-firms",
    type: 'website',
    siteName: 'Centience',
    images: [
      {
        url: "https://centience.ai/og-image.png",
        width: 1200,
        height: 630,
        alt: "Legal AI Governance & Technology Governance for Law Firms | Centience",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Legal AI Governance for Law Firms | Centience",
    description: "AI governance for legal practice. Client confidentiality protected. Privilege risk managed. ABA and state bar professional responsibility alignment.",
    images: ["https://centience.ai/og-image.png"],
  },
};


const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://centience.ai"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Industries",
      "item": "https://centience.ai/industries"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Law Firms",
      "item": "https://centience.ai/industries/law-firms"
    }
  ]
};

const faqSchema = buildFaqSchema(lawFirmsFaqs);

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <LawFirmsPage />
    </>
  );
}
