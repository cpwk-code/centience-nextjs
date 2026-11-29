import type { Metadata } from 'next';
import TrustPage from '@/page-components/TrustPage';

const title = "Trust & Security | Centience";
const description = "How Centience protects customer data: US data storage, encryption, read-only control checks, AI activity records and the providers that process data for us.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://centience.ai/trust" },
  openGraph: {
    title,
    description,
    url: "https://centience.ai/trust",
    type: 'website',
    siteName: 'Centience',
    images: [{ url: "https://centience.ai/og-image.png", width: 1200, height: 630, alt: title }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ["https://centience.ai/og-image.png"] },
};

export default function Page() {
  return <TrustPage />;
}
