import { Server, Shield, Brain, FileCheck, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const cards = [
  {
    icon: Server,
    title: "Managed Infrastructure",
    description:
      "Computers, networks, cloud, and endpoints — fully managed, monitored with automated alerts, and governed.",
  },
  {
    icon: Shield,
    title: "Cybersecurity Operations",
    description:
      "Security monitoring, vulnerability management, incident response, and compliance controls — run, checked, and documented.",
  },
  {
    icon: Brain,
    title: "AI Governance & Monitoring",
    description:
      "AI usage discovery, governance frameworks, and continuous monitoring across your organization's AI environment.",
  },
  {
    icon: FileCheck,
    title: "Audit-Ready Evidence",
    description:
      "Continuous evidence collection means your documentation is assembled before the auditor arrives — not after.",
  },
];

const stats = [
  { value: "Proven", label: "Audit & Exam Track Record" },
  { value: "Ongoing", label: "Infrastructure Monitoring" },
  { value: "20+", label: "Years Technical Operations" },
  { value: "1,000+", label: "Regulated Organizations Served" },
];

const TechnicalFoundation = () => (
  <section className="py-24 lg:py-32 bg-muted">
    <div className="container mx-auto">
      <div className="max-w-3xl mb-16">
        <div className="flex items-center gap-3 mb-4">
          <div className="gold-line" />
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-ink">
            The Technical Difference
          </p>
        </div>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-5 leading-tight">
          Governance Without Technical Control Is Just a Policy Document.
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          There are firms that write governance frameworks. There are firms that conduct compliance assessments. There are firms that manage IT infrastructure. Centience does all three — because effective governance requires control of the environment being governed.
        </p>
        <p className="text-muted-foreground leading-relaxed mb-4">
          When Centience manages your infrastructure, your cybersecurity, your data, and your AI environment, governance is not theoretical. Controls are run, checked, and documented. Evidence is continuously collected. When regulators arrive, the documentation is already assembled.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          That is why Centience maintains a documented track record of successful outcomes across client engagements — and why our average client relationship exceeds 10 years.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {cards.map((card, i) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="card-premium p-7"
          >
            <div className="w-11 h-11 rounded-lg bg-accent/10 text-accent flex items-center justify-center mb-5">
              <card.icon size={20} />
            </div>
            <h3 className="font-display font-bold text-primary text-base mb-2">{card.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{card.description}</p>
          </motion.div>
        ))}
      </div>

      {/* Stats bar */}
      <div className="rounded-xl border border-border bg-background p-8">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-2xl md:text-3xl font-display font-bold text-accent">
                {stat.value}
              </p>
              <p className="text-xs text-muted-foreground mt-2 uppercase tracking-wider">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Button variant="cta" size="xl" asChild>
            <Link href="/ai-governance">
              See How It Works <ArrowRight size={16} />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  </section>
);

export default TechnicalFoundation;
