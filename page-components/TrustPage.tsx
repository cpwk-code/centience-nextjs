"use client";
import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import BookReviewSection from "@/components/BookReviewSection";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Lock, Eye, Bot, FileText, LifeBuoy, ArrowRight, BadgeCheck, KeyRound } from "lucide-react";

const SECURITY_REQUEST =
  "mailto:hello@centience.ai?subject=Security%20documentation%20request&body=Firm%20name%3A%0AWhat%20you%20need%20(questionnaire%2C%20policies%2C%20other)%3A%0A";

const practices = [
  {
    icon: BadgeCheck,
    title: "SOC 2",
    text: "Our SOC 2 audit is in progress. We will publish the timing once the audit period is scheduled, and we can walk you through our controls in the meantime.",
  },
  {
    icon: KeyRound,
    title: "Access controls",
    text: "Multi-factor authentication on every Centience staff account, and regular reviews of who has access to customer data.",
  },
  {
    icon: MapPin,
    title: "Where your data lives",
    text: "Data in the Centience platform is stored in the United States, in our database provider's US East (Ohio) region.",
  },
  {
    icon: Lock,
    title: "Encryption",
    text: "Data is encrypted in transit with TLS and encrypted at rest by our hosting and database providers.",
  },
  {
    icon: Eye,
    title: "Read-only checks",
    text: "Control checks use read-only connections to your systems. Changes to your environment are made only under your agreement, through the access you authorize.",
  },
  {
    icon: Bot,
    title: "AI activity records",
    text: "For firms using Claude Enterprise, AI activity is collected through Anthropic's Compliance API using a key your firm issues and can revoke at any time. Records are stored with the rest of your platform data and are visible only to your firm's authorized users and the Centience team supporting your account. We do not use customer data to train AI models.",
  },
  {
    icon: FileText,
    title: "Your agreement sets the terms",
    text: "Retention, notification of security incidents and the scope of our access are written into your agreement, so they are specific to your firm rather than a general promise.",
  },
  {
    icon: LifeBuoy,
    title: "Due diligence",
    text: "We complete security questionnaires and share our policies and documentation with prospective customers, under NDA where needed.",
  },
];

const providers = [
  ["Supabase", "Application database for the Centience platform", "Platform records, evidence, AI activity records", "US East (Ohio)"],
  ["Vercel", "Hosting for centience.ai", "Website form submissions in transit", "United States"],
  ["HubSpot", "Customer relationship management", "Contact details of prospects and customers", "Per HubSpot account settings"],
  ["Resend", "Email delivery", "Names and email addresses", "United States"],
  ["Microsoft", "Email and meeting scheduling", "Correspondence and meeting details", "Per Microsoft 365 tenant"],
];

const TrustPage = () => (
  <Layout>
    <section className="section-navy relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: "var(--gradient-gold)" }} />
      <div className="container mx-auto relative z-10 pt-32 pb-20 lg:pt-40 lg:pb-24">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-3xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="gold-line" />
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Trust &amp; Security</p>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-[3.25rem] font-display font-extrabold leading-[1.1] mb-6">
            How Centience protects <span className="text-gradient-gold">your data.</span>
          </h1>
          <p className="text-lg leading-relaxed opacity-75 mb-8">
            We run security for regulated firms, so we hold our own operation to the same standard. Here is where your data
            lives, who can see it, how AI activity records are handled and which providers process data for us.
          </p>
          <Button variant="cta" size="xl" asChild>
            <a href={SECURITY_REQUEST}>
              Request our security documentation <ArrowRight size={16} />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>

    <section className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-6">
          {practices.map((p, i) => (
            <AnimatedSection key={p.title} delay={(i % 2) * 0.06} className="h-full">
              <div className="h-full card-premium p-7">
                <div className="w-10 h-10 rounded-lg bg-accent/10 text-accent flex items-center justify-center mb-4">
                  <p.icon size={19} />
                </div>
                <h2 className="font-display font-bold text-primary text-xl mb-2">{p.title}</h2>
                <p className="text-muted-foreground leading-relaxed">{p.text}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    <section className="py-20 lg:py-28 bg-muted">
      <div className="container mx-auto">
        <AnimatedSection>
          <div className="max-w-3xl mb-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="gold-line" />
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-ink">Service providers</p>
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-4 leading-tight">
              Who processes data for us.
            </h2>
            <p className="text-lg text-muted-foreground">
              The providers that store or process customer and prospect data on our behalf, what for and where.
            </p>
          </div>
        </AnimatedSection>
        <AnimatedSection>
          <div className="overflow-x-auto rounded-xl border border-border bg-card">
            <table className="w-full text-sm min-w-[640px]">
              <thead className="bg-muted/60">
                <tr>
                  {["Provider", "Purpose", "Data", "Location"].map((h) => (
                    <th key={h} className="text-left font-display font-bold text-primary px-5 py-4">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {providers.map(([name, purpose, data, region]) => (
                  <tr key={name} className="border-t border-border">
                    <td className="px-5 py-4 font-medium text-foreground">{name}</td>
                    <td className="px-5 py-4 text-muted-foreground">{purpose}</td>
                    <td className="px-5 py-4 text-muted-foreground">{data}</td>
                    <td className="px-5 py-4 text-muted-foreground">{region}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-muted-foreground mt-6 max-w-3xl">
            Questions about a provider, or need this list for your vendor review?{" "}
            <a href={SECURITY_REQUEST} className="text-accent font-semibold">Ask us</a>. See also our{" "}
            <Link href="/privacy-policy" className="text-accent font-semibold">privacy policy</Link>.
          </p>
        </AnimatedSection>
      </div>
    </section>

    <BookReviewSection
      heading="Doing due diligence on Centience?"
      text="Book a call with our team to go through your security questionnaire, or request our documentation by email."
    />
  </Layout>
);

export default TrustPage;
