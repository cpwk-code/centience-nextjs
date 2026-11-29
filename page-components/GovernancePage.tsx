"use client";
import Layout from "@/components/Layout";
import FAQSection from "@/components/FAQSection";
import { governanceFaqs } from "@/data/serviceFaqs";
import { Button } from "@/components/ui/button";
import Link from 'next/link';
import { motion } from "framer-motion";
import { ArrowRight, Shield, Server, Brain, Database, Search, Layers, Cog, FileCheck, BarChart3, RefreshCw, CheckCircle2 } from "lucide-react";

const services = [
  {
    icon: Server,
    title: "Managed Infrastructure",
    href: "/infrastructure",
    description: "What it enables: Operational continuity, resilient systems, and the technical foundation that makes every governance layer above it enforceable. You cannot govern what you do not control.",
    items: [
      "Managed infrastructure platform — computers, networks, cloud, endpoints",
      "Infrastructure monitoring and resilience aligned to your regulatory requirements",
      "Endpoint and cloud management with governance controls",
      "Disaster recovery governance and business continuity",
    ],
  },
  {
    icon: Shield,
    title: "Cybersecurity Governance",
    href: "/cybersecurity",
    description: "What it enables: Continuous security posture visibility, vendor risk control, and incident readiness — so a security event does not become a regulatory event.",
    items: [
      "Security posture monitoring and gap analysis",
      "Vulnerability management oversight",
      "Vendor and third-party risk evaluation",
      "Incident response governance",
      "Compliance readiness monitoring",
    ],
  },
  {
    icon: Database,
    title: "Data Governance",
    href: "/data-governance",
    description: "What it enables: Documented classification, retention, lineage, and access controls across every system — so your data posture is defensible before a regulator, auditor, or client ever asks.",
    items: [
      "Data classification and sensitive data inventory",
      "Records retention aligned to SEC Rule 17a-4, FINRA Rule 4511, and HIPAA",
      "Data lineage and AI audit trails",
      "Access control governance and audit logs",
      "Off-channel communications capture and retention",
    ],
  },
  {
    icon: Brain,
    title: "AI Governance",
    href: "/ai-governance",
    description: "What it enables: Confident AI adoption with documented oversight — so your organization can deploy, scale, and benefit from AI without creating the governance gaps regulators are now actively examining.",
    items: [
      "AI usage discovery and monitoring across your entire environment",
      "AI governance framework development aligned to SEC, FINRA, and HIPAA",
      "Technology risk oversight",
      "Regulatory readiness for emerging AI frameworks",
      "Board and executive-level AI governance reporting",
    ],
  },
];

const lifecycle = [
  {
    icon: Search,
    number: "01",
    label: "BASELINE",
    title: "Free Governance Score",
    description: "We assess your current posture across infrastructure, cybersecurity, AI usage, vendor risk, and compliance readiness. You receive a prioritized gap map and a clear picture of where you stand before the program begins.",
  },
  {
    icon: Layers,
    number: "02",
    label: "BUILD",
    title: "Program Construction",
    description: "Policies, control frameworks, evidence structures, AI registers, vendor risk processes, and reporting templates — built for your specific regulatory environment, not adapted from a generic template.",
  },
  {
    icon: Cog,
    number: "03",
    label: "OPERATE",
    title: "Continuous Operation",
    description: "The program runs continuously. Infrastructure is managed, controls are enforced, AI tools are monitored, vendors are assessed, and support is provided — as an ongoing function, not a project.",
  },
  {
    icon: FileCheck,
    number: "04",
    label: "EVIDENCE",
    title: "Real-Time Evidence Assembly",
    description: "Audit evidence is assembled continuously — logs, access reviews, policy attestations, AI oversight records, and vendor assessments. Nothing is reconstructed before an exam.",
  },
  {
    icon: BarChart3,
    number: "05",
    label: "REPORT",
    title: "Monthly & Quarterly Reporting",
    description: "Monthly governance status reports and quarterly executive control reports — so leadership always knows where the program stands and what is open.",
  },
  {
    icon: RefreshCw,
    number: "06",
    label: "IMPROVE",
    title: "Continuous Improvement",
    description: "As regulations change, AI tools evolve, and your organization grows, the program adapts. New tools enter the framework. New requirements are addressed. The governance layer never falls behind.",
  },
];

const GovernancePage = () => (
  <Layout>
    <section className="section-navy relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `linear-gradient(hsl(var(--warm-white)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--warm-white)) 1px, transparent 1px)`, backgroundSize: "60px 60px" }} />
      <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: "var(--gradient-gold)" }} />
      <div className="container mx-auto relative z-10 pt-32 pb-20 lg:pt-40 lg:pb-28">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-3xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="gold-line" />
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">The Centience Governance Program</p>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-[3.25rem] font-display font-extrabold leading-[1.1] mb-6">
            GRC Without Technical Enforcement{" "}
            <span className="text-gradient-gold">Is Just Documentation.</span>
          </h1>
          <p className="text-lg leading-relaxed opacity-70 mb-4 max-w-2xl">
            Governance, risk, and compliance programs that exist only in documentation do not protect organizations. They protect the documentation. Centience builds governance programs whose controls are run, checked, and documented across your infrastructure, cybersecurity, data, and AI environment — and operates them continuously.
          </p>
          <p className="text-lg leading-relaxed opacity-70 mb-10 max-w-2xl">
            Every layer works together. Every control is run, checked, and documented. Every piece of audit evidence is assembled in real time — not reconstructed before an exam.
          </p>
          <Button variant="cta" size="xl" asChild>
            <Link href="/assessments/governance-score">Get Your Free Assessment <ArrowRight size={16} /></Link>
          </Button>
          <p className="text-sm opacity-50 mt-5">
            Or call us directly:{" "}
            <a href="tel:+18779457177" className="text-gold hover:text-gold/80 transition-colors font-semibold">
              (877) 945-7177
            </a>
          </p>
        </motion.div>
      </div>
    </section>

    {/* Governance Programs */}
    <section className="py-24 lg:py-32 bg-muted">
      <div className="container mx-auto">
        <div className="max-w-2xl mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="gold-line" />
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">The Program</p>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-5 leading-tight">Four Integrated Governance Programs. One Accountable Firm.</h2>
          <p className="text-muted-foreground leading-relaxed">Technology governance at Centience is structured as a four-layer stack. Each layer is managed as part of a single ongoing program — not separate engagements delivered by separate vendors.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((svc, i) => (
            <motion.div key={svc.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}>
              <Link href={svc.href} className="card-premium p-8 block group h-full">
                <div className="w-11 h-11 rounded-lg bg-accent/10 text-accent flex items-center justify-center mb-5 group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                  <svc.icon size={20} />
                </div>
                <h3 className="font-display font-bold text-primary text-lg mb-3">{svc.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5 italic">{svc.description}</p>
                <ul className="space-y-2">
                  {svc.items.map((item) => (
                    <li key={item} className="text-sm text-muted-foreground flex items-start gap-2">
                      <CheckCircle2 size={14} className="text-accent mt-0.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Governance Lifecycle */}
    <section className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto">
        <div className="max-w-2xl mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="gold-line" />
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">How We Start</p>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-5 leading-tight">Baseline → Build → Operate → Evidence → Report → Improve</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">The Centience Governance Program follows a structured operating rhythm. Most firms stop at an assessment. Centience starts there and runs the program continuously from that point forward.</p>
          <p className="text-muted-foreground leading-relaxed font-medium">This is where most firms stop — at the assessment. This is where Centience starts.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {lifecycle.map((step, i) => (
            <motion.div key={step.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className="card-premium p-8">
              <span className="text-3xl font-display font-bold text-accent/15 block mb-3">{step.number}</span>
              <span className="text-[10px] font-bold tracking-[0.3em] text-accent">{step.label}</span>
              <h3 className="font-display font-bold text-primary text-lg mt-2 mb-3">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    <FAQSection items={governanceFaqs} heading="Technology Governance — FAQ" />

    {/* Related Industries */}
    <section className="py-16 bg-muted/50 border-t border-border">
      <div className="container mx-auto">
        <div className="max-w-4xl">
          <h2 className="text-xl font-display font-bold text-primary mb-2">Industries We Serve</h2>
          <p className="text-sm text-muted-foreground mb-8">Centience delivers continuous governance programs for regulated organizations across multiple industries.</p>
          <div className="grid sm:grid-cols-3 gap-4 mb-8">
            <a href="/industries/financial-services" className="card-premium p-5 block hover:border-accent/50 transition-colors group">
              <div className="flex items-center gap-2 mb-2">
                <ArrowRight size={14} className="text-accent group-hover:translate-x-1 transition-transform" />
                <span className="font-semibold text-primary text-sm">Financial Services</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">Continuous governance for SEC/FINRA regulated organizations.</p>
            </a>
            <a href="/industries/healthcare" className="card-premium p-5 block hover:border-accent/50 transition-colors group">
              <div className="flex items-center gap-2 mb-2">
                <ArrowRight size={14} className="text-accent group-hover:translate-x-1 transition-transform" />
                <span className="font-semibold text-primary text-sm">Healthcare</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">HIPAA-aligned continuous governance programs.</p>
            </a>
            <a href="/industries/private-equity" className="card-premium p-5 block hover:border-accent/50 transition-colors group">
              <div className="flex items-center gap-2 mb-2">
                <ArrowRight size={14} className="text-accent group-hover:translate-x-1 transition-transform" />
                <span className="font-semibold text-primary text-sm">Private Equity</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">Portfolio-level governance from hold period through exit.</p>
            </a>
          </div>
          <div className="border border-accent/20 rounded-xl p-5 bg-accent/5 mb-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-2">How Data Governance Connects</p>
            <p className="text-sm text-muted-foreground leading-relaxed mb-3">Data governance is the control layer running through every program Centience manages. Infrastructure holds data. Cybersecurity protects it. AI consumes it. Data governance defines what it is, who can access it, and how long it exists — the thread that makes every other layer defensible.</p>
            <a href="/data-governance" className="text-accent hover:text-accent/80 transition-colors text-sm font-medium flex items-center gap-1">
              <ArrowRight size={12} /> Data Governance Program
            </a>
          </div>
          <div className="flex flex-wrap gap-4 items-center">
            <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Related Programs:</span>
            <a href="/data-governance" className="text-accent hover:text-accent/80 transition-colors text-sm font-medium flex items-center gap-1">
              <ArrowRight size={12} /> Data Governance
            </a>
            <a href="/ai-governance" className="text-accent hover:text-accent/80 transition-colors text-sm font-medium flex items-center gap-1">
              <ArrowRight size={12} /> AI Governance Program
            </a>
            <a href="/cybersecurity" className="text-accent hover:text-accent/80 transition-colors text-sm font-medium flex items-center gap-1">
              <ArrowRight size={12} /> Cybersecurity Governance
            </a>
            <a href="/infrastructure" className="text-accent hover:text-accent/80 transition-colors text-sm font-medium flex items-center gap-1">
              <ArrowRight size={12} /> Infrastructure Governance
            </a>
          </div>
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="section-navy py-20 lg:py-28">
      <div className="container mx-auto text-center max-w-2xl">
        <h2 className="text-3xl md:text-4xl font-display font-bold mb-5">The Program Starts With a Free Governance Score.</h2>
        <p className="text-lg opacity-70 mb-6">The Free Governance Score evaluates your posture across infrastructure, cybersecurity, AI, and compliance — then delivers a prioritized gap map and program enrollment recommendation instantly.</p>
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm opacity-50 mb-10">
          <span>✓ Free — no cost, no commitment</span>
          <span>✓ Results instantly</span>
          <span>✓ Documented track record of successful outcomes</span>
        </div>
        <Button variant="cta" size="xl" asChild>
          <Link href="/assessments/governance-score">Get Your Free Governance Score <ArrowRight size={16} /></Link>
        </Button>
        <p className="text-sm opacity-50 mt-5">
          Or call us directly:{" "}
          <a href="tel:+18779457177" className="text-gold hover:text-gold/80 transition-colors font-semibold">
            (877) 945-7177
          </a>
        </p>
      </div>
    </section>
  </Layout>
);

export default GovernancePage;
