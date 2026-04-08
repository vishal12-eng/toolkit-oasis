import { Helmet } from "react-helmet-async";
import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/home/HeroSection";
import CategorySection from "@/components/home/CategorySection";
import FeaturedTools from "@/components/home/FeaturedTools";
import BenefitsSection from "@/components/home/BenefitsSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import CTASection from "@/components/home/CTASection";
import HomeFAQ from "@/components/home/HomeFAQ";
import PopularToolsGrid from "@/components/home/PopularToolsGrid";
import HowItWorks from "@/components/home/HowItWorks";
import AdBanner from "@/components/AdBanner";
import AboutToolnix from "@/components/home/AboutToolnix";

const SITE_URL = "https://toolnix.scalestacktechnologies.online";

const Index = () => {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Toolnix",
    "alternateName": "Toolnix Online Tools",
    "url": SITE_URL,
    "description": "250+ free online tools for text editing, image processing, PDF conversion, SEO analysis, developer utilities, and calculators. No signup required.",
    "inLanguage": "en-US",
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": `${SITE_URL}/search?q={search_term_string}`
      },
      "query-input": "required name=search_term_string"
    }
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Toolnix",
    "url": SITE_URL,
    "logo": {
      "@type": "ImageObject",
      "url": `${SITE_URL}/logo.png`,
      "width": 512,
      "height": 512
    },
    "description": "Toolnix provides 250+ free online tools for developers, marketers, writers, students, and professionals worldwide.",
    "sameAs": [
      "https://twitter.com/toolnix",
      "https://github.com/toolnix",
      "https://linkedin.com/company/toolnix"
    ]
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": SITE_URL
      }
    ]
  };

  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "Toolnix - Free Online Tools",
    "url": SITE_URL,
    "applicationCategory": "UtilitiesApplication",
    "operatingSystem": "Any",
    "browserRequirements": "Requires JavaScript. Requires HTML5.",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "description": "Access 250+ free online tools including word counter, JSON formatter, password generator, image compressor, PDF merger, SEO analyzer, and more.",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "ratingCount": "2450",
      "bestRating": "5",
      "worstRating": "1"
    }
  };

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Most Popular Free Online Tools",
    "description": "The most used free online tools on Toolnix",
    "numberOfItems": 10,
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Word Counter", "url": `${SITE_URL}/tools/word-counter` },
      { "@type": "ListItem", "position": 2, "name": "JSON Formatter", "url": `${SITE_URL}/tools/json-formatter` },
      { "@type": "ListItem", "position": 3, "name": "Password Generator", "url": `${SITE_URL}/tools/password-generator` },
      { "@type": "ListItem", "position": 4, "name": "QR Code Generator", "url": `${SITE_URL}/tools/qr-generator` },
      { "@type": "ListItem", "position": 5, "name": "Color Picker", "url": `${SITE_URL}/tools/color-picker` },
      { "@type": "ListItem", "position": 6, "name": "Image Compressor", "url": `${SITE_URL}/tools/image-compressor` },
      { "@type": "ListItem", "position": 7, "name": "Meta Tag Generator", "url": `${SITE_URL}/tools/meta-tag-generator` },
      { "@type": "ListItem", "position": 8, "name": "Base64 Encoder", "url": `${SITE_URL}/tools/base64-encode` },
      { "@type": "ListItem", "position": 9, "name": "PDF Merger", "url": `${SITE_URL}/tools/merge-pdf` },
      { "@type": "ListItem", "position": 10, "name": "Temperature Converter", "url": `${SITE_URL}/tools/temperature-converter` }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is Toolnix?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Toolnix is a free online platform offering 250+ tools for text editing, image processing, PDF conversion, SEO analysis, developer utilities, math calculators, and more. Most tools are completely free and require no signup."
        }
      },
      {
        "@type": "Question",
        "name": "Are Toolnix tools free to use?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, most Toolnix tools are 100% free to use with no signup required. AI-powered tools like AI Blog Writer and AI Caption Generator require a premium subscription for unlimited access."
        }
      },
      {
        "@type": "Question",
        "name": "Do I need to create an account to use Toolnix?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No account is needed for most tools. You can use text tools, image tools, calculators, converters, and SEO tools instantly. Only AI-powered premium tools require signing up for a premium plan."
        }
      },
      {
        "@type": "Question",
        "name": "Is my data safe when using Toolnix tools?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, most Toolnix tools process data directly in your browser (client-side). Your files and text are never uploaded to our servers, ensuring maximum privacy and security."
        }
      },
      {
        "@type": "Question",
        "name": "What types of tools does Toolnix offer?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Toolnix offers 250+ tools across 10 categories: Text Tools (word counter, case converter), Image Tools (color picker, image compressor), PDF Tools (merge, compress, convert), SEO Tools (meta tag generator, keyword analyzer), Developer Tools (JSON formatter, Base64 encoder), Math & Calculators, Social Media Tools, Unit Converters, Generators (password, QR code, UUID), and AI-Powered Tools."
        }
      },
      {
        "@type": "Question",
        "name": "Can I use Toolnix on mobile devices?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, Toolnix is fully responsive and works on all devices including smartphones, tablets, laptops, and desktops. All tools are optimized for mobile use with touch-friendly interfaces."
        }
      }
    ]
  };

  return (
    <>
      <Helmet>
        <title>Toolnix – 250+ Free Online Tools | Text, Image, PDF, SEO & Developer Utilities</title>
        <meta name="description" content="Toolnix is the #1 free online tools platform with 250+ utilities: word counter, JSON formatter, image compressor, PDF merger, password generator, SEO analyzer & more. No signup needed." />
        <meta name="keywords" content="free online tools, text tools, image tools, PDF tools, SEO tools, developer tools, word counter, JSON formatter, password generator, QR code generator, image compressor, calculators, unit converters, base64 encoder, color picker, meta tag generator" />
        
        <meta property="og:title" content="Toolnix – 250+ Free Online Tools for Everyone" />
        <meta property="og:description" content="Access 250+ free tools: text editors, image processors, PDF converters, SEO analyzers, developer utilities & calculators. No signup. 100% browser-based." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={SITE_URL} />
        <meta property="og:site_name" content="Toolnix" />
        <meta property="og:image" content={`${SITE_URL}/og-image.png`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Toolnix - 250+ Free Online Tools" />
        <meta property="og:locale" content="en_US" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@toolnix" />
        <meta name="twitter:title" content="Toolnix – 250+ Free Online Tools" />
        <meta name="twitter:description" content="Use 250+ free tools: word counter, JSON formatter, image compressor, PDF merger, password generator & more. No signup required." />
        <meta name="twitter:image" content={`${SITE_URL}/og-image.png`} />
        
        <link rel="canonical" href={SITE_URL} />
        
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        
        <script type="application/ld+json">{JSON.stringify(websiteSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(organizationSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(webAppSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(itemListSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>
      <Layout>
        <main>
          <HeroSection />
          
          <div className="container mx-auto px-4 py-4 flex justify-center">
            <AdBanner placement="header" />
          </div>
          
          <CategorySection />
          <FeaturedTools />
          
          <div className="container mx-auto px-4 py-8 flex justify-center">
            <AdBanner placement="in-content" />
          </div>
          
          <PopularToolsGrid />
          <HowItWorks />
          <TestimonialsSection />
          <BenefitsSection />
          <AboutToolnix />
          <HomeFAQ />
          <CTASection />
          
          <div className="container mx-auto px-4 py-6 flex justify-center">
            <AdBanner placement="footer" />
          </div>
        </main>
      </Layout>
    </>
  );
};

export default Index;
