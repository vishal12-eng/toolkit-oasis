import { Helmet } from "react-helmet-async";
import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/home/HeroSection";
import CategorySection from "@/components/home/CategorySection";
import FeaturedTools from "@/components/home/FeaturedTools";
import BenefitsSection from "@/components/home/BenefitsSection";
import CTASection from "@/components/home/CTASection";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>ToolBox Pro - 200+ Free Online Tools | Text, Image, SEO, Developer Utilities</title>
        <meta name="description" content="Access 200+ free online tools including text converters, image editors, SEO analyzers, developer utilities, calculators, and more. Fast, easy, and completely free!" />
        <meta name="keywords" content="online tools, free tools, text converter, image editor, SEO tools, developer tools, calculator, QR generator, password generator, JSON formatter, unit converter" />
        <meta property="og:title" content="ToolBox Pro - 200+ Free Online Tools" />
        <meta property="og:description" content="Access 200+ free online tools for text, image, SEO, developers and more. Fast, easy, and completely free!" />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://toolboxpro.com" />
      </Helmet>
      <Layout>
        <HeroSection />
        <CategorySection />
        <FeaturedTools />
        <BenefitsSection />
        <CTASection />
      </Layout>
    </>
  );
};

export default Index;
