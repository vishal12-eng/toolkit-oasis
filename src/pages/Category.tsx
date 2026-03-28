import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { ArrowRight, Search, CheckCircle, Zap, Shield, Clock } from "lucide-react";
import { useState, useMemo } from "react";
import Layout from "@/components/layout/Layout";
import { getCategoryById, getToolsByCategory, categories } from "@/data/toolCategories";
import { Input } from "@/components/ui/input";
import AdBanner from "@/components/AdBanner";

// Category-specific SEO content
const categoryContent: Record<string, {
  longDescription: string;
  useCases: { title: string; description: string }[];
  benefits: { icon: any; title: string; description: string }[];
  faqs: { question: string; answer: string }[];
}> = {
  text: {
    longDescription: "Toolnix Text Tools provide a comprehensive suite of free online utilities for text manipulation, analysis, and conversion. Whether you're a content writer, developer, student, or professional, our text tools help you process text faster and more efficiently. From counting words and characters to converting between different text formats, encoding and decoding, or generating placeholder content—all operations happen instantly in your browser with complete privacy.",
    useCases: [
      { title: "Content Writing", description: "Count words for articles, check character limits for social media posts, and analyze text readability for better content optimization." },
      { title: "Development", description: "Convert text to various encodings (Base64, Binary, Hex), generate slugs for URLs, and manipulate strings for programming tasks." },
      { title: "Data Processing", description: "Remove duplicates, sort lines, extract emails and URLs, and clean up messy text data efficiently." },
      { title: "Academic Work", description: "Analyze word frequency, get detailed text statistics, and ensure proper formatting for essays and research papers." }
    ],
    benefits: [
      { icon: Zap, title: "Instant Processing", description: "All text operations are processed instantly in your browser without any server delays." },
      { icon: Shield, title: "Complete Privacy", description: "Your text never leaves your device. No data is stored or transmitted to any server." },
      { icon: Clock, title: "Time Saving", description: "Automate repetitive text tasks that would otherwise take hours to complete manually." }
    ],
    faqs: [
      { question: "Are these text tools free to use?", answer: "Yes, all Toolnix text tools are completely free with no hidden charges, registration requirements, or usage limits." },
      { question: "Is my text data secure?", answer: "Absolutely. All processing happens locally in your browser. Your text is never uploaded to any server, ensuring complete privacy and security." },
      { question: "Can I use these tools offline?", answer: "Once loaded, most text tools work offline as all processing is done client-side in your browser." },
      { question: "What text formats are supported?", answer: "Our tools support plain text, HTML, various encodings (Base64, Binary, Hex, Morse), and can convert between multiple formats." }
    ]
  },
  image: {
    longDescription: "Toolnix Image Tools offer a powerful collection of free online utilities for image editing, color manipulation, and format conversion. Perfect for designers, developers, marketers, and anyone who works with images. Create beautiful color palettes, convert between image formats, resize and compress images, and generate gradients—all directly in your browser without uploading files to external servers.",
    useCases: [
      { title: "Web Design", description: "Pick perfect colors, generate CSS gradients, create color palettes, and check contrast ratios for WCAG accessibility compliance." },
      { title: "Image Optimization", description: "Compress images for faster page loads, resize images for different devices, and convert between PNG, JPG, and other formats." },
      { title: "Development", description: "Convert images to Base64 for embedding, generate placeholder images, and create SVG backgrounds for CSS." },
      { title: "Brand Design", description: "Build consistent color schemes, generate shades and tints, and ensure accessible color combinations." }
    ],
    benefits: [
      { icon: Zap, title: "Browser-Based", description: "All image processing happens in your browser. No uploads, no waiting, no file size limits." },
      { icon: Shield, title: "Private & Secure", description: "Your images never leave your device. Process sensitive images with complete confidence." },
      { icon: Clock, title: "Batch Processing", description: "Handle multiple images at once for maximum efficiency in your workflow." }
    ],
    faqs: [
      { question: "Do you store my uploaded images?", answer: "No, images are never uploaded to any server. All processing happens locally in your browser, and images are discarded when you close the tab." },
      { question: "What image formats are supported?", answer: "We support all major formats including PNG, JPG, GIF, SVG, WebP, and can convert between them." },
      { question: "Is there a file size limit?", answer: "Since processing happens in your browser, limits depend on your device's memory. Most devices handle images up to 50MB without issues." },
      { question: "Can I use these tools on mobile?", answer: "Yes, all image tools are fully responsive and work on smartphones and tablets." }
    ]
  },
  seo: {
    longDescription: "Toolnix SEO Tools provide essential utilities for search engine optimization, helping you improve your website's visibility and ranking in search results. From generating meta tags and schema markup to analyzing content for keyword density and readability—our comprehensive toolkit helps marketers, content creators, and developers optimize their web presence effectively.",
    useCases: [
      { title: "On-Page SEO", description: "Generate optimized meta titles, descriptions, Open Graph tags, and Twitter Cards for better search and social visibility." },
      { title: "Technical SEO", description: "Create robots.txt files, XML sitemaps, canonical tags, and hreflang tags for international SEO compliance." },
      { title: "Content Optimization", description: "Analyze keyword density, check readability scores, and extract keywords to improve content relevance." },
      { title: "Schema Markup", description: "Generate JSON-LD structured data for articles, products, FAQs, and more to enhance rich snippets." }
    ],
    benefits: [
      { icon: Zap, title: "Instant Generation", description: "Generate SEO tags, schema markup, and technical files instantly without complex tools." },
      { icon: Shield, title: "Best Practices", description: "All generators follow current SEO best practices and search engine guidelines." },
      { icon: Clock, title: "Workflow Efficiency", description: "Save hours on repetitive SEO tasks with automated tag and markup generation." }
    ],
    faqs: [
      { question: "Are these SEO tools suitable for beginners?", answer: "Absolutely! Each tool includes explanations and follows best practices automatically, making SEO accessible to everyone." },
      { question: "Do these tools guarantee better rankings?", answer: "While proper SEO implementation is crucial, rankings depend on many factors. Our tools ensure you follow best practices for optimal results." },
      { question: "How often should I update my meta tags?", answer: "Update meta tags when content changes significantly or when targeting new keywords. Regular audits every few months are recommended." },
      { question: "Can I use generated schema on any website?", answer: "Yes, the JSON-LD schema markup works on all platforms including WordPress, Shopify, custom sites, and more." }
    ]
  },
  developer: {
    longDescription: "Toolnix Developer Tools offer a comprehensive suite of utilities for programmers, web developers, and software engineers. Format, validate, and convert data formats like JSON, XML, and YAML. Encode and decode strings, minify and beautify code, and access essential development utilities—all free, fast, and private in your browser.",
    useCases: [
      { title: "Code Formatting", description: "Beautify or minify CSS, JavaScript, HTML, and SQL code for development or production deployment." },
      { title: "Data Conversion", description: "Convert between JSON, XML, YAML, CSV formats quickly for API integration and data processing." },
      { title: "Encoding/Decoding", description: "Encode and decode Base64, URL, HTML entities, and JWT tokens for security and data handling." },
      { title: "Validation", description: "Validate JSON, XML, and other data formats to catch errors before deployment." }
    ],
    benefits: [
      { icon: Zap, title: "Lightning Fast", description: "Process code and data instantly without waiting for server responses or API limits." },
      { icon: Shield, title: "Secure Processing", description: "Sensitive code and data never leaves your browser—perfect for working with proprietary code." },
      { icon: Clock, title: "Developer Friendly", description: "Clean interfaces designed for developer workflows with keyboard shortcuts and quick copy." }
    ],
    faqs: [
      { question: "Are these tools secure for sensitive code?", answer: "Yes, all processing happens locally in your browser. Your code is never transmitted to any server, making it safe for proprietary work." },
      { question: "What programming languages are supported?", answer: "Our formatters and beautifiers support JavaScript, CSS, HTML, SQL, JSON, XML, and YAML with more formats coming soon." },
      { question: "Can I use these tools offline?", answer: "Most developer tools work offline once loaded since all processing happens client-side in your browser." },
      { question: "Do you have API access?", answer: "Currently all tools are browser-based. API access for batch processing is on our roadmap." }
    ]
  },
  math: {
    longDescription: "Toolnix Math & Calculator Tools provide a complete set of mathematical utilities for students, professionals, and anyone who needs quick calculations. From basic arithmetic to complex scientific calculations, percentage computations to financial projections—our calculators are accurate, fast, and easy to use.",
    useCases: [
      { title: "Academic", description: "Calculate GCD, LCM, factorials, prime numbers, and solve mathematical problems for homework and research." },
      { title: "Financial", description: "Compute compound interest, loan payments, mortgage rates, tax calculations, and investment projections." },
      { title: "Business", description: "Calculate percentages, margins, discounts, VAT, and unit prices for business decisions." },
      { title: "Scientific", description: "Perform complex calculations with logarithms, powers, square roots, and Pythagorean theorem." }
    ],
    benefits: [
      { icon: Zap, title: "Instant Results", description: "Get calculation results immediately with clear step-by-step breakdowns when applicable." },
      { icon: Shield, title: "Accurate & Reliable", description: "Precise calculations using proven mathematical formulas and algorithms." },
      { icon: Clock, title: "Save Time", description: "Skip manual calculations and get accurate results in seconds." }
    ],
    faqs: [
      { question: "How accurate are these calculators?", answer: "Our calculators use standard mathematical formulas and are accurate to multiple decimal places. Results are suitable for academic and professional use." },
      { question: "Can I use these for financial decisions?", answer: "While our calculators provide accurate computations, always consult financial professionals for major financial decisions." },
      { question: "Do you support complex mathematical functions?", answer: "Yes, our scientific calculator supports trigonometry, logarithms, powers, roots, and many other advanced functions." },
      { question: "Are the calculations saved anywhere?", answer: "No, calculations are performed in your browser and are not saved. Refresh the page to start fresh." }
    ]
  },
  social: {
    longDescription: "Toolnix Social Media Tools help content creators, marketers, and social media managers optimize their online presence. Generate engaging captions, create perfect hashtags, format posts for different platforms, and track engagement metrics—all designed to boost your social media performance.",
    useCases: [
      { title: "Content Creation", description: "Generate hashtags, create bios, format threads, and craft engaging captions for multiple platforms." },
      { title: "Platform Optimization", description: "Get correct image sizes, character limits, and formatting for Twitter, Instagram, LinkedIn, and more." },
      { title: "Scheduling", description: "Plan and optimize posting times with our scheduling tools and time zone converters." },
      { title: "Analytics", description: "Calculate engagement rates and track follower growth to measure your social media success." }
    ],
    benefits: [
      { icon: Zap, title: "Platform-Specific", description: "Tools optimized for each social platform's unique requirements and best practices." },
      { icon: Shield, title: "Privacy First", description: "Generate content without connecting accounts or sharing sensitive data." },
      { icon: Clock, title: "Workflow Boost", description: "Create and format social content in seconds, not hours." }
    ],
    faqs: [
      { question: "Do I need to connect my social accounts?", answer: "No, all tools work without connecting accounts. Generate hashtags, format posts, and calculate metrics independently." },
      { question: "Are the hashtag suggestions effective?", answer: "Our hashtag generator analyzes trends and relevance to suggest hashtags that can improve your post visibility." },
      { question: "What platforms are supported?", answer: "We support Twitter/X, Instagram, Facebook, LinkedIn, TikTok, Reddit, and more with platform-specific tools." },
      { question: "Can I schedule posts through your tools?", answer: "Our post scheduler helps you plan optimal posting times, but actual scheduling requires your platform's native tools or a social media manager." }
    ]
  },
  converters: {
    longDescription: "Toolnix Unit Converters provide fast, accurate conversions between hundreds of units across multiple categories. Convert length, weight, temperature, volume, speed, time, and many more measurement types. Perfect for professionals, students, travelers, and anyone who needs quick unit conversions.",
    useCases: [
      { title: "International Travel", description: "Convert currencies, temperatures, distances, and measurements between metric and imperial systems." },
      { title: "Cooking & Recipes", description: "Convert cooking measurements, temperatures, and ingredient quantities between different unit systems." },
      { title: "Science & Engineering", description: "Convert between scientific units for physics, chemistry, and engineering calculations." },
      { title: "Everyday Use", description: "Quick conversions for clothing sizes, data storage, time zones, and common measurements." }
    ],
    benefits: [
      { icon: Zap, title: "Instant Conversion", description: "Convert between any supported units instantly with real-time updates as you type." },
      { icon: Shield, title: "Precision", description: "High-precision calculations with proper rounding for practical use." },
      { icon: Clock, title: "Comprehensive", description: "Hundreds of units across dozens of categories—find any conversion you need." }
    ],
    faqs: [
      { question: "How accurate are the conversions?", answer: "Our converters use official conversion factors and are accurate to multiple decimal places for scientific precision." },
      { question: "Are currency conversions real-time?", answer: "Currency rates are updated periodically. For financial transactions, always verify with your bank or financial institution." },
      { question: "Do you support obscure units?", answer: "Yes, we include many historical and specialized units alongside common measurements." },
      { question: "Can I convert multiple values at once?", answer: "Currently conversions are one at a time, but we're working on batch conversion features." }
    ]
  },
  generators: {
    longDescription: "Toolnix Generators offer a versatile collection of tools for creating passwords, QR codes, UUIDs, random data, and much more. Whether you need secure passwords, unique identifiers, placeholder content, or random selections—our generators provide reliable, instant results.",
    useCases: [
      { title: "Security", description: "Generate strong passwords, API keys, license keys, and secure random strings for applications." },
      { title: "Development", description: "Create UUIDs, random data, test data, and placeholder content for software development." },
      { title: "Marketing", description: "Generate QR codes, barcodes, and unique identifiers for campaigns and tracking." },
      { title: "Fun & Games", description: "Random number generators, dice rollers, coin flippers, and lottery number pickers." }
    ],
    benefits: [
      { icon: Zap, title: "Cryptographically Secure", description: "Password and key generators use secure random number generation for true randomness." },
      { icon: Shield, title: "Privacy Guaranteed", description: "All generation happens locally—generated passwords and keys are never transmitted or stored." },
      { icon: Clock, title: "Bulk Generation", description: "Generate multiple items at once for efficiency in development and testing." }
    ],
    faqs: [
      { question: "Are generated passwords truly random?", answer: "Yes, we use cryptographically secure random number generation to ensure passwords are unpredictable and secure." },
      { question: "Are generated values stored anywhere?", answer: "No, all generation happens in your browser and nothing is stored. Generated passwords, keys, and codes exist only in your session." },
      { question: "Can I customize generated content?", answer: "Yes, most generators offer options for length, character types, format, and other parameters." },
      { question: "How do I use generated QR codes?", answer: "Download the QR code image and use it in print materials, websites, or anywhere you need quick link sharing." }
    ]
  }
};

const Category = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const [searchQuery, setSearchQuery] = useState("");
  
  const category = getCategoryById(categoryId || "");
  const tools = getToolsByCategory(categoryId || "");
  const content = categoryContent[categoryId || ""] || categoryContent.text;
  
  const filteredTools = useMemo(() => {
    if (!searchQuery) return tools;
    const query = searchQuery.toLowerCase();
    return tools.filter(tool => 
      tool.name.toLowerCase().includes(query) ||
      tool.description.toLowerCase().includes(query) ||
      tool.keywords.some(k => k.includes(query))
    );
  }, [tools, searchQuery]);

  if (!category) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl font-bold mb-4">Category Not Found</h1>
          <p className="text-muted-foreground mb-8">The category you're looking for doesn't exist.</p>
          <Link to="/" className="text-primary hover:underline">Go back home</Link>
        </div>
      </Layout>
    );
  }

  const CategoryIcon = category.icon;

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": `${category.name} - Free Online Tools`,
    "description": category.description,
    "url": `https://toolnix.scalestacktechnologies.online/category/${categoryId}`,
    "mainEntity": {
      "@type": "ItemList",
      "itemListElement": tools.slice(0, 20).map((tool, idx) => ({
        "@type": "ListItem",
        "position": idx + 1,
        "url": `https://toolnix.scalestacktechnologies.online${tool.path}`,
        "name": tool.name
      }))
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": content.faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <>
      <Helmet>
        <title>{category.name} - Free Online {category.name} | Toolnix</title>
        <meta name="description" content={`${category.description}. Access ${tools.length}+ free ${category.name.toLowerCase()} including ${tools.slice(0, 5).map(t => t.name).join(', ')} and more.`} />
        <meta name="keywords" content={`${category.name.toLowerCase()}, free online tools, ${tools.slice(0, 10).map(t => t.name.toLowerCase()).join(', ')}`} />
        <link rel="canonical" href={`https://toolnix.scalestacktechnologies.online/category/${categoryId}`} />
        <script type="application/ld+json">{JSON.stringify(collectionSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>
      <Layout>
        <div className="py-12 md:py-20">
          <div className="container mx-auto px-4">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8" aria-label="Breadcrumb">
              <Link to="/" className="hover:text-primary transition-colors">Home</Link>
              <span>/</span>
              <Link to="/categories" className="hover:text-primary transition-colors">Categories</Link>
              <span>/</span>
              <span className="text-foreground">{category.name}</span>
            </nav>

            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-12"
            >
              <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${category.color} mb-6`}>
                <CategoryIcon className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">
                Free Online {category.name}
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
                {content.longDescription}
              </p>
              
              {/* Search */}
              <div className="max-w-md mx-auto relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder={`Search ${category.name.toLowerCase()}...`}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-12 bg-secondary border-border/50"
                />
              </div>
            </motion.div>

            {/* Benefits Section */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="grid md:grid-cols-3 gap-6 mb-16"
            >
              {content.benefits.map((benefit, idx) => {
                const Icon = benefit.icon;
                return (
                  <div key={idx} className="p-6 rounded-xl bg-secondary/50 border border-border/50 text-center">
                    <div className="inline-flex p-3 rounded-xl bg-primary/10 mb-4">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-semibold mb-2">{benefit.title}</h3>
                    <p className="text-sm text-muted-foreground">{benefit.description}</p>
                  </div>
                );
              })}
            </motion.section>

            {/* Header Ad */}
            <div className="mb-8 flex justify-center">
              <AdBanner placement="header" />
            </div>

            {/* Tools Grid with Sidebar Ad */}
            <section className="mb-16">
              <h2 className="text-2xl font-bold font-heading mb-6">
                All {category.name} ({tools.length} Tools)
              </h2>
              <div className="flex gap-6">
                {/* Main Tools Grid */}
                <div className="flex-1">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredTools.map((tool, index) => (
                      <motion.div
                        key={tool.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.02 }}
                      >
                        <Link
                          to={tool.path}
                          className="block p-5 rounded-xl bg-card border border-border/50 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 group h-full"
                        >
                          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors mb-2 flex items-center gap-2">
                            {tool.name}
                            <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                          </h3>
                          <p className="text-sm text-muted-foreground line-clamp-2">
                            {tool.description}
                          </p>
                        </Link>
                      </motion.div>
                    ))}
                  </div>

                  {filteredTools.length === 0 && (
                    <div className="text-center py-12">
                      <p className="text-muted-foreground">No tools found matching "{searchQuery}"</p>
                    </div>
                  )}
                </div>

                {/* Sidebar Ad - Hidden on mobile */}
                <div className="hidden xl:block w-[300px] flex-shrink-0">
                  <div className="sticky top-24 space-y-6">
                    <AdBanner placement="sidebar" />
                    <AdBanner placement="sidebar" />
                  </div>
                </div>
              </div>
            </section>

            {/* Use Cases Section */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-16"
            >
              <h2 className="text-2xl font-bold font-heading mb-6">Common Use Cases</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {content.useCases.map((useCase, idx) => (
                  <div key={idx} className="p-6 rounded-xl bg-secondary/50 border border-border/50">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <h3 className="font-semibold mb-2">{useCase.title}</h3>
                        <p className="text-sm text-muted-foreground">{useCase.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>

            {/* FAQs Section */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mb-16"
            >
              <h2 className="text-2xl font-bold font-heading mb-6">Frequently Asked Questions</h2>
              <div className="space-y-4 max-w-3xl">
                {content.faqs.map((faq, idx) => (
                  <details key={idx} className="group p-4 rounded-xl bg-secondary/50 border border-border/50">
                    <summary className="font-medium cursor-pointer list-none flex items-center justify-between">
                      {faq.question}
                      <ArrowRight className="w-5 h-5 text-muted-foreground transition-transform group-open:rotate-90" />
                    </summary>
                    <p className="mt-3 text-muted-foreground text-sm leading-relaxed">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </motion.section>

            {/* Other Categories */}
            <section>
              <h2 className="text-2xl font-bold font-heading mb-6">Explore Other Categories</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {categories.filter(c => c.id !== categoryId).slice(0, 4).map(cat => {
                  const Icon = cat.icon;
                  return (
                    <Link
                      key={cat.id}
                      to={`/category/${cat.id}`}
                      className="p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors flex items-center gap-3"
                    >
                      <div className={`p-2 rounded-lg bg-gradient-to-br ${cat.color}`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <span className="font-medium text-sm">{cat.name}</span>
                    </Link>
                  );
                })}
              </div>
            </section>
          </div>
        </div>
      </Layout>
    </>
  );
};

export default Category;
