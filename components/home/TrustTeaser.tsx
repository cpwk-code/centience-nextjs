import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/components/AnimatedSection";

const points = [
  "Platform data hosted in the United States, encrypted in transit and at rest",
  "Multi-factor authentication on every Centience staff account",
  "Read-only connections for control checks",
  "Customer data never used to train AI models",
  "SOC 2 audit in progress",
];

const TrustTeaser = () => (
  <section className="py-20 lg:py-24 bg-background">
    <div className="container mx-auto">
      <AnimatedSection>
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-10 items-center rounded-2xl section-navy p-8 lg:p-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="gold-line" />
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Trust &amp; Security</p>
            </div>
            <h2 className="text-2xl md:text-3xl font-display font-bold mb-4 leading-tight">
              We hold ourselves to the standard we run for you.
            </h2>
            <p className="opacity-75 leading-relaxed mb-6">
              How we protect your data, including AI activity records: where it is stored, who can see it and which
              providers process it.
            </p>
            <Button variant="cta" size="sm" asChild>
              <Link href="/trust">
                Read our security practices <ArrowRight size={14} />
              </Link>
            </Button>
          </div>
          <ul>
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3 py-3 border-t border-warm-white/10 text-sm opacity-90">
                <Check size={16} className="text-gold mt-0.5 shrink-0" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </AnimatedSection>
    </div>
  </section>
);

export default TrustTeaser;
