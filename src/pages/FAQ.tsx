import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronDown, HelpCircle, Sparkles, CreditCard, Shield, Users } from "lucide-react";
import Layout from "@/components/layout/Layout";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = () => {
  const faqCategories = [
    {
      icon: HelpCircle,
      title: "General Questions",
      questions: [
        {
          q: "What is Toolnix?",
          a: "Toolnix is an online tools platform offering 200+ utilities for developers, marketers, writers, and everyone. Most tools are free to use, with premium plans available for advanced AI-powered features."
        },
        {
          q: "Do I need to create an account?",
          a: "No account is needed for most free tools. You can use them immediately without signing up. However, AI-powered tools and premium features require a Toolnix account and subscription."
        },
        {
          q: "Is Toolnix really free?",
          a: "Most of our core tools are free to use. Free tools are supported by advertisements. If you want access to AI-powered tools and an ad-free experience, you can upgrade to our premium plan."
        },
        {
          q: "What browsers are supported?",
          a: "Toolnix works on all modern browsers including Chrome, Firefox, Safari, Edge, and their mobile versions. We recommend using the latest browser version for the best experience."
        }
      ]
    },
    {
      icon: CreditCard,
      title: "Free vs Premium",
      questions: [
        {
          q: "What's included in the free plan?",
          a: "The free plan includes access to 200+ core tools including text converters, image editors, SEO utilities, developer tools, calculators, and generators. Free tools are supported by ads."
        },
        {
          q: "What does premium include?",
          a: "Premium unlocks all AI-powered tools (Background Remover, Image Enhancer, Smart Crop, Text Generator, Image Colorizer), provides an ad-free experience, priority support, and early access to new features."
        },
        {
          q: "How much does premium cost?",
          a: "Premium is $9/month. You can cancel anytime. We also offer a 7-day money-back guarantee if you're not satisfied."
        },
        {
          q: "Can I try premium before buying?",
          a: "We offer a 7-day money-back guarantee. If premium doesn't meet your needs, contact us within 7 days for a full refund."
        },
        {
          q: "How do I upgrade to premium?",
          a: "Visit our Pricing page, click 'Upgrade to Premium', create an account (if you don't have one), and complete the payment process. Your premium access activates immediately."
        }
      ]
    },
    {
      icon: Sparkles,
      title: "AI Tools",
      questions: [
        {
          q: "What AI tools are available?",
          a: "Premium includes: AI Background Remover, AI Image Enhancer, AI Smart Crop, AI Text Generator, AI Image Colorizer, and AI Watermark Remover. More AI tools are added regularly."
        },
        {
          q: "Why are AI tools premium only?",
          a: "AI tools require significant computational resources and advanced machine learning models to operate. The premium subscription helps us maintain and improve these powerful features."
        },
        {
          q: "Are there usage limits on AI tools?",
          a: "Premium subscribers get generous usage limits on AI tools. For most users, these limits are more than sufficient for daily use. Heavy usage may have fair-use policies."
        }
      ]
    },
    {
      icon: Shield,
      title: "Privacy & Ads",
      questions: [
        {
          q: "Why are there ads on free tools?",
          a: "Advertisements help us keep the core tools free for everyone. Ad revenue covers server costs, development, and maintenance. Premium users enjoy an ad-free experience."
        },
        {
          q: "What type of ads do you show?",
          a: "We display banner ads and sponsored image cards through our ad partners. Ads are clearly labeled as 'Sponsored' or 'Advertisement'. Clicking promotional images may redirect to partner sites."
        },
        {
          q: "Is my data safe?",
          a: "Most of our tools process data directly in your browser (client-side), meaning your data doesn't leave your device. For tools that require server processing, we don't store your data permanently."
        },
        {
          q: "Do you track users?",
          a: "We use basic analytics to understand how tools are used and improve our service. We don't sell personal data. Premium users can opt out of non-essential tracking."
        }
      ]
    },
    {
      icon: Users,
      title: "Account & Support",
      questions: [
        {
          q: "How do I cancel my subscription?",
          a: "You can cancel anytime from your account settings. You'll continue to have premium access until the end of your billing period. No questions asked."
        },
        {
          q: "Do you offer refunds?",
          a: "Yes, we offer a 7-day money-back guarantee for premium subscriptions. Contact us within 7 days of purchase for a full refund."
        },
        {
          q: "How do I get support?",
          a: "Free users can reach us via our Contact page. Premium users get priority support with faster response times. You can also reach us on Twitter @toolnix."
        },
        {
          q: "Can I suggest new tools?",
          a: "Absolutely! We love hearing from our community. Use our Contact page to submit tool suggestions. Popular requests often get prioritized for development."
        }
      ]
    }
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqCategories.flatMap(category => 
      category.questions.map(q => ({
        "@type": "Question",
        "name": q.q,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": q.a
        }
      }))
    )
  };

  return (
    <>
      <Helmet>
        <title>FAQ - Frequently Asked Questions | Toolnix</title>
        <meta name="description" content="Find answers to common questions about Toolnix. Learn about free vs premium tools, AI features, ads, privacy, and more." />
        <meta name="keywords" content="toolnix faq, help, questions, free tools, premium, ai tools, support" />
        <link rel="canonical" href="https://toolnix.scalestacktechnologies.online/faq" />
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>
      <Layout>
        <div className="py-12 md:py-20">
          <div className="container mx-auto px-4 max-w-4xl">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
              <Link to="/" className="hover:text-primary transition-colors">Home</Link>
              <span>/</span>
              <span className="text-foreground">FAQ</span>
            </nav>

            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-16"
            >
              <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">
                Frequently Asked <span className="gradient-text">Questions</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Find answers to common questions about Toolnix, our tools, pricing, and more.
              </p>
            </motion.div>

            {/* FAQ Categories */}
            <div className="space-y-8">
              {faqCategories.map((category, categoryIndex) => {
                const Icon = category.icon;
                return (
                  <motion.div
                    key={category.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: categoryIndex * 0.1 }}
                    className="rounded-2xl border border-border bg-card/50 overflow-hidden"
                  >
                    <div className="p-6 border-b border-border bg-secondary/30">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                          <Icon className="w-5 h-5 text-primary" />
                        </div>
                        <h2 className="text-xl font-semibold">{category.title}</h2>
                      </div>
                    </div>
                    <Accordion type="single" collapsible className="px-6">
                      {category.questions.map((item, index) => (
                        <AccordionItem key={index} value={`${category.title}-${index}`}>
                          <AccordionTrigger className="text-left hover:text-primary">
                            {item.q}
                          </AccordionTrigger>
                          <AccordionContent className="text-muted-foreground">
                            {item.a}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </motion.div>
                );
              })}
            </div>

            {/* Disclaimer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-12 p-6 rounded-xl bg-secondary/30 border border-border text-center"
            >
              <p className="text-sm text-muted-foreground mb-4">
                Free tools are supported by ads. AI-powered tools are available with premium plans.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link to="/pricing" className="btn-primary text-sm">
                  View Pricing
                </Link>
                <Link to="/contact" className="btn-secondary text-sm">
                  Contact Support
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </Layout>
    </>
  );
};

export default FAQ;
