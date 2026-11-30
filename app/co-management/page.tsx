import type { Metadata } from 'next';
import CoManagementPage from '@/page-components/CoManagementPage';

// ─── SEO Metadata ────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: "Co-Managed IT Security & Governance for RIAs | Centience",
  description: "Keep your IT provider. Centience adds security operations, AI and data governance and the evidence your CCO needs, with responsibilities written into the scope.",
  keywords: ["governance support existing team","technology governance operator","vCISO governance support","CISO governance program","regulated technology governance","AI governance program","governance layer","governance accountability"],
  alternates: {
    canonical: "https://centience.ai/co-management",
  },
  openGraph: {
    title: "Co-Managed IT Security & Governance for RIAs | Centience",
    description: "Keep your IT provider. Centience adds security operations, AI and data governance and the evidence your CCO needs, with responsibilities written into the scope.",
    url: "https://centience.ai/co-management",
    type: 'website',
    siteName: 'Centience',
    images: [
      {
        url: "https://centience.ai/og-image.png",
        width: 1200,
        height: 630,
        alt: "Co-Managed IT Security & Governance for RIAs | Centience",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Co-Managed IT Security & Governance for RIAs | Centience",
    description: "Keep your IT provider. Centience adds security operations, AI and data governance and the evidence your CCO needs, with responsibilities written into the scope.",
    images: ["https://centience.ai/og-image.png"],
  },
};


const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://centience.ai/co-management/#service",
  "name": "Co-Managed IT Security & Governance",
  "url": "https://centience.ai/co-management",
  "description": "Keep your IT provider. Centience adds security operations, AI and data governance and the evidence your CCO needs, with responsibilities written into the scope.",
  "provider": { "@id": "https://centience.ai/#organization" },
  "areaServed": "Nationwide"
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://centience.ai" },
    { "@type": "ListItem", "position": 2, "name": "The Program", "item": "https://centience.ai/governance" },
    { "@type": "ListItem", "position": 3, "name": "Co-Managed", "item": "https://centience.ai/co-management" }
  ]
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <CoManagementPage />
    </>
  );
}
