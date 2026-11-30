"use client";
import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import BookReviewSection, { bookReviewHref } from "@/components/BookReviewSection";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const responsibilities = [
  {
    work: "User support and routine IT administration",
    owner: "Your IT team or provider",
    specify: "Any exceptions and how issues are escalated",
  },
  {
    work: "Agreed security tools and controls",
    owner: "Centience, where contracted",
    specify: "Systems covered, hours, authority and response coverage",
  },
  {
    work: "Governance reviews and evidence tracking",
    owner: "Centience",
    specify: "Reporting cadence and evidence sources",
  },
  {
    work: "Corrective changes in your systems",
    owner: "The owner named in the scope",
    specify: "Who approves, makes and verifies each change",
  },
  {
    work: "Regulatory interpretation and compliance decisions",
    owner: "Your CCO and advisers",
    specify: "Required approvals and escalation points",
  },
];

const adds = [
  {
    title: "Security operations",
    text: "The security tools and controls in your scope, run by Centience: endpoint, email and identity protection, vulnerability management and incident readiness.",
  },
  {
    title: "AI and data governance",
    text: "Approved AI tools, data boundaries, access and retention, governed and recorded alongside your provider's day-to-day work.",
  },
  {
    title: "Evidence your CCO can use",
    text: "Every control has a status, an owner and the proof behind it. Corrective work is tracked to completion and re-checked.",
  },
];

const worksWith = [
  "Outsourced IT providers (MSPs)",
  "Internal IT teams",
  "vCISOs and fractional security leaders",
  "Compliance consultants and outside counsel",
];

const CoManagementPage = () => (
  <Layout>
    <section className="section-navy relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: "var(--gradient-gold)" }} />
      <div className="container mx-auto relative z-10 pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="grid lg:grid-cols-[1.25fr_1fr] gap-12 items-start">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="flex items-center gap-3 mb-6">
              <div className="gold-line" />
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Co-managed</p>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-[3.25rem] font-display font-extrabold leading-[1.1] mb-6">
              Keep your IT team. <span className="text-gradient-gold">Add security, governance and evidence.</span>
            </h1>
            <p className="text-lg leading-relaxed opacity-75 mb-8 max-w-2xl">
              Your existing provider handles daily IT. Centience operates the security controls and governance work agreed
              in your scope, tracks corrective action, and maintains evidence for your CCO.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="cta" size="xl" asChild>
                <Link href={bookReviewHref("co-managed")}>Book a 30-minute review <ArrowRight size={16} /></Link>
              </Button>
              <Button variant="cta-outline" size="xl" asChild>
                <Link href="#responsibilities">Who does what</Link>
              </Button>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="rounded-xl border border-border/10 bg-primary/30 p-7"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gold mb-3">Works alongside</p>
            <ul className="space-y-3 text-sm opacity-90">
              {worksWith.map((t) => (
                <li key={t} className="flex gap-3">
                  <Check size={16} className="text-gold mt-0.5 shrink-0" />
                  {t}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>

    <section className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto">
        <AnimatedSection>
          <div className="max-w-3xl mb-12">
            <div className="flex items-center gap-3 mb-4">
              <div className="gold-line" />
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-ink">What Centience adds</p>
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-4 leading-tight">
              The layer most IT providers do not supply.
            </h2>
            <p className="text-lg text-muted-foreground">
              Your provider keeps the help desk and the day-to-day. You keep the relationship. We add what an examiner and
              your CCO will ask about.
            </p>
          </div>
        </AnimatedSection>
        <div className="grid md:grid-cols-3 gap-6">
          {adds.map((a, i) => (
            <AnimatedSection key={a.title} delay={i * 0.08} className="h-full">
              <div className="h-full rounded-xl bg-muted p-7">
                <div className="w-9 h-[3px] bg-accent mb-5" />
                <h3 className="font-display font-bold text-primary text-xl mb-2">{a.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{a.text}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    <section id="responsibilities" className="py-20 lg:py-28 bg-muted scroll-mt-20">
      <div className="container mx-auto">
        <AnimatedSection>
          <div className="max-w-3xl mb-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="gold-line" />
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-ink">Who does what</p>
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-4 leading-tight">
              Responsibilities are written into your scope.
            </h2>
            <p className="text-lg text-muted-foreground">
              The starting point we agree with you and your provider, so nothing falls between two teams.
            </p>
          </div>
        </AnimatedSection>
        <AnimatedSection>
          <div className="overflow-x-auto rounded-xl border border-border bg-card">
            <table className="w-full text-sm min-w-[640px]">
              <thead className="bg-muted/60">
                <tr>
                  {["Work", "Default responsibility", "What we agree in the scope"].map((h) => (
                    <th key={h} className="text-left font-display font-bold text-primary px-5 py-4">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {responsibilities.map((r) => (
                  <tr key={r.work} className="border-t border-border">
                    <td className="px-5 py-4 text-foreground font-medium">{r.work}</td>
                    <td className="px-5 py-4 text-foreground">{r.owner}</td>
                    <td className="px-5 py-4 text-muted-foreground">{r.specify}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </AnimatedSection>
        <p className="text-sm text-muted-foreground mt-6 max-w-3xl">
          Want one team for everything instead?{" "}
          <Link href="/infrastructure" className="text-gold-ink font-semibold underline-offset-2 hover:underline">
            See fully managed IT
          </Link>
          . Already have strong IT and only need the program?{" "}
          <Link href="/governance" className="text-gold-ink font-semibold underline-offset-2 hover:underline">
            See Governance &amp; Controls
          </Link>
          .
        </p>
      </div>
    </section>

    <BookReviewSection
      heading="Keep your provider. Close the gap."
      text="Tell us how IT works at your firm today and where the evidence falls short. No system access is needed for the first call."
      intent="co-managed"
    />
  </Layout>
);

export default CoManagementPage;
