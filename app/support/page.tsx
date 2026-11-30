import type { Metadata } from 'next';
import SupportPage from '@/page-components/SupportPage';

const title = "Client Support | Centience";
const description = "Support for Centience clients: email support@centience.ai, call (877) 945-7177 for urgent issues, or schedule a support session at a time that suits you.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://centience.ai/support" },
  openGraph: { title, description, url: "https://centience.ai/support", type: 'website', siteName: 'Centience',
    images: [{ url: "https://centience.ai/og-image.png", width: 1200, height: 630, alt: title }] },
  twitter: { card: 'summary_large_image', title, description, images: ["https://centience.ai/og-image.png"] },
};

export default function Page() {
  return <SupportPage />;
}
