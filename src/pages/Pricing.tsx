import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Check, Sparkles, Zap, Crown, ArrowRight, Star } from "lucide-react";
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
    "200+ Free Tools",
    "Text & Developer Tools",
    "Image Editing Tools",
    "SEO & Meta Generators",
    "Math Calculators",
    "Unit Converters",
    "Social Media Tools",
    "No account required",
  ];

  const premiumFeatures = [
    "Everything in Free",
    "AI Watermark Remover",
    "AI Background Remover",
    "AI Image Colorizer",
    "AI Text Generator",
    "AI Image Enhancer",
    "AI Smart Crop",
    "Priority Support",
    "Early Access to New Tools",
  ];

  return (
    <Layout>
      <Helmet>
        <title>Pricing - Free & Premium Plans | Toolnix</title>
        <meta name="description" content="Choose the perfect plan for your needs. Free access to 200+ tools or upgrade to Premium for AI-powered features." />
      </Helmet>

      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              <Sparkles className="w-4 h-4" />
              Simple, Transparent Pricing
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Choose Your <span className="gradient-text">Plan</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Start free with 200+ tools. Upgrade anytime to unlock powerful AI features.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Free Plan */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="relative rounded-2xl border border-border bg-card p-8"
            >
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-secondary">
                    <Zap className="w-6 h-6 text-muted-foreground" />
                  </div>
                  <h2 className="text-2xl font-bold">Free</h2>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-bold">$0</span>
                  <span className="text-muted-foreground">/forever</span>
                </div>
                <p className="mt-4 text-muted-foreground">
                  Perfect for casual users and basic needs
                </p>
              </div>

              <ul className="space-y-4 mb-8">
                {freeFeatures.map((feature, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-secondary flex items-center justify-center">
                      <Check className="w-3 h-3 text-muted-foreground" />
                    </div>
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant="outline"
                className="w-full"
                onClick={() => navigate("/tools")}
              >
                Browse Free Tools
              </Button>
            </motion.div>

            {/* Premium Plan */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative rounded-2xl border-2 border-primary bg-card p-8 overflow-hidden"
            >
              <div className="absolute top-0 right-0 bg-gradient-to-br from-primary to-accent text-primary-foreground px-4 py-1 text-sm font-medium rounded-bl-xl">
                <div className="flex items-center gap-1">
                  <Star className="w-3 h-3" />
                  Popular
                </div>
              </div>

              <div className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-primary to-accent">
                    <Crown className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <h2 className="text-2xl font-bold">Premium</h2>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-bold gradient-text">$9</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <p className="mt-4 text-muted-foreground">
                  Unlock the full power of AI tools
                </p>
              </div>

              <ul className="space-y-4 mb-8">
                {premiumFeatures.map((feature, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                      <Check className="w-3 h-3 text-primary" />
                    </div>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {isPremium ? (
                <Button className="w-full btn-primary" disabled>
                  <Crown className="w-4 h-4 mr-2" />
                  Current Plan
                </Button>
              ) : (
                <Button
                  className="w-full btn-primary"
                  onClick={handleUpgrade}
                  disabled={isUpgrading}
                >
                  {isUpgrading ? (
                    "Upgrading..."
                  ) : (
                    <>
                      {user ? "Upgrade to Premium" : "Get Started"}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>
              )}
            </motion.div>
          </div>

          {/* FAQ Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-20 text-center"
          >
            <h3 className="text-2xl font-bold mb-8">Frequently Asked Questions</h3>
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto text-left">
              <div className="p-6 rounded-xl bg-card border border-border">
                <h4 className="font-semibold mb-2">What AI tools are included in Premium?</h4>
                <p className="text-muted-foreground text-sm">
                  Premium includes AI Watermark Remover, Background Remover, Image Colorizer, Text Generator, Image Enhancer, and Smart Crop—all powered by advanced AI models.
                </p>
              </div>
              <div className="p-6 rounded-xl bg-card border border-border">
                <h4 className="font-semibold mb-2">Can I cancel anytime?</h4>
                <p className="text-muted-foreground text-sm">
                  Yes! You can cancel your subscription at any time. You'll continue to have access until the end of your billing period.
                </p>
              </div>
              <div className="p-6 rounded-xl bg-card border border-border">
                <h4 className="font-semibold mb-2">Are the free tools really free?</h4>
                <p className="text-muted-foreground text-sm">
                  Absolutely! All non-AI tools are completely free forever, with no limits or hidden fees. No account required.
                </p>
              </div>
              <div className="p-6 rounded-xl bg-card border border-border">
                <h4 className="font-semibold mb-2">Do you offer refunds?</h4>
                <p className="text-muted-foreground text-sm">
                  Yes, we offer a 7-day money-back guarantee. If you're not satisfied, contact us for a full refund.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Pricing;
