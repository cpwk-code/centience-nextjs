"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";

export type ReviewIntent = "managed-it" | "security" | "co-managed" | "governance" | "ai" | "platform" | "partner";

export const bookReviewHref = (intent?: ReviewIntent) =>
  intent ? `/book-review?intent=${intent}` : "/book-review";

interface BookReviewSectionProps {
  heading?: string;
  text?: string;
  intent?: ReviewIntent;
}

/** Closing call to action used across the v2 pages: one consistent review action. */
const BookReviewSection = ({
  heading = "Make your next technology decision with a clear picture.",
  text = "Bring one question about your IT, security or AI use. No system access is needed for the first call.",
  intent,
}: BookReviewSectionProps) => (
  <section className="section-navy py-20 lg:py-28 relative overflow-hidden">
    <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: "var(--gradient-gold)" }} />
    <div className="container mx-auto text-center max-w-2xl relative z-10">
      <h2 className="text-3xl md:text-4xl font-display font-bold mb-5 leading-tight">{heading}</h2>
      <p className="text-lg opacity-70 mb-10">{text}</p>
      <Button variant="cta" size="xl" asChild>
        <Link href={bookReviewHref(intent)} onClick={() => trackEvent("review_cta_click", { placement: "closing", intent })}>
          Book a 30-minute review <ArrowRight size={16} />
        </Link>
      </Button>
      <p className="text-sm opacity-50 mt-5">
        Prefer to call?{" "}
        <a href="tel:+18779457177" className="text-gold hover:text-gold/80 transition-colors font-semibold">
          (877) 945-7177
        </a>
      </p>
    </div>
  </section>
);

export default BookReviewSection;
