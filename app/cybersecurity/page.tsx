import type { Metadata } from 'next';
import { buildFaqSchema } from '@/data/industryFaqs';
import { managedSecurityFaqs } from '@/data/managedServiceFaqs';
import CybersecurityPage from '@/page-components/CybersecurityPage';

// ─── SEO Metadata ────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: "Managed Cybersecurity for Investment Firms | Centience",
  description: "Managed cybersecurity for investment firms: threat protection, vulnerability management, email and identity security and incident readiness, run as a service.",
  keywords: ["managed cybersecurity for investment firms","managed security for RIAs","cybersecurity governance","cybersecurity governance regulated organizations","SEC cybersecurity examination","FINRA cybersecurity","HIPAA cybersecurity","continuous security monitoring","vendor risk management","incident response governance","cybersecurity compliance financial services"],
  alternates: {
    canonical: "https://centience.ai/cybersecurity",
  },
  openGraph: {
    title: "Managed Cybersecurity for Investment Firms | Centience",
    description: "Managed cybersecurity for investment firms: threat protection, vulnerability management, email and identity security and incident readiness, run as a service.",
    url: "https://centience.ai/cybersecurity",
    type: 'website',
    siteName: 'Centience',
    images: [
      {
        url: "https://centience.ai/og-image.png",
        width: 1200,
        height: 630,
        alt: "Managed Cybersecurity for Investment Firms | Centience",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Managed Cybersecurity for Investment Firms | Centience",
    description: "Managed cybersecurity for investment firms: threat protection, vulnerability management, email and identity security and incident readiness, run as a service.",
    images: ["https://centience.ai/og-image.png"],
  },
};


const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://centience.ai/cybersecurity/#service",
  "name": "Managed Cybersecurity",
  "url": "https://centience.ai/cybersecurity",
  "description": "Managed cybersecurity for investment firms: endpoint, email and identity protection, vulnerability management, incident response and security reporting.",
  "provider": { "@id": "https://centience.ai/#organization" },
  "areaServed": "Nationwide"
};

const faqSchema = buildFaqSchema(managedSecurityFaqs);

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://centience.ai" },
    { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://centience.ai/governance" },
    { "@type": "ListItem", "position": 3, "name": "Managed Cybersecurity", "item": "https://centience.ai/cybersecurity" }
  ]
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <CybersecurityPage />
    </>
  );
}
