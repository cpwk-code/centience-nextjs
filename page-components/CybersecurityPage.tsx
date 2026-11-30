"use client";
import Layout from "@/components/Layout";
import FAQSection from "@/components/FAQSection";
import CustomerStory from "@/components/CustomerStory";
import AnimatedSection from "@/components/AnimatedSection";
import BookReviewSection, { bookReviewHref } from "@/components/BookReviewSection";
import { managedSecurityFaqs } from "@/data/managedServiceFaqs";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight, ShieldCheck, Mail, KeyRound, Bug, GraduationCap, Building2, Siren, BarChart3, Check,
} from "lucide-react";

const services = [
  { icon: ShieldCheck, title: "Endpoint protection & response", text: "Threat detection and containment on every managed device." },
  { icon: Mail, title: "Email & phishing protection", text: "Filtering, impersonation protection and handling of reported messages." },
  { icon: KeyRound, title: "Identity & MFA", text: "Multi-factor authentication, conditional access and account review." },
  { icon: Bug, title: "Vulnerabilities & patching", text: "Scans, prioritized fixes and verification that the fix held." },
  { icon: GraduationCap, title: "Security awareness", text: "Training and phishing simulations with completion records." },
  { icon: Building2, title: "Vendor & AI-vendor risk", text: "Reviews of the providers that touch your data, including AI tools." },
  { icon: Siren, title: "Incident response", text: "A written plan, tabletop exercises and a team that works the incident with you." },
  { icon: BarChart3, title: "Security reporting", text: "Posture, open findings and exceptions reported to leadership and your CCO." },
];

const rules = [
  {
    title: "Regulation S-P",
    text: "Incident response program, customer notification and service-provider oversight for SEC-registered advisers and broker-dealers (17 CFR 248.30(a)(3)–(5)).",
  },
  {
    title: "Regulation S-ID",
    text: "Identity theft red flags, including account takeovers and fraudulent transfer requests.",
  },
  {
    title: "FINRA Rule 3110",
    text: "Supervision that covers the technology and AI tools your registered people use.",
  },
];

const CybersecurityPage = () => (
  <Layout>
    <section className="section-navy relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: "var(--gradient-gold)" }} />
      <div className="container mx-auto relative z-10 pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="grid lg:grid-cols-[1.25fr_1fr] gap-12 items-start">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="flex items-center gap-3 mb-6">
              <div className="gold-line" />
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Managed cybersecurity</p>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-[3.25rem] font-display font-extrabold leading-[1.1] mb-6">
              Managed cybersecurity for <span className="text-gradient-gold">investment firms.</span>
            </h1>
            <p className="text-lg leading-relaxed opacity-75 mb-8 max-w-2xl">
              Threat protection, vulnerability management, email and identity security and incident readiness, run as a
              service and reported as controls your CCO can review.
            </p>
            <Button variant="cta" size="xl" asChild>
              <Link href={bookReviewHref("security")}>Book a 30-minute review <ArrowRight size={16} /></Link>
            </Button>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="rounded-xl border border-border/10 bg-primary/30 p-7"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gold mb-3">Security you can show</p>
            <ul className="space-y-3 text-sm opacity-90">
              {[
                "Alerts reviewed and acted on, with a record of what was done",
                "Findings tracked to a fix, then re-checked",
                "Exceptions approved by someone with authority, in writing",
                "Reporting your leadership and CCO can read",
              ].map((t) => (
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
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-ink">What we run</p>
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-4 leading-tight">
              Security operations, not just a policy binder.
            </h2>
            <p className="text-lg text-muted-foreground">
              Delivered as part of fully managed IT, or alongside your current IT provider.
            </p>
          </div>
        </AnimatedSection>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s, i) => (
            <AnimatedSection key={s.title} delay={(i % 4) * 0.06} className="h-full">
              <div className="h-full card-premium p-6">
                <div className="w-10 h-10 rounded-lg bg-accent/10 text-accent flex items-center justify-center mb-4">
                  <s.icon size={19} />
                </div>
                <h3 className="font-display font-bold text-primary mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.text}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
        <p className="text-sm text-muted-foreground mt-8 max-w-3xl">
          Monitoring coverage and response times are set out in your agreement. Your firm keeps the decisions on risk
          acceptance and regulatory notification; we provide the facts and the record.
        </p>
      </div>
    </section>

    <section className="py-20 lg:py-28 bg-muted">
      <div className="container mx-auto">
        <AnimatedSection>
          <div className="max-w-3xl mb-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="gold-line" />
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-ink">Built for your obligations</p>
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-4 leading-tight">
              Security work mapped to the rules you answer to.
            </h2>
            <p className="text-lg text-muted-foreground">
              We help you meet these requirements. Your CCO and counsel decide how they apply to your firm.
            </p>
          </div>
        </AnimatedSection>
        <div className="grid md:grid-cols-3 gap-6">
          {rules.map((r, i) => (
            <AnimatedSection key={r.title} delay={i * 0.08} className="h-full">
              <div className="h-full rounded-xl bg-card border border-border p-7">
                <div className="w-9 h-[3px] bg-accent mb-5" />
                <h3 className="font-display font-bold text-primary text-xl mb-2">{r.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{r.text}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    <CustomerStory
      ids={["phishing-blocked", "tabletop-exercise"]}
      heading="Security work, seen from the client side."
      className="bg-background border-b border-border"
    />

    <FAQSection items={managedSecurityFaqs} heading="Managed cybersecurity: common questions" />

    <section className="py-14 bg-muted/50 border-t border-border">
      <div className="container mx-auto flex flex-wrap gap-4 items-center">
        <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Related:</span>
        {[
          ["Fully Managed IT", "/infrastructure"],
          ["Co-Managed IT", "/co-management"],
          ["AI Governance", "/ai-governance"],
          ["Regulation S-P", "/compliance/reg-s-p"],
          ["Trust & Security", "/trust"],
        ].map(([label, href]) => (
          <Link key={href} href={href} className="text-accent hover:text-accent/80 text-sm font-medium inline-flex items-center gap-1">
            <ArrowRight size={12} /> {label}
          </Link>
        ))}
      </div>
    </section>

    <BookReviewSection
      heading="Find out where your security stands."
      text="Bring your last incident, audit finding or vendor question. No system access is needed for the first call."
      intent="security"
    />
  </Layout>
);

export default CybersecurityPage;
