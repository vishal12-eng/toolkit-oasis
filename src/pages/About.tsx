import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Zap, Users, Shield, Clock, Globe, Heart, ArrowRight, CheckCircle2 } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { categories } from "@/data/toolCategories";

const About = () => {
  const features = [
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Most tools run directly in your browser with no server processing. Get instant results."
    },
    {
      icon: Shield,
      title: "Privacy Focused",
      description: "Client-side tools process data in your browser. We prioritize your privacy."
    },
    {
      icon: Users,
      title: "Easy to Access",
      description: "Most tools require no signup. AI-powered tools need a premium account."
    },
    {
      icon: Clock,
      title: "Always Available",
      description: "Access our tools 24/7 from any device. Works on desktop, tablet, and mobile browsers."
    },
    {
      icon: Globe,
      title: "Works Everywhere",
      description: "Built with modern web technologies that work across all major browsers and platforms."
    },
    {
      icon: Heart,
      title: "Free Core Tools",
      description: "Most tools are free to use. Premium plans unlock AI-powered features."
    }
  ];

  const stats = [
    { value: "200+", label: "Tools Available" },
    { value: "10", label: "Categories" },
    { value: "Growing", label: "User Community" },
    { value: "Free", label: "Core Tools" }
  ];

  // JSON-LD Schema
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "About Toolnix",
    "description": "Learn about Toolnix - an online tools platform with 200+ tools for developers, marketers, and everyone.",
    "url": "https://toolnix.scalestacktechnologies.online/about",
    "mainEntity": {
      "@type": "Organization",
      "name": "Toolnix",
      "url": "https://toolnix.scalestacktechnologies.online",
      "logo": "https://toolnix.scalestacktechnologies.online/logo.png",
      "description": "Toolnix provides 200+ online tools for text manipulation, image editing, SEO optimization, developer utilities, and more. Most tools are free."
    }
  };

  return (
    <>
      <Helmet>
        <title>About Toolnix – Free Online Tools Platform with 250+ Utilities</title>
        <meta name="description" content="Learn about Toolnix — the #1 free online tools platform with 250+ utilities for text, image, PDF, SEO, developer tools & more. No signup required." />
        <meta name="keywords" content="about toolnix, online tools, web tools platform, online utilities, text tools, developer tools" />
        <link rel="canonical" href="https://toolnix.scalestacktechnologies.online/about" />
        <script type="application/ld+json">{JSON.stringify(aboutSchema)}</script>
      </Helmet>
      <Layout>
        <div className="py-12 md:py-20">
          <div className="container mx-auto px-4">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
              <Link to="/" className="hover:text-primary transition-colors">Home</Link>
              <span>/</span>
              <span className="text-foreground">About</span>
            </nav>

            {/* Hero */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-16"
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading mb-6">
                About <span className="gradient-text">Toolnix</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Toolnix is your online tools platform, providing 200+ utilities 
                for developers, marketers, writers, and everyone. Most tools are free — 
                premium unlocks AI-powered features.
              </p>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
            >
              {stats.map((stat, index) => (
                <div key={stat.label} className="text-center p-6 rounded-xl bg-card border border-border">
                  <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">{stat.value}</div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </motion.div>

            {/* Features */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-20"
            >
              <h2 className="text-3xl font-bold font-heading text-center mb-12">
                Why Choose Toolnix?
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {features.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <div key={feature.title} className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                      <p className="text-muted-foreground">{feature.description}</p>
                    </div>
                  );
                })}
              </div>
            </motion.section>

            {/* Categories Overview */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mb-20"
            >
              <h2 className="text-3xl font-bold font-heading text-center mb-4">
                Explore Our Tool Categories
              </h2>
              <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">
                From text manipulation to image editing, SEO optimization to developer utilities, 
                we have tools for every need.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {categories.map(category => {
                  const Icon = category.icon;
                  return (
                    <Link
                      key={category.id}
                      to={`/category/${category.id}`}
                      className="p-5 rounded-xl bg-card border border-border hover:border-primary/50 hover:shadow-lg transition-all group"
                    >
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-4`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="font-semibold mb-1 group-hover:text-primary transition-colors flex items-center gap-2">
                        {category.name}
                        <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </h3>
                      <p className="text-sm text-muted-foreground">{category.description}</p>
                    </Link>
                  );
                })}
              </div>
            </motion.section>

            {/* Mission */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mb-20"
            >
              <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-3xl font-bold font-heading mb-6">Our Mission</h2>
                <p className="text-lg text-muted-foreground mb-8">
                  At Toolnix, we believe in making powerful online tools accessible to everyone. 
                  Our mission is to provide a comprehensive collection of utilities that help 
                  people work smarter. Most tools are free and ad-supported, with premium 
                  plans for advanced AI features.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="flex items-center gap-3 p-4 rounded-lg bg-secondary/50">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-sm">Free core tools</span>
                  </div>
                  <div className="flex items-center gap-3 p-4 rounded-lg bg-secondary/50">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-sm">Premium AI features</span>
                  </div>
                  <div className="flex items-center gap-3 p-4 rounded-lg bg-secondary/50">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-sm">Regular updates</span>
                  </div>
                </div>
              </div>
            </motion.section>

            {/* CTA */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-center"
            >
              <div className="p-8 md:p-12 rounded-2xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20">
                <h2 className="text-2xl md:text-3xl font-bold font-heading mb-4">
                  Ready to Get Started?
                </h2>
                <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                  Explore our collection of 200+ online tools. Most are free to use — premium unlocks AI features.
                </p>
                <p className="text-xs text-muted-foreground mb-4">Free tools are supported by ads.</p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Link to="/tools" className="btn-primary">
                    Explore Free Tools
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                  <Link to="/pricing" className="btn-secondary">
                    View Premium Plans
                  </Link>
                </div>
              </div>
            </motion.section>
          </div>
        </div>
      </Layout>
    </>
  );
};

export default About;
