import { Helmet } from "react-helmet-async";
import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/home/HeroSection";
import CategorySection from "@/components/home/CategorySection";
import FeaturedTools from "@/components/home/FeaturedTools";
import BenefitsSection from "@/components/home/BenefitsSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import CTASection from "@/components/home/CTASection";

const Index = () => {
  // JSON-LD Schema for Website
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Toolnix",
    "url": "https://www.toolnix.publicvm.com",
    "description": "200+ free online tools for developers, marketers, writers, and everyone. No signup required.",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://www.toolnix.publicvm.com/search?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  // JSON-LD Schema for Organization
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Toolnix",
    "url": "https://www.toolnix.publicvm.com",
    "logo": "https://www.toolnix.publicvm.com/logo.png",
    "sameAs": [
      "https://twitter.com/toolnix",
      "https://github.com/toolnix",
      "https://linkedin.com/company/toolnix"
    ]
  };

  return (
    <>
      <Helmet>
        <title>Toolnix - 200+ Free Online Tools | Text, Image, SEO, Developer Utilities</title>
        <meta name="description" content="Access 200+ free online tools including text converters, image editors, SEO analyzers, developer utilities, calculators, and more. Fast, easy, no signup required!" />
        <meta name="keywords" content="free online tools, text tools, image tools, SEO tools, developer tools, calculators, converters, generators, password generator, JSON formatter, word counter, base64 encoder, QR code generator, color picker, meta tag generator" />
        <meta property="og:title" content="Toolnix - 200+ Free Online Tools" />
        <meta property="og:description" content="Access 200+ free online tools for text, image, SEO, developers and more. Fast, easy, and completely free!" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.toolnix.publicvm.com" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Toolnix - 200+ Free Online Tools" />
        <meta name="twitter:description" content="Access 200+ free online tools for developers, marketers, and everyone." />
        <link rel="canonical" href="https://www.toolnix.publicvm.com" />
        <script type="application/ld+json">{JSON.stringify(websiteSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(organizationSchema)}</script>
      </Helmet>
      <Layout>
        <HeroSection />
        <CategorySection />
        <FeaturedTools />
        <TestimonialsSection />
        <BenefitsSection />
        <CTASection />
      </Layout>
    </>
  );
};

export default Index;
