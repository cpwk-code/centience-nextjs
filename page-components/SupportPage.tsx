"use client";
import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import { motion } from "framer-motion";
import { Mail, Phone, CalendarClock, ArrowRight } from "lucide-react";
import Link from "next/link";

const SUPPORT_EMAIL = "support@centience.ai";

const routes = [
  {
    icon: Mail,
    title: "Email support",
    text: "For most requests. Include your name, firm, what you were doing and what happened. Screenshots help.",
    action: { label: SUPPORT_EMAIL, href: `mailto:${SUPPORT_EMAIL}` },
  },
  {
    icon: Phone,
    title: "Urgent issues",
    text: "If people cannot work, or you suspect a security incident (a suspicious email that was opened, a lost device, unexpected account activity), call us now.",
    action: { label: "(877) 945-7177", href: "tel:+18779457177" },
  },
  {
    icon: CalendarClock,
    title: "Schedule a support session",
    text: "For planned work or a screen-sharing session at a time that suits you.",
    action: { label: "Pick a time", href: "/book/support" },
  },
];

const SupportPage = () => (
  <Layout>
    <section className="section-navy relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: "var(--gradient-gold)" }} />
      <div className="container mx-auto relative z-10 pt-32 pb-16 lg:pt-40 lg:pb-20">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="gold-line" />
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Client support</p>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-[3.25rem] font-display font-extrabold leading-[1.1] mb-6">
            Get help from Centience.
          </h1>
          <p className="text-lg leading-relaxed opacity-75">
            For Centience clients. Email us for most requests, call for anything urgent, or schedule a session. Support
            coverage hours are set out in your agreement.
          </p>
        </motion.div>
      </div>
    </section>

    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-3 gap-6">
          {routes.map((r, i) => (
            <AnimatedSection key={r.title} delay={i * 0.08} className="h-full">
              <div className="h-full card-premium p-7 flex flex-col">
                <div className="w-11 h-11 rounded-lg bg-accent/10 text-accent flex items-center justify-center mb-4">
                  <r.icon size={20} />
                </div>
                <h2 className="font-display font-bold text-primary text-xl mb-2">{r.title}</h2>
                <p className="text-muted-foreground leading-relaxed mb-6">{r.text}</p>
                <a
                  href={r.action.href}
                  {...(r.action.href.startsWith("/book") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="mt-auto inline-flex items-center gap-2 font-semibold text-gold-ink hover:underline underline-offset-2"
                >
                  {r.action.label} <ArrowRight size={14} />
                </a>
              </div>
            </AnimatedSection>
          ))}
        </div>
        <p className="text-sm text-muted-foreground mt-10 max-w-3xl">
          Not a client yet?{" "}
          <Link href="/book-review" className="text-gold-ink font-semibold hover:underline underline-offset-2">
            Book a 30-minute review
          </Link>{" "}
          or see{" "}
          <Link href="/trust" className="text-gold-ink font-semibold hover:underline underline-offset-2">
            how we protect your data
          </Link>
          .
        </p>
      </div>
    </section>
  </Layout>
);

export default SupportPage;
