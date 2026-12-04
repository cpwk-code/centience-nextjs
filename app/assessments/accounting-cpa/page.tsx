import type { Metadata } from 'next';
import AccountingCpaAssessment from '@/page-components/assessments/AccountingCpaAssessment';

// ─── SEO Metadata ────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: "Accounting & CPA Firm Governance Assessment | Centience",
  description: "Free technology and AI governance assessment for accounting and CPA firms. Identify gaps against AICPA standards and SOC 2 criteria, and where to start.",
  keywords: ["accounting firm assessment","CPA governance assessment","AICPA assessment","SOC 2 assessment","accounting technology assessment"],
  alternates: {
    canonical: "https://centience.ai/assessments/accounting-cpa",
  },
  openGraph: {
    title: "Accounting & CPA Firm Governance Assessment | Centience",
    description: "Free technology and AI governance assessment for accounting and CPA firms. Identify gaps against AICPA standards and SOC 2 criteria, and where to start. Get your customized roadmap.",
    url: "https://centience.ai/assessments/accounting-cpa",
    type: 'website',
    siteName: 'Centience',
    images: [
      {
        url: "https://centience.ai/og-image.png",
        width: 1200,
        height: 630,
        alt: "Accounting & CPA Firm Governance Assessment | Centience",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Accounting & CPA Firm Governance Assessment | Centience",
    description: "Free technology and AI governance assessment for accounting and CPA firms. Identify gaps against AICPA standards and SOC 2 criteria, and where to start. Get your customized roadmap.",
    images: ["https://centience.ai/og-image.png"],
  },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: '{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://centience.ai"},{"@type":"ListItem","position":2,"name":"Assessments","item":"https://centience.ai/resources/assessments"},{"@type":"ListItem","position":3,"name":"Accounting & CPA Governance Assessment","item":"https://centience.ai/assessments/accounting-cpa"}]}' }} />
      <AccountingCpaAssessment />
    </>
  );
}
