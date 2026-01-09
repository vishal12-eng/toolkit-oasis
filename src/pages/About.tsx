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
      description: "All tools run directly in your browser with no server processing. Get instant results every time."
    },
    {
      icon: Shield,
      title: "100% Private & Secure",
      description: "Your data never leaves your browser. No uploads, no storage, no tracking. Complete privacy guaranteed."
    },
    {
      icon: Users,
      title: "No Signup Required",
      description: "Jump right in and start using any tool. No accounts, no emails, no hassle. Just pure utility."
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
      title: "Free Forever",
      description: "All 200+ tools are completely free with no hidden costs, premium tiers, or paywalls."
    }
  ];

  const stats = [
    { value: "200+", label: "Free Tools" },
    { value: "8", label: "Categories" },
    { value: "1M+", label: "Monthly Users" },
    { value: "100%", label: "Free Forever" }
  ];

  // JSON-LD Schema
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "About Toolnix",
    "description": "Learn about Toolnix - the all-in-one online tools platform with 200+ free tools for developers, marketers, and everyone.",
    "url": "https://www.toolnix.publicvm.com/about",
    "mainEntity": {
      "@type": "Organization",
      "name": "Toolnix",
      "url": "https://www.toolnix.publicvm.com",
      "logo": "https://www.toolnix.publicvm.com/logo.png",
      "description": "Toolnix provides 200+ free online tools for text manipulation, image editing, SEO optimization, developer utilities, and more.",
      "sameAs": [
        "https://twitter.com/toolnix",
        "https://github.com/toolnix",
        "https://linkedin.com/company/toolnix"
      ]
    }
  };

  return (
    <>
      <Helmet>
        <title>About Toolnix | Free Online Tools Platform - 200+ Tools</title>
        <meta name="description" content="Learn about Toolnix - the all-in-one free online tools platform. 200+ tools for developers, marketers, writers, and everyone. No signup, 100% free." />
        <meta name="keywords" content="about toolnix, free online tools, web tools platform, online utilities, text tools, developer tools" />
        <link rel="canonical" href="https://www.toolnix.publicvm.com/about" />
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
                Toolnix is your all-in-one online tools platform, providing 200+ free utilities 
                for developers, marketers, writers, and everyone who needs quick, reliable tools 
                without the hassle of downloads or signups.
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
                  At Toolnix, we believe that everyone deserves access to powerful online tools 
                  without barriers. Our mission is to provide the most comprehensive collection 
                  of free, fast, and privacy-focused utilities that help people work smarter, 
                  not harder.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="flex items-center gap-3 p-4 rounded-lg bg-secondary/50">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-sm">No ads or trackers</span>
                  </div>
                  <div className="flex items-center gap-3 p-4 rounded-lg bg-secondary/50">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-sm">Regular new tools</span>
                  </div>
                  <div className="flex items-center gap-3 p-4 rounded-lg bg-secondary/50">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-sm">Community driven</span>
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
                  Explore our collection of 200+ free online tools and find the perfect utility for your needs.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Link to="/tools" className="btn-primary">
                    Browse All Tools
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                  <Link to="/categories" className="btn-secondary">
                    View Categories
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
