import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { ArrowLeft, Share2, ChevronRight, HelpCircle, Lightbulb, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { tools, getCategoryById } from "@/data/toolCategories";
import AdBanner from "@/components/AdBanner";

interface FAQ {
  question: string;
  answer: string;
}

interface HowItWorksStep {
  step: number;
  title: string;
  description: string;
}

interface ToolLayoutProps {
  title: string;
  description: string;
  category: string;
  categoryPath: string;
  keywords?: string[];
  faqs?: FAQ[];
  howItWorks?: HowItWorksStep[];
  children: ReactNode;
}

const ToolLayout = ({ 
  title, 
  description, 
  category, 
  categoryPath,
  keywords = [],
  faqs,
  howItWorks,
  children 
}: ToolLayoutProps) => {
  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Link copied to clipboard!");
    } catch {
      toast.error("Failed to copy link");
    }
  };

  // Get category ID from path
  const categoryId = categoryPath.replace("/category/", "");
  const categoryData = getCategoryById(categoryId);
  
  // Get related tools from the same category (exclude current tool)
  const currentToolSlug = typeof window !== "undefined" ? window.location.pathname.split("/").pop() : "";
  const relatedTools = tools
    .filter(t => t.category === categoryId && t.path !== `/tools/${currentToolSlug}`)
    .slice(0, 6);

  // Default FAQs if not provided
  const defaultFaqs: FAQ[] = [
    { question: `What is the ${title}?`, answer: `The ${title} is a free online tool that helps you ${description.toLowerCase()}. It's designed to be fast, easy to use, and requires no installation or signup.` },
    { question: `Is the ${title} free to use?`, answer: `Yes, the ${title} is completely free to use with no hidden charges, no registration required, and no limitations on usage.` },
    { question: `How do I use the ${title}?`, answer: `Simply enter your data or upload your file, configure any options you need, and click the action button. Results are displayed instantly and can be copied or downloaded.` },
    { question: `Is my data safe when using this tool?`, answer: `Absolutely. All processing happens directly in your browser. Your data never leaves your device and is not stored on any server.` },
    { question: `Can I use this tool on mobile devices?`, answer: `Yes, the ${title} is fully responsive and works on all devices including smartphones, tablets, and desktop computers.` }
  ];

  // Default How It Works if not provided
  const defaultHowItWorks: HowItWorksStep[] = [
    { step: 1, title: "Enter Your Data", description: "Input your text, numbers, or upload a file depending on the tool requirements." },
    { step: 2, title: "Configure Options", description: "Adjust any settings or parameters to customize the output to your needs." },
    { step: 3, title: "Get Results", description: "Click the action button and instantly see your results. Copy or download as needed." }
  ];

  const displayFaqs = faqs && faqs.length > 0 ? faqs : defaultFaqs;
  const displayHowItWorks = howItWorks && howItWorks.length > 0 ? howItWorks : defaultHowItWorks;

  // Generate slug from pathname
  const toolSlug = typeof window !== "undefined" ? window.location.pathname : `/tools/${title.toLowerCase().replace(/\s+/g, "-")}`;
  
  // SoftwareApplication Schema (enhanced from WebApplication)
  const softwareAppSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": title,
    "description": description,
    "url": `https://toolnix.scalestacktechnologies.online${toolSlug}`,
    "applicationCategory": "UtilityApplication",
    "operatingSystem": "Any",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "browserRequirements": "Requires JavaScript enabled",
    "softwareVersion": "1.0",
    "author": {
      "@type": "Organization",
      "name": "Toolnix",
      "url": "https://toolnix.scalestacktechnologies.online"
    },
    "datePublished": "2024-01-01",
    "dateModified": new Date().toISOString().split('T')[0]
  };

  // HowTo Schema for enhanced rich snippets
  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": `How to Use ${title}`,
    "description": `Step-by-step guide to using the ${title} tool on Toolnix`,
    "totalTime": "PT2M",
    "tool": {
      "@type": "HowToTool",
      "name": title
    },
    "step": displayHowItWorks.map((step, index) => ({
      "@type": "HowToStep",
      "position": index + 1,
      "name": step.title,
      "text": step.description,
      "url": `https://toolnix.scalestacktechnologies.online${toolSlug}#step-${step.step}`
    }))
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": displayFaqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://toolnix.scalestacktechnologies.online" },
      { "@type": "ListItem", "position": 2, "name": category, "item": `https://toolnix.scalestacktechnologies.online${categoryPath}` },
      { "@type": "ListItem", "position": 3, "name": title, "item": `https://toolnix.scalestacktechnologies.online${toolSlug}` }
    ]
  };

  return (
    <>
      <Helmet>
        <title>{`Free ${title} Online – ${title} Tool | Toolnix`}</title>
        <meta name="description" content={`Use the free ${title} online at Toolnix. ${description}. Fast, browser-based, no signup required. Try the best free ${title.toLowerCase()} tool now.`} />
        <meta name="keywords" content={keywords.join(", ")} />
        <link rel="canonical" href={`https://toolnix.scalestacktechnologies.online${toolSlug}`} />
        
        {/* Open Graph */}
        <meta property="og:title" content={`Free ${title} Online – ${title} Tool | Toolnix`} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`https://toolnix.scalestacktechnologies.online${toolSlug}`} />
        <meta property="og:image" content="https://toolnix.scalestacktechnologies.online/og-image.png" />
        <meta property="og:site_name" content="Toolnix" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${title} - Free Online Tool`} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content="https://toolnix.scalestacktechnologies.online/og-image.png" />
        
        {/* Article metadata */}
        <meta property="article:section" content={category} />
        <meta property="article:tag" content={keywords.slice(0, 5).join(", ")} />
        
        {/* Schema.org JSON-LD */}
        <script type="application/ld+json">{JSON.stringify(softwareAppSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(howToSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      <div className="min-h-screen py-8">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Breadcrumb */}
          <motion.nav
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 text-sm text-muted-foreground mb-6"
            aria-label="Breadcrumb"
          >
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <Link to={categoryPath} className="hover:text-primary transition-colors">{category}</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-foreground">{title}</span>
          </motion.nav>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8"
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold font-heading mb-3">
                  {title}
                </h1>
                <p className="text-lg text-muted-foreground">{description}</p>
              </div>
              <button
                onClick={handleShare}
                className="flex-shrink-0 p-3 rounded-xl bg-secondary hover:bg-secondary/80 transition-colors"
                title="Share this tool"
                aria-label="Share this tool"
              >
                <Share2 className="w-5 h-5" />
              </button>
            </div>

            {/* Keywords */}
            {keywords.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-4">
                {keywords.slice(0, 6).map(keyword => (
                  <span key={keyword} className="px-3 py-1 rounded-full bg-secondary text-xs text-muted-foreground">
                    {keyword}
                  </span>
                ))}
              </div>
            )}
          </motion.div>

          {/* Tool Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="tool-card mb-12"
          >
            {children}
          </motion.div>

          {/* In-Content Ad */}
          <div className="mb-8 flex justify-center">
            <AdBanner placement="in-content" />
          </div>

          {/* How It Works Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-12"
          >
            <div className="flex items-center gap-2 mb-6">
              <Lightbulb className="w-5 h-5 text-primary" />
              <h2 className="text-2xl font-bold font-heading">How It Works</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {displayHowItWorks.map((step) => (
                <div key={step.step} className="relative p-6 rounded-xl bg-secondary/50 border border-border/50">
                  <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                    {step.step}
                  </div>
                  <h3 className="font-semibold mb-2 mt-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </div>
              ))}
            </div>
          </motion.section>

          {/* FAQs Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-12"
          >
            <div className="flex items-center gap-2 mb-6">
              <HelpCircle className="w-5 h-5 text-primary" />
              <h2 className="text-2xl font-bold font-heading">Frequently Asked Questions</h2>
            </div>
            <div className="space-y-4">
              {displayFaqs.map((faq, index) => (
                <details 
                  key={index} 
                  className="group p-4 rounded-xl bg-secondary/50 border border-border/50"
                >
                  <summary className="font-medium cursor-pointer list-none flex items-center justify-between">
                    {faq.question}
                    <ChevronRight className="w-5 h-5 text-muted-foreground transition-transform group-open:rotate-90" />
                  </summary>
                  <p className="mt-3 text-muted-foreground text-sm leading-relaxed">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </motion.section>

          {/* Related Tools Section */}
          {relatedTools.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mb-12"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold font-heading">Related {category}</h2>
                <Link 
                  to={categoryPath}
                  className="text-sm text-primary hover:underline flex items-center gap-1"
                >
                  View all <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {relatedTools.map((tool) => (
                  <Link
                    key={tool.id}
                    to={tool.path}
                    className="p-4 rounded-xl bg-secondary/50 border border-border/50 hover:border-primary/50 hover:bg-secondary transition-all group"
                  >
                    <h3 className="font-medium group-hover:text-primary transition-colors mb-1">
                      {tool.name}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {tool.description}
                    </p>
                  </Link>
                ))}
              </div>
            </motion.section>
          )}

          {/* Back Link */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <Link 
              to={categoryPath}
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to {category}
            </Link>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default ToolLayout;
