import type { Metadata } from 'next';
import BookReviewPage from '@/page-components/BookReviewPage';

const title = "Book a 30-Minute Review | Centience";
const description = "Book a 30-minute review with Centience about your firm's IT, cybersecurity or AI governance. Pick a time on our online calendar, or send us a short request.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://centience.ai/book-review" },
  openGraph: {
    title,
    description,
    url: "https://centience.ai/book-review",
    type: 'website',
    siteName: 'Centience',
    images: [{ url: "https://centience.ai/og-image.png", width: 1200, height: 630, alt: title }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ["https://centience.ai/og-image.png"] },
};

export default function Page() {
  return <BookReviewPage />;
}
