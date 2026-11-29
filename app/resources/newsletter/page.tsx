import type { Metadata } from 'next';
import NewsletterPage from '@/page-components/resources/NewsletterPage';

// ─── SEO Metadata ────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: "Centience Insights Newsletter | Centience",
  description: "Subscribe to Centience Insights, a short briefing every other Tuesday on SEC, FINRA, NFA and AI governance developments that affect regulated financial firms.",
  keywords: ["governance newsletter","AI governance updates","compliance newsletter","regulatory intelligence","technology governance news"],
  alternates: {
    canonical: "https://centience.ai/resources/newsletter",
  },
  openGraph: {
    title: "Centience Insights Newsletter | Centience",
    description: "Subscribe to Centience Insights, a short briefing every other Tuesday on SEC, FINRA, NFA and AI governance developments that affect regulated financial firms.",
    url: "https://centience.ai/resources/newsletter",
    type: 'website',
    siteName: 'Centience',
    images: [
      {
        url: "https://centience.ai/og-image.png",
        width: 1200,
        height: 630,
        alt: "Centience Insights Newsletter | Centience",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Centience Insights Newsletter | Centience",
    description: "Subscribe to Centience Insights, a short briefing every other Tuesday on SEC, FINRA, NFA and AI governance developments that affect regulated financial firms.",
    images: ["https://centience.ai/og-image.png"],
  },
};

export default function Page() {
  return <NewsletterPage />;
}
