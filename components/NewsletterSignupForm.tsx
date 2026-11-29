"use client";
import { useState } from "react";
import { Mail } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import HCaptcha from "@/components/HCaptcha";

export const NEWSLETTER_CADENCE = "A short briefing every other Tuesday. Unsubscribe anytime.";

const INDUSTRIES = [
  "Financial Services",
  "Healthcare",
  "Law Firms",
  "Private Equity",
  "Accounting & CPA",
  "Non-Profit",
  "Other",
];

/**
 * The newsletter signup form, shared by /resources/newsletter and /insights.
 * Posts to /api/newsletter-signup with the hCaptcha token and a hidden
 * honeypot field, as the server-side guard expects.
 */
const NewsletterSignupForm = ({ idPrefix = "nl" }: { idPrefix?: string }) => {
  const [submitted, setSubmitted] = useState(false);
  const [captchaToken, setCaptchaToken] = useState("");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", industry: "", website: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!captchaToken) {
      toast.error("Please complete the captcha verification.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/newsletter-signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, captchaToken }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error(data.error || "Failed to subscribe. Please try again.");
        return;
      }
      setSubmitted(true);
    } catch {
      toast.error("Failed to subscribe. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="py-8 text-center">
        <Mail size={40} className="text-accent mx-auto mb-4" />
        <h3 className="font-display font-semibold text-primary text-lg mb-2">You're subscribed!</h3>
        <p className="text-sm text-muted-foreground">{NEWSLETTER_CADENCE}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-left">
      <div>
        <Label htmlFor={`${idPrefix}-name`}>Name</Label>
        <Input
          id={`${idPrefix}-name`}
          required
          placeholder="Full name"
          autoComplete="name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
      </div>
      <div>
        <Label htmlFor={`${idPrefix}-email`}>Email</Label>
        <Input
          id={`${idPrefix}-email`}
          type="email"
          required
          placeholder="Work email"
          autoComplete="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
      </div>
      <div>
        <Label>Industry</Label>
        <Select onValueChange={(val) => setForm({ ...form, industry: val })}>
          <SelectTrigger>
            <SelectValue placeholder="Select industry" />
          </SelectTrigger>
          <SelectContent>
            {INDUSTRIES.map((i) => (
              <SelectItem key={i} value={i}>{i}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      {/* Honeypot: hidden from people, filled in by bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={`${idPrefix}-website`}>Website</label>
        <input
          id={`${idPrefix}-website`}
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>
      <div className="flex justify-center">
        <HCaptcha
          onVerify={(token) => setCaptchaToken(token)}
          onExpire={() => setCaptchaToken("")}
        />
      </div>
      <Button
        variant="cta"
        size="lg"
        type="submit"
        className="w-full"
        disabled={!captchaToken || loading}
      >
        {loading ? "Subscribing..." : "Send Me Governance Updates"}
      </Button>
      <p className="text-xs text-muted-foreground text-center">{NEWSLETTER_CADENCE}</p>
    </form>
  );
};

export default NewsletterSignupForm;
