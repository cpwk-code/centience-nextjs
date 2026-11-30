import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/components/AnimatedSection";
import { bookReviewHref, type ReviewIntent } from "@/components/BookReviewSection";
import { trackEvent } from "@/lib/analytics";

const models: {
  name: string;
  tag?: string;
  forWho: string;
  weRun: string;
  youKeep: string;
  href: string;
  intent: ReviewIntent;
  highlight?: boolean;
}[] = [
  {
    name: "Fully Managed",
    forWho: "One team runs your IT and security, with governance built in.",
    weRun: "Help desk, devices, Microsoft 365 and cloud, backup and recovery, security operations and the governance program.",
    youKeep: "Compliance decisions.",
    href: "/infrastructure",
    intent: "managed-it",
  },
  {
    name: "Co-Managed",
    tag: "Keep your IT provider",
    forWho: "Your IT provider keeps the day-to-day. We add the security and governance layer.",
    weRun: "Security controls, AI and data governance, control checks and evidence.",
    youKeep: "Day-to-day IT with your provider, and compliance decisions.",
    href: "/co-management",
    intent: "co-managed",
    highlight: true,
  },
  {
    name: "Governance & Controls",
    forWho: "Your IT is in good shape. You need the program and the proof.",
    weRun: "The governance program, control checks, corrective-work tracking and evidence.",
    youKeep: "IT operations and compliance decisions.",
    href: "/governance",
    intent: "governance",
  },
];

const EngagementSection = () => (
  <section id="engagement" className="py-20 lg:py-28 bg-background scroll-mt-20">
    <div className="container mx-auto">
      <AnimatedSection>
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="gold-line" />
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-ink">Ways to work with us</p>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-4 leading-tight">
            Your whole IT team, or the part you are missing.
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Every model includes the Centience platform and one accountable Centience team. Your CCO keeps compliance
            decisions.
          </p>
        </div>
      </AnimatedSection>

      <div className="grid md:grid-cols-3 gap-6">
        {models.map((m, i) => (
          <AnimatedSection key={m.name} delay={i * 0.08} className="h-full">
            <div
              className={`h-full flex flex-col rounded-xl bg-card p-7 lg:p-8 ${
                m.highlight ? "border-2 border-accent" : "border border-border"
              }`}
            >
              {/* Tag row is reserved on every card so headings and buttons line up across the row. */}
              <div className="h-7 mb-3">
                {m.tag && (
                  <span className="inline-block text-[11px] font-bold uppercase tracking-[0.12em] text-gold-ink bg-accent/15 rounded-full px-3 py-1">
                    {m.tag}
                  </span>
                )}
              </div>
              <h3 className="font-display font-bold text-primary text-2xl mb-2">{m.name}</h3>
              <p className="text-muted-foreground mb-6 md:min-h-[4.5rem]">{m.forWho}</p>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground mb-1">We run</p>
              <p className="text-sm text-foreground leading-relaxed mb-4 md:min-h-[6.5rem]">{m.weRun}</p>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground mb-1">You keep</p>
              <p className="text-sm text-foreground leading-relaxed mb-6">{m.youKeep}</p>
              <div className="mt-auto flex flex-wrap items-center gap-4">
                <Button variant="cta" size="sm" asChild>
                  <Link href={bookReviewHref(m.intent)} onClick={() => trackEvent("review_cta_click", { placement: "engagement", intent: m.intent })}>Book a 30-minute review</Link>
                </Button>
                <Link href={m.href} className="text-sm font-semibold text-gold-ink hover:underline underline-offset-2 inline-flex items-center gap-1">
                  Learn more <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
      <p className="text-sm text-muted-foreground mt-8">
        Prefer to run it yourself? The Centience platform is also available on its own as a software subscription.{" "}
        <Link href="/platform" className="text-gold-ink font-semibold hover:underline underline-offset-2">
          See the platform
        </Link>
      </p>
    </div>
  </section>
);

export default EngagementSection;
