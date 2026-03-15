import { Helmet } from "react-helmet-async";
import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/home/HeroSection";
import CategorySection from "@/components/home/CategorySection";
import FeaturedTools from "@/components/home/FeaturedTools";
import BenefitsSection from "@/components/home/BenefitsSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import CTASection from "@/components/home/CTASection";
import AdBanner from "@/components/AdBanner";

const Index = () => {
  // JSON-LD Schema for Website
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Toolnix",
    "url": "https://toolnix.scalestacktechnologies.online",
    "description": "200+ free online tools for developers, marketers, writers, and everyone. No signup required.",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://toolnix.scalestacktechnologies.online/search?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  // JSON-LD Schema for Organization
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Toolnix",
    "url": "https://toolnix.scalestacktechnologies.online",
    "logo": "https://toolnix.scalestacktechnologies.online/logo.png",
    "sameAs": [
      "https://twitter.com/toolnix",
      "https://github.com/toolnix",
      "https://linkedin.com/company/toolnix"
    ]
  };

  return (
    <>
      <Helmet>
        <title>Toolnix - 200+ Online Tools | Text, Image, SEO, Developer Utilities</title>
        <meta name="description" content="Access 200+ online tools including text converters, image editors, SEO analyzers, developer utilities, and calculators. Most tools are free. AI tools require premium." />
        <meta name="keywords" content="online tools, text tools, image tools, SEO tools, developer tools, calculators, converters, generators, password generator, JSON formatter, word counter" />
        <meta property="og:title" content="Toolnix - 200+ Online Tools" />
        <meta property="og:description" content="Access 200+ online tools for developers, marketers, and everyone. Most tools are free to use." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://toolnix.scalestacktechnologies.online" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Toolnix - 200+ Online Tools" />
        <meta name="twitter:description" content="Access 200+ online tools for developers, marketers, and everyone. Most tools are free to use." />
        <link rel="canonical" href="https://toolnix.scalestacktechnologies.online" />
        <script type="application/ld+json">{JSON.stringify(websiteSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(organizationSchema)}</script>
      </Helmet>
      <Layout>
        <HeroSection />
        
        {/* Header Ad Banner */}
        <div className="container mx-auto px-4 py-4 flex justify-center">
          <AdBanner placement="header" />
        </div>
        
        <CategorySection />
        <FeaturedTools />
        
        {/* In-Content Ad */}
        <div className="container mx-auto px-4 py-8 flex justify-center">
          <AdBanner placement="in-content" />
        </div>
        
        <TestimonialsSection />
        <BenefitsSection />
        <CTASection />
        
        {/* Footer Ad Banner */}
        <div className="container mx-auto px-4 py-6 flex justify-center">
          <AdBanner placement="footer" />
        </div>
      </Layout>
    </>
  );
};

export default Index;
