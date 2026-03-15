import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  Sparkles, Check, X, Crown, ArrowRight, Wand2, Brain, 
  FileText, Code, Mail, Palette, Zap, Globe, PenTool,
  Image, Mic, BookOpen, Hash, ShoppingBag, Settings
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Layout from "@/components/layout/Layout";
import { useAuth } from "@/contexts/AuthContext";

const aiTools = [
  { name: "AI Grammar Checker", description: "Fix grammar, spelling, and punctuation errors instantly", icon: FileText, path: "/tools/ai-grammar-checker" },
  { name: "AI Summarizer", description: "Condense long texts into clear, concise summaries", icon: Brain, path: "/tools/ai-summarizer" },
  { name: "AI Paraphraser", description: "Rewrite text in different styles and tones", icon: PenTool, path: "/tools/ai-paraphraser" },
  { name: "AI Code Explainer", description: "Understand any code with plain English explanations", icon: Code, path: "/tools/ai-code-explainer" },
  { name: "AI Email Writer", description: "Generate professional emails in seconds", icon: Mail, path: "/tools/ai-email-writer" },
  { name: "AI Resume Builder", description: "Create ATS-friendly resumes with AI assistance", icon: FileText, path: "/tools/ai-resume-builder" },
  { name: "AI Translator", description: "Translate between 50+ languages accurately", icon: Globe, path: "/tools/ai-translator" },
  { name: "AI Story Writer", description: "Generate creative stories, plots, and narratives", icon: BookOpen, path: "/tools/ai-story-writer" },
  { name: "AI Image Enhancer", description: "Upscale and enhance image quality with AI", icon: Image, path: "/tools/ai-image-enhancer" },
  { name: "AI Background Remover", description: "Remove backgrounds from images automatically", icon: Palette, path: "/tools/background-remover" },
  { name: "AI Logo Maker", description: "Design professional logos with AI assistance", icon: Wand2, path: "/tools/ai-logo-maker" },
  { name: "AI Hashtag Generator", description: "Generate relevant hashtags for social media", icon: Hash, path: "/tools/ai-hashtag-generator" },
  { name: "AI Product Description", description: "Create compelling product descriptions", icon: ShoppingBag, path: "/tools/ai-product-description" },
  { name: "AI Text Generator", description: "Generate high-quality content on any topic", icon: Sparkles, path: "/tools/ai-text-generator" },
];

const comparisonFeatures = [
  { feature: "200+ Standard Tools", free: true, premium: true },
  { feature: "AI Grammar Checker", free: false, premium: true },
  { feature: "AI Text Summarizer", free: false, premium: true },
  { feature: "AI Paraphraser", free: false, premium: true },
  { feature: "AI Code Explainer", free: false, premium: true },
  { feature: "AI Email Writer", free: false, premium: true },
  { feature: "AI Resume Builder", free: false, premium: true },
  { feature: "AI Translator", free: false, premium: true },
  { feature: "AI Story Writer", free: false, premium: true },
  { feature: "AI Image Enhancer", free: false, premium: true },
  { feature: "AI Background Remover", free: false, premium: true },
  { feature: "AI Logo Maker", free: false, premium: true },
  { feature: "Priority Support", free: false, premium: true },
  { feature: "Ad-Free Experience", free: false, premium: true },
];

const useCases = [
  { title: "Content Creators", description: "Write, edit, and enhance content 10x faster with AI assistance.", icon: PenTool },
  { title: "Developers", description: "Understand complex code, generate documentation, debug faster.", icon: Code },
  { title: "Students", description: "Summarize research, improve writing, learn from explanations.", icon: BookOpen },
  { title: "Business Teams", description: "Create emails, reports, and presentations in minutes.", icon: Mail },
];

const faqs = [
  { q: "What's included in Premium?", a: "Premium unlocks all 14 AI-powered tools, ad-free browsing, priority support, and unlimited usage." },
  { q: "Can I cancel anytime?", a: "Yes! No contracts or commitments. Cancel anytime with one click." },
  { q: "Is there a free trial?", a: "All 200+ standard tools are free forever. AI tools require Premium at $9/month." },
  { q: "How accurate are the AI tools?", a: "Our AI tools use state-of-the-art models for high-quality, accurate results." },
];

const AITools = () => {
  const { isPremium, user } = useAuth();
  
  return (
    <Layout>
      <Helmet>
        <title>AI Tools - Premium AI-Powered Features | Toolnix</title>
        <meta name="description" content="Unlock 14 powerful AI tools: Grammar Checker, Summarizer, Code Explainer, Email Writer, and more. Premium features for $9/month." />
        <link rel="canonical" href="https://toolnix.scalestacktechnologies.online/ai-tools" />
      </Helmet>

      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-purple-900/20" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">AI-Powered Tools</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6">
              Supercharge Your Work with{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">
                AI Tools
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              14 powerful AI tools to write better, work faster, and create more. 
              Grammar checking, summarization, code explanation, and more.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {isPremium ? (
                <>
                  <Link to="/tools">
                    <Button size="lg" className="gap-2 text-lg px-8 bg-gradient-to-r from-primary to-purple-500 hover:from-primary/90 hover:to-purple-500/90">
                      <Sparkles className="w-5 h-5" />
                      Explore AI Tools
                    </Button>
                  </Link>
                  <Link to="/profile">
                    <Button size="lg" variant="outline" className="gap-2 text-lg px-8">
                      <Settings className="w-5 h-5" />
                      Manage Subscription
                    </Button>
                  </Link>
                </>
              ) : (
                <>
                  <Link to="/pricing">
                    <Button size="lg" className="gap-2 text-lg px-8 bg-gradient-to-r from-primary to-purple-500 hover:from-primary/90 hover:to-purple-500/90">
                      <Crown className="w-5 h-5" />
                      Get Premium - $9/month
                    </Button>
                  </Link>
                  <Link to="/tools">
                    <Button size="lg" variant="outline" className="gap-2 text-lg px-8">
                      Browse Free Tools
                      <ArrowRight className="w-5 h-5" />
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* AI Tools Grid */}
      <section className="py-16 md:py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
              14 AI Tools at Your Fingertips
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              From writing to coding to design—AI tools that save hours every week.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {aiTools.map((tool, index) => {
              const Icon = tool.icon;
              return (
                <motion.div
                  key={tool.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link to={tool.path}>
                    <Card className="h-full bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 hover:bg-card transition-all group">
                      <CardContent className="p-5">
                        <div className="flex items-start gap-4">
                          <div className="p-2.5 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                            <Icon className="w-5 h-5" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold mb-1 group-hover:text-primary transition-colors">
                              {tool.name}
                            </h3>
                            <p className="text-sm text-muted-foreground line-clamp-2">
                              {tool.description}
                            </p>
                          </div>
                        </div>
                        <div className="mt-3 flex items-center gap-1 text-xs text-primary">
                          <Crown className="w-3 h-3" />
                          <span>Premium</span>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Feature Comparison */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
              Free vs Premium
            </h2>
            <p className="text-muted-foreground text-lg">
              Everything you get with Toolnix Premium
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <Card className="overflow-hidden bg-card/50 backdrop-blur">
              <div className="grid grid-cols-3 text-center p-4 bg-secondary/50 border-b border-border font-semibold">
                <div className="text-left pl-4">Feature</div>
                <div>Free</div>
                <div className="text-primary flex items-center justify-center gap-2">
                  <Crown className="w-4 h-4" />
                  Premium
                </div>
              </div>
              <div className="divide-y divide-border/50">
                {comparisonFeatures.map((item) => (
                  <div key={item.feature} className="grid grid-cols-3 text-center p-4 items-center hover:bg-secondary/30 transition-colors">
                    <div className="text-left pl-4 text-sm">{item.feature}</div>
                    <div>
                      {item.free ? (
                        <Check className="w-5 h-5 text-green-500 mx-auto" />
                      ) : (
                        <X className="w-5 h-5 text-muted-foreground mx-auto" />
                      )}
                    </div>
                    <div>
                      <Check className="w-5 h-5 text-primary mx-auto" />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>

          {!isPremium && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mt-8"
            >
              <Link to="/pricing">
                <Button size="lg" className="gap-2 bg-gradient-to-r from-primary to-purple-500">
                  <Crown className="w-5 h-5" />
                  Upgrade to Premium - $9/month
                </Button>
              </Link>
            </motion.div>
          )}
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-16 md:py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
              Who Uses AI Tools?
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {useCases.map((useCase, index) => {
              const Icon = useCase.icon;
              return (
                <motion.div
                  key={useCase.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="h-full bg-card/50 backdrop-blur text-center p-6">
                    <div className="inline-flex p-3 rounded-xl bg-primary/10 text-primary mb-4">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-semibold mb-2">{useCase.title}</h3>
                    <p className="text-sm text-muted-foreground">{useCase.description}</p>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="max-w-2xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="bg-card/50 backdrop-blur">
                  <CardContent className="p-5">
                    <h3 className="font-semibold mb-2">{faq.q}</h3>
                    <p className="text-muted-foreground text-sm">{faq.a}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-primary/10 via-background to-purple-900/10">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <Zap className="w-12 h-12 mx-auto mb-6 text-primary" />
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
              {isPremium ? "You're All Set!" : "Ready to Work Smarter?"}
            </h2>
            {isPremium ? (
              <>
                <p className="text-xl text-muted-foreground mb-8">
                  Thank you for being a Premium member! You have full access to all AI tools.
                </p>
                <Link to="/tools">
                  <Button size="lg" className="gap-2 text-lg px-10 bg-gradient-to-r from-primary to-purple-500 hover:from-primary/90 hover:to-purple-500/90">
                    <Sparkles className="w-5 h-5" />
                    Start Using AI Tools
                  </Button>
                </Link>
              </>
            ) : (
              <>
                <p className="text-xl text-muted-foreground mb-8">
                  Join thousands using AI tools to save hours every week.
                  <br />
                  <span className="text-foreground font-medium">$9/month • Cancel anytime • 30-day money-back guarantee</span>
                </p>
                <Link to="/pricing">
                  <Button size="lg" className="gap-2 text-lg px-10 bg-gradient-to-r from-primary to-purple-500 hover:from-primary/90 hover:to-purple-500/90">
                    <Crown className="w-5 h-5" />
                    Start Premium Today
                  </Button>
                </Link>
              </>
            )}
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default AITools;
