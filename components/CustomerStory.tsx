import { ClipboardCheck, FileSearch, Clock } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

/**
 * Anonymized customer story. The client asked not to be named, so keep it
 * that way: no firm name, auditor name, individuals or identifying details.
 */
const steps = [
  {
    icon: ClipboardCheck,
    label: "The situation",
    text: "The firm's annual financial statement audit included a walkthrough of its IT controls: who can grant access to the systems holding financial data, how users sign in, and how access changes are approved. Separately, the firm received a due diligence request covering its technology and security controls.",
  },
  {
    icon: FileSearch,
    label: "What Centience did",
    text: "We walked the audit team through the firm's access, authentication and change controls, then supplied the follow-up evidence they asked for: a record of who holds administrator rights and a complete user-access listing for the financial data system. For the due diligence request, we produced the evidence from records we already keep as part of running the firm's environment.",
  },
  {
    icon: Clock,
    label: "The result",
    text: "The audit walkthrough went smoothly, and the evidence was ready when it was asked for. The reviewers on the due diligence request remarked on how quickly it was available.",
  },
];

interface CustomerStoryProps {
  className?: string;
}

const CustomerStory = ({ className = "bg-background" }: CustomerStoryProps) => (
  <section className={`py-20 lg:py-28 ${className}`}>
    <div className="container mx-auto">
      <AnimatedSection>
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="gold-line" />
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-ink">Customer story</p>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-4 leading-tight">
            Audit and due diligence, answered from records already kept.
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            A New York investment manager that relies on Centience for its IT and security.
          </p>
        </div>
      </AnimatedSection>
      <div className="grid md:grid-cols-3 gap-6">
        {steps.map((s, i) => (
          <AnimatedSection key={s.label} delay={i * 0.06} className="h-full">
            <div className="h-full card-premium p-7">
              <div className="w-10 h-10 rounded-lg bg-accent/10 text-accent flex items-center justify-center mb-4">
                <s.icon size={19} />
              </div>
              <h3 className="font-display font-bold text-primary text-lg mb-2">{s.label}</h3>
              <p className="text-muted-foreground leading-relaxed">{s.text}</p>
            </div>
          </AnimatedSection>
        ))}
      </div>
      <p className="text-xs text-muted-foreground mt-6">Client name and identifying details withheld.</p>
    </div>
  </section>
);

export default CustomerStory;
