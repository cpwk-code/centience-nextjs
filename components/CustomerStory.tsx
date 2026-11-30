import { ClipboardCheck, FileSearch, CheckCircle2 } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import { getStory, type StoryId } from "@/data/customerStories";

/**
 * One or more full customer stories for a service page. Stories are
 * anonymized; see data/customerStories.ts.
 */
interface CustomerStoryProps {
  ids: StoryId[];
  heading?: string;
  className?: string;
}

const Part = ({ icon: Icon, label, children }: { icon: typeof ClipboardCheck; label: string; children: React.ReactNode }) => (
  <div className="h-full card-premium p-7">
    <div className="w-10 h-10 rounded-lg bg-accent/10 text-accent flex items-center justify-center mb-4">
      <Icon size={19} />
    </div>
    <h4 className="font-display font-bold text-primary text-lg mb-2">{label}</h4>
    {children}
  </div>
);

const CustomerStory = ({ ids, heading, className = "bg-background" }: CustomerStoryProps) => {
  const stories = ids.map(getStory);
  return (
    <section className={`py-20 lg:py-28 ${className}`}>
      <div className="container mx-auto">
        <AnimatedSection>
          <div className="flex items-center gap-3 mb-4">
            <div className="gold-line" />
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-ink">
              {stories.length > 1 ? "Customer stories" : "Customer story"}
            </p>
          </div>
          {heading && (
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-10 leading-tight max-w-3xl">{heading}</h2>
          )}
        </AnimatedSection>
        <div className="space-y-16">
          {stories.map((s) => (
            <article key={s.id}>
              <AnimatedSection>
                <div className="max-w-3xl mb-8">
                  {heading ? (
                    <h3 className="text-2xl md:text-3xl font-display font-bold text-primary mb-3 leading-tight">{s.title}</h3>
                  ) : (
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-4 leading-tight">{s.title}</h2>
                  )}
                  <p className="text-lg text-muted-foreground leading-relaxed">{s.client}.</p>
                </div>
              </AnimatedSection>
              <div className="grid md:grid-cols-3 gap-6">
                <AnimatedSection className="h-full">
                  <Part icon={ClipboardCheck} label="The situation">
                    <p className="text-muted-foreground leading-relaxed">{s.situation}</p>
                  </Part>
                </AnimatedSection>
                <AnimatedSection delay={0.06} className="h-full">
                  <Part icon={FileSearch} label="What Centience did">
                    <ul className="space-y-2">
                      {s.actions.map((a) => (
                        <li key={a} className="flex gap-2 text-muted-foreground leading-relaxed">
                          <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
                          <span>{a}</span>
                        </li>
                      ))}
                    </ul>
                  </Part>
                </AnimatedSection>
                <AnimatedSection delay={0.12} className="h-full">
                  <Part icon={CheckCircle2} label="The result">
                    <p className="text-muted-foreground leading-relaxed">{s.result}</p>
                  </Part>
                </AnimatedSection>
              </div>
            </article>
          ))}
        </div>
        <p className="text-xs text-muted-foreground mt-8">Client names and identifying details withheld.</p>
      </div>
    </section>
  );
};

export default CustomerStory;
