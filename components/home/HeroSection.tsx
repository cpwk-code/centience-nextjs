import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Server, Lock, Database, Brain, Shield, Users } from "lucide-react";

const paths = [
  { icon: Server, title: "Managed IT", desc: "Help desk, devices, Microsoft 365 and cloud, run to a documented standard.", href: "/infrastructure" },
  { icon: Lock, title: "Managed Cybersecurity", desc: "Threat protection, vulnerability management and incident readiness.", href: "/cybersecurity" },
  { icon: Brain, title: "AI Governance", desc: "Approved tools, data boundaries and supervision for AI at work.", href: "/ai-governance" },
  { icon: Database, title: "Data Governance", desc: "Access, retention and sensitive data, controlled and recorded.", href: "/data-governance" },
  { icon: Shield, title: "Governance & Controls", desc: "One program that turns all of it into evidence.", href: "/governance", program: true },
  { icon: Users, title: "Co-Managed", desc: "Keep your IT provider. We add security, governance and evidence.", href: "/co-management" },
];

const stats = [
  { value: "20+", label: "Years serving regulated firms" },
  { value: "1,000+", label: "Organizations served" },
  { value: "10+", label: "Year average client relationship" },
];

const HeroSection = () => (
  <section className="section-navy relative overflow-hidden w-full">
    <div
      className="absolute inset-0 opacity-[0.03]"
      style={{
        backgroundImage: `linear-gradient(hsl(var(--warm-white)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--warm-white)) 1px, transparent 1px)`,
        backgroundSize: "60px 60px",
      }}
    />

    <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: "var(--gradient-gold)" }} />

    <div className="container mx-auto relative z-10 pt-24 pb-16 lg:pt-40 lg:pb-28">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="w-full max-w-xl"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="gold-line" />
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              Managed IT, security &amp; AI governance for investment firms
            </p>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-display font-extrabold leading-[1.08] mb-6">
            Run your IT.
            <br />
            Secure your firm.
            <br />
            <span className="text-gradient-gold">Prove your controls.</span>
          </h1>

          <p className="text-lg leading-relaxed mb-10 opacity-75">
            Centience manages your technology and cybersecurity, governs how your firm uses AI, and keeps the evidence
            your CCO and examiners ask for. As your complete IT team, or alongside the one you have.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap gap-4 mb-6 w-full">
            <Button variant="cta" size="xl" asChild className="w-full sm:w-auto">
              <Link href="/book-review">
                Book a 30-minute review <ArrowRight size={16} />
              </Link>
            </Button>
            <Button variant="cta-outline" size="xl" asChild className="w-full sm:w-auto">
              <Link href="#engagement">Compare ways to work with us</Link>
            </Button>
          </div>

          <p className="text-sm opacity-60 mb-12">
            Prefer to call?{" "}
            <a href="tel:+18779457177" className="text-gold hover:text-gold/80 transition-colors font-semibold">
              (877) 945-7177
            </a>
          </p>

          <div className="grid grid-cols-3 gap-4 pt-8 border-t border-border/10">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-display font-bold text-gold">{stat.value}</p>
                <p className="text-xs text-warm-white/60 mt-1 uppercase tracking-wider leading-snug">{stat.label}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-warm-white/50 mt-4 leading-relaxed">
            Through our OfficeSafe and Compuwork heritage, serving regulated firms since 2005.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="lg:pt-[52px]"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {paths.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className={`rounded-xl border bg-primary/30 backdrop-blur-sm p-6 lg:p-7 hover:bg-primary/40 transition-colors duration-300 block ${
                  item.program ? "border-gold/60 hover:border-gold" : "border-border/10 hover:border-gold/30"
                }`}
              >
                {item.program ? (
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-gold mb-3">The program</p>
                ) : (
                  <item.icon size={22} className="text-gold mb-3" />
                )}
                <h3 className="font-display font-bold text-base mb-2">{item.title}</h3>
                <p className="text-sm opacity-70 leading-relaxed">{item.desc}</p>
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default HeroSection;
