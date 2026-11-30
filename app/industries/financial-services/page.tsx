import type { Metadata } from 'next';
import FinancialServicesPage from '@/page-components/industries/FinancialServicesPage';
import { financialServicesFaqs, buildFaqSchema } from '@/data/industryFaqs';

// ─── SEO Metadata ────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: "Managed IT & Security for Financial Services | Centience",
  description: "Managed IT, cybersecurity and AI governance for RIAs, broker-dealers and wealth managers, with evidence for your CCO. Fully managed, co-managed or program only.",
  keywords: ["financial services AI governance","SEC FY2026 examination priorities","FINRA 2026 AI governance","broker dealer technology governance","RIA AI governance","SEC cybersecurity compliance","FINRA supervision AI","communication compliance SEC Rule 17a-4","financial services cybersecurity governance"],
  alternates: {
    canonical: "https://centience.ai/industries/financial-services",
  },
  openGraph: {
    title: "Managed IT & Security for Financial Services | Centience",
    description: "Managed IT, cybersecurity and AI governance for RIAs, broker-dealers and wealth managers, with evidence for your CCO. Fully managed, co-managed or program only.",
    url: "https://centience.ai/industries/financial-services",
    type: 'website',
    siteName: 'Centience',
    images: [
      {
        url: "https://centience.ai/og-image.png",
        width: 1200,
        height: 630,
        alt: "Managed IT & Security for Financial Services | Centience",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Managed IT & Security for Financial Services | Centience",
    description: "Managed IT, cybersecurity and AI governance for RIAs, broker-dealers and wealth managers, with evidence for your CCO. Fully managed, co-managed or program only.",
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
      "name": "Financial Services",
      "item": "https://centience.ai/industries/financial-services"
    }
  ]
};

const faqSchema = buildFaqSchema(financialServicesFaqs);

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <FinancialServicesPage />
    </>
  );
}
