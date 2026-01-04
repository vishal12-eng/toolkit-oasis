import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Check, Sparkles, Zap, Crown, ArrowRight, Star, X, Shield, Clock, Infinity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import Layout from "@/components/layout/Layout";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const Pricing = () => {
  const { user, isPremium, refreshProfile } = useAuth();
  const navigate = useNavigate();
  const [isUpgrading, setIsUpgrading] = useState(false);

  const handleUpgrade = async () => {
    if (!user) {
      navigate("/auth");
      return;
    }

    setIsUpgrading(true);
    try {
      // For demo purposes, upgrade directly (in production, integrate Stripe)
      const { error } = await supabase
        .from('profiles')
        .update({
          subscription_plan: 'premium',
          subscription_start_date: new Date().toISOString(),
          subscription_end_date: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
        })
        .eq('user_id', user.id);

      if (error) throw error;

      await refreshProfile();
      toast.success("🎉 Welcome to Premium! You now have access to all AI tools.");
    } catch (error) {
      toast.error("Failed to upgrade. Please try again.");
    } finally {
      setIsUpgrading(false);
    }
  };

  const freeFeatures = [
    { text: "200+ Free Tools", included: true },
    { text: "Text & Developer Tools", included: true },
    { text: "Image Editing Tools", included: true },
    { text: "SEO & Meta Generators", included: true },
    { text: "Math Calculators", included: true },
    { text: "No account required", included: true },
    { text: "AI-Powered Tools", included: false },
    { text: "Priority Support", included: false },
  ];

  const premiumFeatures = [
    { text: "Everything in Free", included: true, highlight: true },
    { text: "AI Watermark Remover", included: true },
    { text: "AI Background Remover", included: true },
    { text: "AI Image Colorizer", included: true },
    { text: "AI Text Generator", included: true },
    { text: "AI Image Enhancer", included: true },
    { text: "AI Smart Crop", included: true },
    { text: "Priority Support", included: true },
    { text: "Early Access to New Tools", included: true },
  ];

  const faqs = [
    {
      question: "What AI tools are included in Premium?",
      answer: "Premium includes AI Watermark Remover, Background Remover, Image Colorizer, Text Generator, Image Enhancer, and Smart Crop—all powered by advanced AI models."
    },
    {
      question: "Can I cancel anytime?",
      answer: "Yes! You can cancel your subscription at any time. You'll continue to have access until the end of your billing period."
    },
    {
      question: "Are the free tools really free?",
      answer: "Absolutely! All non-AI tools are completely free forever, with no limits or hidden fees. No account required."
    },
    {
      question: "Do you offer refunds?",
      answer: "Yes, we offer a 7-day money-back guarantee. If you're not satisfied, contact us for a full refund."
    }
  ];

  return (
    <Layout>
      <Helmet>
        <title>Pricing - Free & Premium Plans | Toolnix</title>
        <meta name="description" content="Choose the perfect plan for your needs. Free access to 200+ tools or upgrade to Premium for AI-powered features." />
      </Helmet>

      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <motion.span 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/20 text-primary text-sm font-medium mb-6"
            >
              <Sparkles className="w-4 h-4" />
              Simple, Transparent Pricing
            </motion.span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Choose Your <span className="gradient-text">Perfect Plan</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Start free with 200+ tools. Upgrade anytime to unlock the full power of AI.
            </p>
          </motion.div>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-20">
            {/* Free Plan */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative rounded-2xl border border-border bg-card/50 backdrop-blur p-8 hover:border-border/80 transition-colors"
            >
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 rounded-xl bg-secondary">
                    <Zap className="w-6 h-6 text-muted-foreground" />
                  </div>
                  <h2 className="text-2xl font-bold">Free</h2>
                </div>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-5xl font-bold">$0</span>
                  <span className="text-muted-foreground text-lg">/forever</span>
                </div>
                <p className="text-muted-foreground">
                  Perfect for casual users and basic needs
                </p>
              </div>

              <ul className="space-y-4 mb-8">
                {freeFeatures.map((feature, index) => (
                  <motion.li 
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.05 }}
                    className="flex items-center gap-3"
                  >
                    <div className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${
                      feature.included ? 'bg-secondary' : 'bg-muted/50'
                    }`}>
                      {feature.included ? (
                        <Check className="w-3 h-3 text-muted-foreground" />
                      ) : (
                        <X className="w-3 h-3 text-muted-foreground/50" />
                      )}
                    </div>
                    <span className={feature.included ? 'text-muted-foreground' : 'text-muted-foreground/50 line-through'}>
                      {feature.text}
                    </span>
                  </motion.li>
                ))}
              </ul>

              <Button
                variant="outline"
                className="w-full h-12 text-base"
                onClick={() => navigate("/tools")}
              >
                Browse Free Tools
              </Button>
            </motion.div>

            {/* Premium Plan */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="relative rounded-2xl border-2 border-primary bg-gradient-to-br from-card via-card to-primary/5 p-8 overflow-hidden shadow-xl shadow-primary/10"
            >
              {/* Popular Badge */}
              <div className="absolute top-0 right-0">
                <div className="bg-gradient-to-br from-primary to-accent text-primary-foreground px-5 py-1.5 text-sm font-medium rounded-bl-xl flex items-center gap-1.5">
                  <Star className="w-4 h-4" />
                  Most Popular
                </div>
              </div>

              {/* Glow Effect */}
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/20 rounded-full blur-3xl" />
              <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-accent/20 rounded-full blur-3xl" />

              <div className="relative mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-primary to-accent shadow-lg shadow-primary/30">
                    <Crown className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <h2 className="text-2xl font-bold">Premium</h2>
                </div>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-5xl font-bold gradient-text">$9</span>
                  <span className="text-muted-foreground text-lg">/month</span>
                </div>
                <p className="text-muted-foreground">
                  Unlock the full power of AI tools
                </p>
              </div>

              <ul className="relative space-y-4 mb-8">
                {premiumFeatures.map((feature, index) => (
                  <motion.li 
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.05 }}
                    className="flex items-center gap-3"
                  >
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                      <Check className="w-3 h-3 text-primary" />
                    </div>
                    <span className={feature.highlight ? 'font-medium text-primary' : ''}>
                      {feature.text}
                    </span>
                  </motion.li>
                ))}
              </ul>

              {isPremium ? (
                <Button className="w-full h-12 text-base btn-primary opacity-80" disabled>
                  <Crown className="w-5 h-5 mr-2" />
                  Current Plan
                </Button>
              ) : (
                <Button
                  className="w-full h-12 text-base btn-primary gap-2"
                  onClick={handleUpgrade}
                  disabled={isUpgrading}
                >
                  {isUpgrading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-2 border-primary-foreground border-t-transparent" />
                      Upgrading...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      {user ? "Upgrade to Premium" : "Get Started"}
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </Button>
              )}
            </motion.div>
          </div>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap justify-center gap-6 mb-20"
          >
            {[
              { icon: Shield, text: "Secure Payments" },
              { icon: Clock, text: "Cancel Anytime" },
              { icon: Infinity, text: "Unlimited Usage" },
            ].map((badge) => (
              <div key={badge.text} className="flex items-center gap-2 text-muted-foreground">
                <badge.icon className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium">{badge.text}</span>
              </div>
            ))}
          </motion.div>

          {/* FAQ Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <h3 className="text-3xl font-bold text-center mb-10">Frequently Asked Questions</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  className="p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors"
                >
                  <h4 className="font-semibold mb-3 text-lg">{faq.question}</h4>
                  <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Pricing;
