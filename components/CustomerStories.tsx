import { ChevronDown } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import { customerStories } from "@/data/customerStories";

/**
 * Homepage grid of all customer stories. Each card shows the summary and
 * expands (native <details>, no script needed) to the full story.
 */
const CustomerStories = ({ className = "bg-background" }: { className?: string }) => (
  <section className={`py-20 lg:py-28 ${className}`}>
    <div className="container mx-auto">
      <AnimatedSection>
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="gold-line" />
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-ink">Customer stories</p>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-4 leading-tight">
            What this looks like at real firms.
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Audits, due diligence, AI adoption and security incidents, handled for regulated firms like yours.
          </p>
        </div>
      </AnimatedSection>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
        {customerStories.map((s, i) => (
          <AnimatedSection key={s.id} delay={(i % 3) * 0.06}>
            <details className="group card-premium p-7">
              <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gold-ink mb-3">{s.tag}</p>
                <h3 className="font-display font-bold text-primary text-lg leading-snug mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground mb-3">{s.client}</p>
                <p className="text-muted-foreground leading-relaxed mb-4">{s.summary}</p>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-gold-ink">
                  <span className="group-open:hidden">Read the story</span>
                  <span className="hidden group-open:inline">Show less</span>
                  <ChevronDown size={16} className="transition-transform group-open:rotate-180" aria-hidden="true" />
                </span>
              </summary>
              <div className="mt-5 pt-5 border-t border-border space-y-4 text-sm leading-relaxed">
                <div>
                  <p className="font-display font-bold text-primary mb-1">The situation</p>
                  <p className="text-muted-foreground">{s.situation}</p>
                </div>
                <div>
                  <p className="font-display font-bold text-primary mb-1">What Centience did</p>
                  <ul className="space-y-1.5">
                    {s.actions.map((a) => (
                      <li key={a} className="flex gap-2 text-muted-foreground">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-display font-bold text-primary mb-1">The result</p>
                  <p className="text-muted-foreground">{s.result}</p>
                </div>
              </div>
            </details>
          </AnimatedSection>
        ))}
      </div>
      <p className="text-xs text-muted-foreground mt-8">Client names and identifying details withheld.</p>
    </div>
  </section>
);

export default CustomerStories;
