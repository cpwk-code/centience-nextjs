"use client";
import { useState, useRef, useEffect } from "react";
import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Building2, CheckCircle, AlertCircle, Loader2, ArrowRight } from "lucide-react";

declare global {
  interface Window {
    hcaptcha: {
      render: (container: string | HTMLElement, params: object) => string;
      getResponse: (widgetId?: string) => string;
      reset: (widgetId?: string) => void;
    };
  }
}

const SERVICES = [
  "AI Governance",
  "Cybersecurity Governance",
  "Infrastructure Governance",
  "Technology Governance",
  "Co-Management",
  "Other",
];

const ContactPage = () => {
  const locations = [
    { name: "New York City", address: "1350 Ave of the Americas, Fl 3", state: "NY" },
    { name: "White Plains", address: "333 Mamaroneck Avenue #431", state: "NY" },
    { name: "Miami", address: "200 S. Biscayne Blvd.", state: "FL" },
    { name: "Palm Beach Gardens", address: "4440 PGA Boulevard, Suite 600", state: "FL" },
  ];

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    jobTitle: "",
    service: "",
    message: "",
    website: "", // honeypot — real users leave this empty; bots fill it
    smsConsent: false,
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const captchaRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);

  useEffect(() => {
    const renderCaptcha = () => {
      if (captchaRef.current && window.hcaptcha && widgetIdRef.current === null) {
        widgetIdRef.current = window.hcaptcha.render(captchaRef.current, {
          sitekey: "192c995a-cf56-4420-9c18-d6c8353845e8",
          theme: "light",
        });
      }
    };
    if (window.hcaptcha) {
      renderCaptcha();
    } else {
      const interval = setInterval(() => {
        if (window.hcaptcha) {
          clearInterval(interval);
          renderCaptcha();
        }
      }, 300);
      return () => clearInterval(interval);
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    const captchaToken = window.hcaptcha?.getResponse(widgetIdRef.current ?? undefined);
    if (!captchaToken) {
      setErrorMsg("Please complete the captcha verification.");
      return;
    }

    if (!form.service) {
      setErrorMsg("Please select a reason for contacting us.");
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          smsConsentText: form.smsConsent
            ? "I consent to receive conversational and customer-care text messages from Centience — replies to your inquiries, scheduling and appointment coordination, onboarding assistance, and account and service notifications — at the phone number provided. My consent is not a condition of purchase. Msg & data rates may apply. Msg frequency varies. Reply HELP for assistance or STOP to opt out."
            : "",
          captchaToken,
        }),
      });
      if (!res.ok) throw new Error("Submission failed");
      setStatus("success");
      setForm({ firstName: "", lastName: "", email: "", phone: "", company: "", jobTitle: "", service: "", message: "", smsConsent: false });
      window.hcaptcha?.reset(widgetIdRef.current ?? undefined);
      widgetIdRef.current = null;
    } catch {
      setStatus("error");
      setErrorMsg("Something went wrong. Please try again or call us directly.");
    }
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="section-navy relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: "var(--gradient-gold)" }} />
        <div className="container mx-auto relative z-10 pt-32 pb-16 lg:pt-40 lg:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl mx-auto text-center"
          >
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="gold-line" />
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Contact Us</p>
              <div className="gold-line" />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-[3.25rem] font-display font-extrabold leading-[1.1] mb-6">
              Let's Talk About What Governance Looks Like{" "}
              <span className="text-gradient-gold">for Your Organization.</span>
            </h1>
            <p className="text-lg leading-relaxed opacity-70 max-w-2xl mx-auto">
              Whether you are responding to an upcoming regulatory examination, deploying AI across
              your organization, or simply trying to understand where your governance gaps are — the
              right starting point is a conversation. Centience serves regulated organizations across
              financial services, healthcare, private equity, legal, accounting, and non-profit sectors.
              Every engagement starts with a governance assessment — a clear picture of where you
              stand, delivered instantly.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Bar */}
      <section className="py-8 bg-muted border-b border-border">
        <div className="container mx-auto">
          <div className="flex flex-wrap justify-center gap-8 lg:gap-16">
            <motion.a whileHover={{ scale: 1.05 }} href="mailto:hello@centience.ai"
              className="flex items-center gap-3 text-foreground hover:text-accent transition-colors group">
              <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                <Mail className="w-5 h-5 text-accent" />
              </div>
              <span className="font-medium">hello@centience.ai</span>
            </motion.a>
            <motion.a whileHover={{ scale: 1.05 }} href="tel:+18779457177"
              className="flex items-center gap-3 text-foreground hover:text-accent transition-colors group">
              <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                <Phone className="w-5 h-5 text-accent" />
              </div>
              <span className="font-medium">877.945.7177</span>
            </motion.a>
            <div className="flex items-center gap-3 text-foreground">
              <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                <Clock className="w-5 h-5 text-accent" />
              </div>
              <span className="font-medium">Responsive Support</span>
            </div>
          </div>
        </div>
      </section>

      {/* Three Ways to Engage */}
      <section className="py-16 lg:py-20 bg-background">
        <div className="container mx-auto">
          <div className="max-w-2xl mx-auto mb-12 text-center">
            <div className="flex items-center justify-center gap-3 mb-4"><div className="gold-line" /><p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">Three Ways to Engage</p><div className="gold-line" /></div>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="card-premium p-8 text-center">
              <div className="w-12 h-12 rounded-full bg-accent/10 text-accent flex items-center justify-center mx-auto mb-5"><CheckCircle className="w-6 h-6" /></div>
              <h3 className="font-display font-bold text-primary text-lg mb-3">I want to understand my governance gaps</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">Start with the governance assessment. No commitment required. Instant results — your score in minutes.</p>
              <a href="/assessments/governance-score" className="inline-flex items-center gap-2 text-accent font-semibold text-sm hover:opacity-80 transition-opacity">Get Your Free Governance Score <ArrowRight className="w-4 h-4" /></a>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }} className="card-premium p-8 text-center">
              <div className="w-12 h-12 rounded-full bg-accent/10 text-accent flex items-center justify-center mx-auto mb-5"><Phone className="w-6 h-6" /></div>
              <h3 className="font-display font-bold text-primary text-lg mb-3">I'm preparing for an examination or audit</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">Call us directly. Examination timelines are specific and we will tell you honestly what is achievable in the time available.</p>
              <a href="tel:+18779457177" className="inline-flex items-center gap-2 text-accent font-semibold text-sm hover:opacity-80 transition-opacity"><Phone className="w-4 h-4" /> (877) 945-7177</a>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }} className="card-premium p-8 text-center">
              <div className="w-12 h-12 rounded-full bg-accent/10 text-accent flex items-center justify-center mx-auto mb-5"><Building2 className="w-6 h-6" /></div>
              <h3 className="font-display font-bold text-primary text-lg mb-3">I'm a partner or advisor</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">Contact us through the form or call directly. We will walk you through the co-delivery model.</p>
              <a href="/partners" className="inline-flex items-center gap-2 text-accent font-semibold text-sm hover:opacity-80 transition-opacity">Contact Us About Partnership <ArrowRight className="w-4 h-4" /></a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What Happens Next */}
      <section className="py-16 lg:py-20 bg-muted">
        <div className="container mx-auto max-w-3xl">
          <div className="flex items-center gap-3 mb-4"><div className="gold-line" /><p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">What Happens Next</p></div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-5">No Pressure. No Obligation. A Straight Conversation.</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">When you contact Centience, you will hear back within one business day. We will ask a few questions about your organization, your regulatory environment, and what is prompting the conversation. Then we will tell you honestly whether a governance assessment makes sense and what it would cover.</p>
          <p className="text-muted-foreground leading-relaxed mb-8">If it does — most assessments complete in minutes and you leave with a clear, prioritized roadmap regardless of whether you engage further.</p>
          <blockquote className="border-l-4 border-accent pl-5 py-3 bg-card rounded-r-lg">
            <p className="text-primary font-semibold leading-relaxed">This is where most firms stop — at the assessment. This is where Centience starts.</p>
          </blockquote>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-background">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-3"
            >
              <div className="card-premium p-8 lg:p-10">
                <h2 className="text-2xl lg:text-3xl font-display font-bold text-primary mb-2">Get in Touch</h2>
                <p className="text-muted-foreground mb-8">Fill out the form below and we&apos;ll get back to you within 24 hours.</p>

                {status === "success" ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-16 text-center gap-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
                      <CheckCircle className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-2xl font-display font-bold text-primary">Message Received</h3>
                    <p className="text-muted-foreground max-w-sm">
                      Thank you for reaching out. A Centience specialist will contact you within 24 hours.
                    </p>
                    <button
                      onClick={() => setStatus("idle")}
                      className="mt-4 text-accent font-semibold hover:underline text-sm"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Honeypot — hidden from real users; bots that fill it are rejected server-side */}
                    <input
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      value={form.website}
                      onChange={handleChange}
                      style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }}
                    />
                    {/* Name row */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">First Name <span className="text-accent">*</span></label>
                        <input
                          name="firstName" value={form.firstName} onChange={handleChange} required
                          className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition"
                          placeholder="John"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">Last Name <span className="text-accent">*</span></label>
                        <input
                          name="lastName" value={form.lastName} onChange={handleChange} required
                          className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition"
                          placeholder="Smith"
                        />
                      </div>
                    </div>

                    {/* Email + Phone */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">Work Email <span className="text-accent">*</span></label>
                        <input
                          name="email" type="email" value={form.email} onChange={handleChange} required
                          className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition"
                          placeholder="john@company.com"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">Phone Number</label>
                        <input
                          name="phone" type="tel" value={form.phone} onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition"
                          placeholder="+1 (555) 000-0000"
                        />
                      </div>
                    </div>

                    {/* Company + Job Title */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">Company <span className="text-accent">*</span></label>
                        <input
                          name="company" value={form.company} onChange={handleChange} required
                          className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition"
                          placeholder="Acme Corp"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">Job Title</label>
                        <input
                          name="jobTitle" value={form.jobTitle} onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition"
                          placeholder="CTO"
                        />
                      </div>
                    </div>

                    {/* Reason for Contacting */}
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">Reason for Contacting <span className="text-accent">*</span></label>
                      <select
                        name="service" value={form.service} onChange={handleChange} required
                        className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition appearance-none"
                      >
                        <option value="" disabled>Select a service…</option>
                        {SERVICES.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">Message</label>
                      <textarea
                        name="message" value={form.message} onChange={handleChange} rows={4}
                        className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition resize-none"
                        placeholder="Tell us about your project or challenge…"
                      />
                    </div>

                    {/* SMS opt-in (A2P 10DLC consent) — optional, unchecked by default */}
                    <div className="flex items-start gap-3 rounded-lg border border-border bg-background/50 p-4">
                      <input
                        id="smsConsent"
                        type="checkbox"
                        checked={form.smsConsent}
                        onChange={(e) => setForm((prev) => ({ ...prev, smsConsent: e.target.checked }))}
                        className="mt-0.5 h-4 w-4 shrink-0 accent-accent cursor-pointer"
                      />
                      <label htmlFor="smsConsent" className="text-xs leading-relaxed text-muted-foreground cursor-pointer">
                        I consent to receive conversational and customer-care text messages from Centience &mdash; replies to your inquiries, scheduling and appointment coordination, onboarding assistance, and account and service notifications &mdash; at the phone number I provided. I acknowledge that my consent is not a condition of purchase. Msg &amp; data rates may apply. Msg frequency varies. Reply HELP for assistance or STOP to opt out. See our{" "}
                        <a href="/privacy-policy" className="text-accent hover:underline">Privacy Policy</a> and{" "}
                        <a href="/sms-terms" className="text-accent hover:underline">SMS Terms</a>.
                      </label>
                    </div>

                    {/* hCaptcha */}
                    <div>
                      <div ref={captchaRef} />
                    </div>

                    {/* Error */}
                    {errorMsg && (
                      <div className="flex items-center gap-2 text-red-600 text-sm">
                        <AlertCircle className="w-4 h-4 flex-shrink-0" />
                        {errorMsg}
                      </div>
                    )}

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="w-full py-4 px-8 rounded-lg font-display font-bold text-base transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                      style={{ background: "var(--gradient-gold)", color: "#0d1b2e" }}
                    >
                      {status === "loading" ? (
                        <><Loader2 className="w-5 h-5 animate-spin" /> Sending…</>
                      ) : (
                        "Send Message"
                      )}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>

            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-2 space-y-6"
            >
              <div>
                <h3 className="text-xl font-display font-bold text-primary mb-4 flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-accent" />
                  Our Offices
                </h3>
                <div className="space-y-4">
                  {locations.map((location, index) => (
                    <motion.div
                      key={location.name}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      className="card-premium p-5"
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <MapPin className="w-5 h-5 text-accent" />
                        </div>
                        <div>
                          <h4 className="font-display font-bold text-primary mb-1">{location.name}</h4>
                          <p className="text-muted-foreground text-sm">{location.address}</p>
                          <p className="text-accent text-sm font-medium">{location.state}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Immediate Help */}
              <div className="section-navy rounded-2xl p-6">
                <h4 className="text-lg font-display font-bold mb-3">Need Immediate Help?</h4>
                <p className="opacity-70 text-sm mb-4">
                  Our support team is ready to assist you with urgent IT issues.
                </p>
                <a href="tel:+18779457177"
                  className="inline-flex items-center gap-2 text-accent font-semibold hover:opacity-80 transition-opacity">
                  <Phone className="w-5 h-5" />
                  Call 877.945.7177
                </a>
              </div>

              {/* Why Partner */}
              <div className="card-premium p-6">
                <h4 className="font-display font-bold text-primary mb-4">Why Partner With Us?</h4>
                <ul className="space-y-3">
                  {["1,000+ organizations served (OfficeSafe & Compuwork heritage)", "20+ years of compliance expertise", "Dedicated, responsive support", "10+ year average client relationship"].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-muted-foreground text-sm">
                      <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ContactPage;
