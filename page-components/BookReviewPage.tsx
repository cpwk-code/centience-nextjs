"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { ArrowRight, CalendarClock, CheckCircle2, Loader2 } from "lucide-react";
import Layout from "@/components/Layout";
import HCaptcha from "@/components/HCaptcha";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { trackEvent } from "@/lib/analytics";

/** Microsoft Bookings, via the branded redirect in app/book/[person]/route.ts. */
const BOOKING_URL = "/book/orvillem";

const INTENTS = [
  { id: "managed-it", label: "Managed IT" },
  { id: "security", label: "Cybersecurity" },
  { id: "co-managed", label: "Keep my IT provider" },
  { id: "ai", label: "AI governance" },
  { id: "governance", label: "Governance & controls" },
  { id: "platform", label: "Platform walkthrough" },
  { id: "partner", label: "Partnering with Centience" },
] as const;

type IntentId = (typeof INTENTS)[number]["id"];

const agenda = [
  { n: 1, title: "Your situation", text: "How IT works at your firm today, who provides it and what is changing." },
  { n: 2, title: "Your risks", text: "Security, AI use and the evidence you can or cannot show today." },
  { n: 3, title: "The right model", text: "Fully managed, co-managed or governance only, and practical next steps." },
];

const BookReviewPage = () => {
  const [intent, setIntent] = useState<IntentId>("managed-it");
  const [form, setForm] = useState({ name: "", email: "", company: "", note: "", website: "" });
  const [captchaToken, setCaptchaToken] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  // Preselect the topic from ?intent= (set by the buttons on each service page).
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("intent");
    if (q && INTENTS.some((i) => i.id === q)) setIntent(q as IntentId);
  }, []);

  const intentLabel = INTENTS.find((i) => i.id === intent)?.label ?? intent;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!captchaToken) {
      toast.error("Please complete the captcha verification.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          company: form.company,
          service: `30-minute review: ${intentLabel}`,
          message: `30-minute review request (${intentLabel}).${form.note ? `\n\n${form.note}` : ""}`,
          referringPage: `/book-review?intent=${intent}`,
          captchaToken,
          website: form.website,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error(data.error || "We could not send your request. Please call (877) 945-7177.");
        return;
      }
      setSent(true);
      trackEvent("review_request_submitted", { intent });
    } catch {
      toast.error("We could not send your request. Please call (877) 945-7177.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout>
      <section className="section-navy relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: "var(--gradient-gold)" }} />
        <div className="container mx-auto relative z-10 pt-32 pb-16 lg:pt-40 lg:pb-20">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="gold-line" />
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Book a review</p>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-[3.25rem] font-display font-extrabold leading-[1.1] mb-6">
              Book a 30-minute review.
            </h1>
            <p className="text-lg leading-relaxed opacity-75">
              Bring one question about your IT, security or AI use. No system access is needed for the first call.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-background overflow-x-hidden">
        <div className="container mx-auto grid lg:grid-cols-[1fr_1.15fr] gap-10 lg:gap-14 items-start">
          <div className="rounded-xl bg-muted p-7 lg:p-8">
            <h2 className="font-display font-bold text-primary text-2xl mb-6">What we will cover</h2>
            <ol className="space-y-6 mb-8">
              {agenda.map((a) => (
                <li key={a.n} className="flex gap-4">
                  <span className="w-9 h-9 rounded-full bg-accent/15 text-accent font-bold flex items-center justify-center text-sm shrink-0">
                    {a.n}
                  </span>
                  <div>
                    <p className="font-display font-bold text-primary">{a.title}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{a.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Button variant="cta" size="lg" asChild className="w-full">
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("calendar_handoff_click", { intent })}>
                <CalendarClock size={18} /> Choose a time now
              </a>
            </Button>
            <p className="text-xs text-muted-foreground mt-3 text-center">
              Opens our Microsoft Bookings calendar in a new tab. You get a confirmation once your slot is reserved.
            </p>
          </div>

          <div>
            {sent ? (
              <div className="rounded-xl border border-border p-8 text-center">
                <CheckCircle2 size={40} className="text-accent mx-auto mb-4" />
                <h2 className="font-display font-bold text-primary text-2xl mb-2">Request received.</h2>
                <p className="text-muted-foreground mb-6">
                  We will reply by email within one business day to arrange a time. If you would rather pick one yourself now, use the calendar.
                </p>
                <Button variant="cta" asChild>
                  <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("calendar_handoff_click", { intent, placement: "after_request" })}>
                    Choose a time <ArrowRight size={16} />
                  </a>
                </Button>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-5">
                <div>
                  <h2 className="font-display font-bold text-primary text-2xl mb-1">Or send us a request</h2>
                  <p className="text-sm text-muted-foreground">We reply by email within one business day to find a time that works.</p>
                </div>
                <fieldset>
                  <legend className="text-sm font-semibold mb-2">What is this about?</legend>
                  <div className="flex flex-wrap gap-2">
                    {INTENTS.map((i) => (
                      <button
                        key={i.id}
                        type="button"
                        aria-pressed={intent === i.id}
                        onClick={() => setIntent(i.id)}
                        className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                          intent === i.id
                            ? "border-accent bg-accent/10 text-foreground font-semibold"
                            : "border-border text-muted-foreground hover:border-accent/50"
                        }`}
                      >
                        {i.label}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="br-name">Name</Label>
                    <Input id="br-name" required autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  </div>
                  <div>
                    <Label htmlFor="br-email">Work email</Label>
                    <Input id="br-email" type="email" required autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                  </div>
                </div>
                <div>
                  <Label htmlFor="br-company">Company</Label>
                  <Input id="br-company" required autoComplete="organization" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
                </div>
                <div>
                  <Label htmlFor="br-note">What would be useful to cover? (optional)</Label>
                  <Textarea id="br-note" rows={4} value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} />
                </div>
                {/* Honeypot: hidden from people, filled in by bots. */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                  <label htmlFor="br-website">Website</label>
                  <input id="br-website" tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} />
                </div>
                <HCaptcha onVerify={(t) => setCaptchaToken(t)} onExpire={() => setCaptchaToken("")} />
                <Button type="submit" variant="cta" size="lg" className="w-full" disabled={submitting || !captchaToken}>
                  {submitting ? <><Loader2 size={16} className="animate-spin" /> Sending</> : "Send request"}
                </Button>
                <p className="text-xs text-muted-foreground">
                  Prefer to call? <a href="tel:+18779457177" className="text-accent font-semibold">(877) 945-7177</a>. We use your
                  details only to arrange this conversation; see our <Link href="/privacy-policy" className="underline">privacy policy</Link>.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default BookReviewPage;
