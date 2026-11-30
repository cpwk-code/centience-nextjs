import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

const reasons = [
  {
    title: "Evidence by default",
    text: "Every managed control has a status, an owner and the proof behind it, ready for your CCO.",
  },
  {
    title: "AI governance built in",
    text: "Approved tools, data boundaries and supervision designed around SEC, FINRA and NFA obligations.",
  },
  {
    title: "One accountable team",
    text: "One agreement and one support route for everything we run. No passing you between vendors.",
  },
];

const steps = [
  { n: 1, title: "Find the gap", text: "A check flags what is missing or stale." },
  { n: 2, title: "Name the owner", text: "Your team, your provider or us." },
  { n: 3, title: "Fix it", text: "Corrective work, tracked to completion." },
  { n: 4, title: "Verify it", text: "Re-checked, not just marked done." },
  { n: 5, title: "Keep the proof", text: "A record your CCO can review." },
];

const record = [
  ["Check", "Quarterly restore test, sample mailbox and OneDrive"],
  ["Owner", "Centience service lead"],
  ["Evidence", "Restore log received; result review pending"],
  ["Next action", "Confirm the restore result and close the item"],
];

const WhyCentienceSection = () => (
  <section className="py-20 lg:py-28 bg-muted">
    <div className="container mx-auto">
      <AnimatedSection>
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="gold-line" />
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-ink">Why Centience</p>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-4 leading-tight">
            Managed IT that produces evidence, not just tickets.
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Most providers report tickets closed and uptime. We report your controls.
          </p>
        </div>
      </AnimatedSection>

      <div className="grid md:grid-cols-3 gap-6 mb-16">
        {reasons.map((r, i) => (
          <AnimatedSection key={r.title} delay={i * 0.08} className="h-full">
            <div className="h-full rounded-xl bg-card border border-border p-7">
              <div className="w-9 h-[3px] bg-accent mb-5" />
              <h3 className="font-display font-bold text-primary text-xl mb-2">{r.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{r.text}</p>
            </div>
          </AnimatedSection>
        ))}
      </div>

      <AnimatedSection>
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-ink mb-6">How every item is run</p>
        <ol className="grid grid-cols-2 md:grid-cols-5 gap-6 mb-12">
          {steps.map((s) => (
            <li key={s.n}>
              <span className="w-9 h-9 rounded-full bg-accent/15 text-accent font-bold flex items-center justify-center mb-3 text-sm">
                {s.n}
              </span>
              <p className="font-display font-bold text-primary">{s.title}</p>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.text}</p>
            </li>
          ))}
        </ol>
      </AnimatedSection>

      <AnimatedSection>
        <figure className="max-w-3xl rounded-xl bg-card border border-border p-6 lg:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <p className="font-display font-bold text-primary text-lg">Microsoft 365 backup and recovery</p>
            <div className="flex gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider bg-accent/15 text-gold-ink rounded px-2 py-1">
                Illustrative
              </span>
              <span className="text-xs font-semibold bg-amber-100 text-amber-800 rounded-full px-3 py-1">
                Awaiting verification
              </span>
            </div>
          </div>
          <dl>
            {record.map(([k, v]) => (
              <div key={k} className="grid grid-cols-1 sm:grid-cols-[150px_1fr] gap-0.5 sm:gap-2 py-2 border-t border-border text-sm">
                <dt className="text-muted-foreground">{k}</dt>
                <dd className="text-foreground">{v}</dd>
              </div>
            ))}
          </dl>
          <figcaption className="text-xs text-muted-foreground mt-4">
            Sample record with no customer data.{" "}
            <Link href="/platform" className="text-gold-ink font-semibold inline-flex items-center gap-1">
              See the platform <ArrowRight size={12} />
            </Link>
          </figcaption>
        </figure>
      </AnimatedSection>
    </div>
  </section>
);

export default WhyCentienceSection;
