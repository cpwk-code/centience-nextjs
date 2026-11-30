import type { Metadata } from 'next';
import { buildFaqSchema } from '@/data/industryFaqs';
import { governanceFaqs } from '@/data/serviceFaqs';
import GovernancePage from '@/page-components/GovernancePage';

// ─── SEO Metadata ────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: "Governance & Controls Program for RIAs | Centience",
  description: "Governance & Controls: your infrastructure, security, data and AI controls checked, fixed and evidenced. Included in every engagement, or available on its own.",
  keywords: ["continuous technology governance","managed technology governance","technology governance program","infrastructure governance","cybersecurity governance","AI governance","regulated organizations","ongoing governance program"],
  alternates: {
    canonical: "https://centience.ai/governance",
  },
  openGraph: {
    title: "Governance & Controls Program for RIAs | Centience",
    description: "Governance & Controls: your infrastructure, security, data and AI controls checked, fixed and evidenced. Included in every engagement, or available on its own.",
    url: "https://centience.ai/governance",
    type: 'website',
    siteName: 'Centience',
    images: [
      {
        url: "https://centience.ai/og-image.png",
        width: 1200,
        height: 630,
        alt: "Governance & Controls Program for RIAs | Centience",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Governance & Controls Program for RIAs | Centience",
    description: "Governance & Controls: your infrastructure, security, data and AI controls checked, fixed and evidenced. Included in every engagement, or available on its own.",
    images: ["https://centience.ai/og-image.png"],
  },
};


const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://centience.ai/governance/#service",
  "name": "Technology Governance Programs",
  "url": "https://centience.ai/governance",
  "description": "Centience Technology Governance Programs — continuous GRC, AI governance, and cybersecurity governance for regulated organizations. Three programs, one continuously enforced model.",
  "provider": { "@id": "https://centience.ai/#organization" },
  "areaServed": "Nationwide"
};

const faqSchema = buildFaqSchema(governanceFaqs);

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://centience.ai" },
    { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://centience.ai/governance" },
    { "@type": "ListItem", "position": 3, "name": "Governance", "item": "https://centience.ai/governance" }
  ]
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <GovernancePage />
    </>
  );
}
