import type { Metadata } from 'next';
import { buildFaqSchema } from '@/data/industryFaqs';
import { managedItFaqs } from '@/data/managedServiceFaqs';
import InfrastructurePage from '@/page-components/InfrastructurePage';

// ─── SEO Metadata ────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: "Managed IT for Investment Firms & RIAs | Centience",
  description: "Fully managed IT for investment firms: help desk, devices, Microsoft 365, cloud and backups, with 99.9% uptime and the evidence your CCO and examiners ask for.",
  keywords: ["managed IT for investment firms","managed IT for RIAs","IT support for financial advisors","managed infrastructure governance","infrastructure governance regulated organizations","managed IT governance","cloud governance","endpoint management","disaster recovery governance","compliance infrastructure","Microsoft 365 management"],
  alternates: {
    canonical: "https://centience.ai/infrastructure",
  },
  openGraph: {
    title: "Managed IT for Investment Firms & RIAs | Centience",
    description: "Fully managed IT for investment firms: help desk, devices, Microsoft 365, cloud and backups, with 99.9% uptime and the evidence your CCO and examiners ask for.",
    url: "https://centience.ai/infrastructure",
    type: 'website',
    siteName: 'Centience',
    images: [
      {
        url: "https://centience.ai/og-image.png",
        width: 1200,
        height: 630,
        alt: "Managed IT for Investment Firms & RIAs | Centience",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Managed IT for Investment Firms & RIAs | Centience",
    description: "Fully managed IT for investment firms: help desk, devices, Microsoft 365, cloud and backups, with 99.9% uptime and the evidence your CCO and examiners ask for.",
    images: ["https://centience.ai/og-image.png"],
  },
};


const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://centience.ai/infrastructure/#service",
  "name": "Managed IT",
  "url": "https://centience.ai/infrastructure",
  "description": "Managed IT for investment firms: help desk, devices, Microsoft 365 and cloud, backup and recovery, run to a documented standard with 99.9% uptime and evidence for the compliance program.",
  "provider": { "@id": "https://centience.ai/#organization" },
  "areaServed": "Nationwide"
};

const faqSchema = buildFaqSchema(managedItFaqs);

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://centience.ai" },
    { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://centience.ai/governance" },
    { "@type": "ListItem", "position": 3, "name": "Managed IT", "item": "https://centience.ai/infrastructure" }
  ]
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <InfrastructurePage />
    </>
  );
}
