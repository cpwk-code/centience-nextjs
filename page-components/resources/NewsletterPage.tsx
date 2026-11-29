"use client";
import Layout from "@/components/Layout";
import NewsletterSignupForm from "@/components/NewsletterSignupForm";

const NewsletterPage = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="section-navy pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="container mx-auto max-w-3xl text-center">
          <div className="flex items-center gap-3 justify-center mb-6">
            <div className="gold-line" />
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Centience Insights</p>
            <div className="gold-line" />
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-extrabold mb-6">
            Stay Current on Technology Governance Requirements
          </h1>
          <p className="text-lg opacity-70 leading-relaxed">
            Regulatory requirements evolve continuously. Subscribe for a short briefing every other Tuesday on SEC, FINRA, NFA and AI governance developments affecting regulated firms.
          </p>
        </div>
      </section>

      {/* Newsletter Form */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="container mx-auto max-w-lg">
          <NewsletterSignupForm />
        </div>
      </section>
    </Layout>
  );
};

export default NewsletterPage;
