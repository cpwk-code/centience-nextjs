import type { Metadata } from 'next';
import Index from '@/page-components/Index';
import { buildFaqSchema } from '@/data/industryFaqs';
import { homeFaqs } from '@/data/homeFaqs';

const faqSchema = buildFaqSchema(homeFaqs);

// ─── SEO Metadata ────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: "Managed IT, Security & AI Governance for RIAs | Centience",
  description: "Centience runs IT and cybersecurity for investment firms, governs their AI use and keeps the evidence your CCO needs. Fully managed or alongside your IT team.",
  keywords: ["managed IT for RIAs","managed IT for investment firms","managed cybersecurity for financial advisors","co-managed IT","RIA cybersecurity compliance","SEC AI books and records","outsourced CISO for RIA","vCISO for RIA","FINRA IT compliance","MSP for financial advisors","AI governance for regulated firms","broker-dealer technology compliance","HIPAA IT compliance","technology governance"],
  alternates: {
    canonical: "https://centience.ai",
  },
  openGraph: {
    title: "Managed IT, Security & AI Governance for RIAs | Centience",
    description: "Centience runs IT and cybersecurity for investment firms, governs their AI use and keeps the evidence your CCO needs. Fully managed or alongside your IT team.",
    url: "https://centience.ai",
    type: 'website',
    siteName: 'Centience',
    images: [
      {
        url: "https://centience.ai/og-image.png",
        width: 1200,
        height: 630,
        alt: "Managed IT, Security & AI Governance for RIAs | Centience",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Managed IT, Security & AI Governance for RIAs | Centience",
    description: "Centience runs IT and cybersecurity for investment firms, governs their AI use and keeps the evidence your CCO needs. Fully managed or alongside your IT team.",
    images: ["https://centience.ai/og-image.png"],
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://centience.ai/#organization",
  "name": "Centience",
  "url": "https://centience.ai",
  "logo": "https://centience.ai/assets/logo.png",
  "description": "Managed IT, cybersecurity and AI governance for investment firms and other regulated organizations, with the evidence to prove each control.",
  "telephone": "+18779457177",
  "email": "hello@centience.ai",
  "foundingDate": "2026",
  "founder": {
    "@type": "Person",
    "name": "Orville Matias",
    "jobTitle": "Founder & CEO",
    "sameAs": "https://www.linkedin.com/in/orville-matias-3b93393/"
  },
  "areaServed": [
    "New York City", "Manhattan", "Westchester County",
    "Greenwich CT", "Stamford CT", "Westport CT", "Norwalk CT",
    "Miami", "Palm Beach County", "Broward County", "Nationwide"
  ],
  "sameAs": [
    "https://www.linkedin.com/company/centience-ai/",
    "https://www.youtube.com/@Centience"
  ]
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://centience.ai/#website",
  "url": "https://centience.ai",
  "name": "Centience",
  "description": "Managed IT, cybersecurity and AI governance for regulated firms.",
  "publisher": { "@id": "https://centience.ai/#organization" },
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "https://centience.ai/?s={search_term_string}"
    },
    "query-input": "required name=search_term_string"
  }
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Index />
    </>
  );
}
