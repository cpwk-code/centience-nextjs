"use client";
import Layout from "@/components/Layout";
import FAQSection from "@/components/FAQSection";
import CustomerStory from "@/components/CustomerStory";
import AnimatedSection from "@/components/AnimatedSection";
import BookReviewSection, { bookReviewHref } from "@/components/BookReviewSection";
import { managedItFaqs } from "@/data/managedServiceFaqs";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight, Headphones, Laptop, Cloud, RefreshCw, Network, UserPlus, FileText, Compass, Check,
} from "lucide-react";

const services = [
  { icon: Headphones, title: "Help desk & user support", text: "Phone, email and portal support for your staff from a team that knows your firm." },
  { icon: Laptop, title: "Devices & endpoints", text: "Setup, patching, encryption and inventory for every laptop and desktop." },
  { icon: Cloud, title: "Microsoft 365 & cloud", text: "Tenant administration, licensing, security settings and change records." },
  { icon: RefreshCw, title: "Backup & recovery", text: "Backups with scheduled restore tests and recorded results." },
  { icon: Network, title: "Network & office", text: "Firewalls, Wi-Fi, printers, office moves and new locations." },
  { icon: UserPlus, title: "Joiners & leavers", text: "Onboarding and offboarding with an access record for each person." },
  { icon: FileText, title: "Vendors & licenses", text: "Renewals, contracts and vendor contacts kept in one place." },
  { icon: Compass, title: "Technology planning", text: "Budgets, refresh cycles and roadmap reviews with your leadership." },
];

const comparison = [
  ["Access", "Tickets for new users", "Scheduled access reviews showing who approved what"],
  ["Backups", "“Backups successful”", "Restore tests with results and any open issues"],
  ["Changes", "Closed tickets", "Change records linked to the controls they affect"],
  ["Open items", "A ticket queue", "Every gap has an owner, a due date and verification"],
];

const transition = [
  { n: 1, title: "Discovery", text: "Inventory your systems, access, contracts and open issues." },
  { n: 2, title: "Handover", text: "Documentation and credentials transferred securely." },
  { n: 3, title: "Stabilize", text: "Fix urgent gaps and set the baseline." },
  { n: 4, title: "Steady state", text: "Regular reporting and control reviews." },
];

const InfrastructurePage = () => (
  <Layout>
    <section className="section-navy relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: "var(--gradient-gold)" }} />
      <div className="container mx-auto relative z-10 pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="grid lg:grid-cols-[1.25fr_1fr] gap-12 items-start">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="flex items-center gap-3 mb-6">
              <div className="gold-line" />
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Fully managed IT</p>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-[3.25rem] font-display font-extrabold leading-[1.1] mb-6">
              Managed IT for <span className="text-gradient-gold">investment firms.</span>
            </h1>
            <p className="text-lg leading-relaxed opacity-75 mb-8 max-w-2xl">
              Your help desk, devices, Microsoft 365, cloud and backups, run by one team to a documented standard, with
              the evidence your compliance program needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="cta" size="xl" asChild>
                <Link href={bookReviewHref("managed-it")}>Book a 30-minute review <ArrowRight size={16} /></Link>
              </Button>
              <Button variant="cta-outline" size="xl" asChild>
                <Link href="#switching">Switching providers</Link>
              </Button>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="rounded-xl border border-border/10 bg-primary/30 p-7"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gold mb-3">Why firms switch</p>
            <ul className="space-y-3 text-sm opacity-90">
              {[
                "99.9% uptime on the systems we manage",
                "One team for IT, security and the evidence behind them",
                "Reporting your CCO can use, not just ticket counts",
                "A team that knows regulated firms",
                "A planned handover from your current provider",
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
              Everything your team uses, managed and documented.
            </h2>
            <p className="text-lg text-muted-foreground">One agreement covers the people, devices and systems in your scope.</p>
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
          Support coverage hours and after-hours response are set out in your agreement. Security monitoring and response
          are covered on our{" "}
          <Link href="/cybersecurity" className="text-accent font-semibold">managed cybersecurity</Link> page.
        </p>
      </div>
    </section>

    <section className="py-20 lg:py-28 bg-muted">
      <div className="container mx-auto">
        <AnimatedSection>
          <div className="max-w-3xl mb-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="gold-line" />
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-ink">The difference</p>
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-4 leading-tight">
              The same work, run so it leaves a record.
            </h2>
            <p className="text-lg text-muted-foreground">What many IT providers report, and what we report.</p>
          </div>
        </AnimatedSection>
        <AnimatedSection>
          <div className="overflow-x-auto rounded-xl border border-border bg-card">
            <table className="w-full text-sm min-w-[560px]">
              <thead className="bg-muted/60">
                <tr>
                  <th className="text-left font-display font-bold text-primary px-5 py-4">Area</th>
                  <th className="text-left font-display font-bold text-primary px-5 py-4">Typical IT report</th>
                  <th className="text-left font-display font-bold text-primary px-5 py-4">Centience report</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map(([a, b, c]) => (
                  <tr key={a} className="border-t border-border">
                    <td className="px-5 py-4 text-muted-foreground">{a}</td>
                    <td className="px-5 py-4 text-muted-foreground">{b}</td>
                    <td className="px-5 py-4 text-foreground font-medium">{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </AnimatedSection>
      </div>
    </section>

    <section id="switching" className="py-20 lg:py-28 bg-background scroll-mt-20">
      <div className="container mx-auto">
        <AnimatedSection>
          <div className="max-w-3xl mb-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="gold-line" />
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-ink">Switching providers</p>
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-4 leading-tight">
              A planned handover, not a scramble.
            </h2>
            <p className="text-lg text-muted-foreground">
              We coordinate a planned handover with you and your current provider. Prefer to keep them?{" "}
              <Link href="/co-management" className="text-accent font-semibold">See co-managed IT</Link>.
            </p>
          </div>
        </AnimatedSection>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {transition.map((s) => (
            <li key={s.n}>
              <span className="w-9 h-9 rounded-full bg-accent/15 text-accent font-bold flex items-center justify-center mb-3 text-sm">
                {s.n}
              </span>
              <p className="font-display font-bold text-primary">{s.title}</p>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <CustomerStory ids={["due-diligence-rebuild"]} className="bg-muted" />

    <FAQSection items={managedItFaqs} heading="Managed IT: common questions" />

    <section className="py-14 bg-muted/50 border-t border-border">
      <div className="container mx-auto flex flex-wrap gap-4 items-center">
        <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Related:</span>
        {[
          ["Managed Cybersecurity", "/cybersecurity"],
          ["AI Governance", "/ai-governance"],
          ["Data Governance", "/data-governance"],
          ["Governance & Controls Program", "/governance"],
          ["Trust & Security", "/trust"],
        ].map(([label, href]) => (
          <Link key={href} href={href} className="text-accent hover:text-accent/80 text-sm font-medium inline-flex items-center gap-1">
            <ArrowRight size={12} /> {label}
          </Link>
        ))}
      </div>
    </section>

    <BookReviewSection
      heading="Talk through your current setup."
      text="Tell us how IT works at your firm today and what is not working. No system access is needed for the first call."
      intent="managed-it"
    />
  </Layout>
);

export default InfrastructurePage;
