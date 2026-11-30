"use client";
import Layout from "@/components/Layout";
import HeroSection from "@/components/home/HeroSection";
import TrustBar from "@/components/home/TrustBar";
import EngagementSection from "@/components/home/EngagementSection";
import WhyCentienceSection from "@/components/home/WhyCentienceSection";
import CustomerStories from "@/components/CustomerStories";
import FounderQuote from "@/components/home/FounderQuote";
import TrustTeaser from "@/components/home/TrustTeaser";
import PlatformSection from "@/components/home/PlatformSection";
import IndustriesSection from "@/components/home/IndustriesSection";
import FAQSection from "@/components/FAQSection";
import BookReviewSection from "@/components/BookReviewSection";
import { homeFaqs } from "@/data/homeFaqs";

const Index = () => (
  <Layout>
    <HeroSection />
    <TrustBar />
    <EngagementSection />
    <WhyCentienceSection />
    <CustomerStories />
    <FounderQuote />
    <TrustTeaser />
    <PlatformSection />
    <IndustriesSection />
    <FAQSection items={homeFaqs} heading="Common questions" />
    <BookReviewSection />
  </Layout>
);

export default Index;
