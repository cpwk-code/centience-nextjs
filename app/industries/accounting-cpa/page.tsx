import type { Metadata } from 'next';
import AccountingCpaPage from '@/page-components/industries/AccountingCpaPage';
import { accountingCpaFaqs, buildFaqSchema } from '@/data/industryFaqs';

// ─── SEO Metadata ────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: "AI Governance for CPA & Accounting Firms | Centience",
  description: "AI governance for tax, audit and advisory practices: AICPA standards, the FTC Safeguards Rule, client confidentiality and evidence for client reviews.",
  keywords: ["CPA AI governance","accounting firm AI governance","AICPA technology governance","FTC Safeguards Rule accounting","Gramm-Leach-Bliley CPA","tax firm AI governance","audit firm technology governance","CPA cybersecurity","accounting data governance","AI independence risk attest"],
  alternates: {
    canonical: "https://centience.ai/industries/accounting-cpa",
  },
  openGraph: {
    title: "AI Governance for CPA & Accounting Firms | Centience",
    description: "AI and technology governance for CPA and accounting firms — protecting client financial data, managing AI professional liability, and meeting AICPA and FTC Safeguards Rule requirements. Gramm-Leach-Bliley compliant.",
    url: "https://centience.ai/industries/accounting-cpa",
    type: 'website',
    siteName: 'Centience',
    images: [
      {
        url: "https://centience.ai/og-image.png",
        width: 1200,
        height: 630,
        alt: "AI Governance for CPA & Accounting Firms | Centience",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "AI Governance for CPA & Accounting Firms | Centience",
    description: "AI governance for tax, audit and advisory practices: AICPA standards, the FTC Safeguards Rule, client confidentiality and evidence for client reviews.",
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
      "name": "Accounting & CPA",
      "item": "https://centience.ai/industries/accounting-cpa"
    }
  ]
};

const faqSchema = buildFaqSchema(accountingCpaFaqs);

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <AccountingCpaPage />
    </>
  );
}
