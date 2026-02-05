import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { 
  Crown, Calendar, Zap, ArrowRight, Settings, 
  CreditCard, BarChart3, Sparkles, ExternalLink, Coins
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { useTokens, PREMIUM_MONTHLY_TOKENS } from "@/hooks/useTokens";
import Layout from "@/components/layout/Layout";
import TokenBalance from "@/components/TokenBalance";
import TokenUsageHistory from "@/components/TokenUsageHistory";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const Dashboard = () => {
  const { user, profile, isPremium, loading } = useAuth();
  const { tokenInfo, refreshTokens } = useTokens();
  const navigate = useNavigate();
  const [isLoadingPortal, setIsLoadingPortal] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      navigate("/auth");
    }
  }, [user, loading, navigate]);

  // Refresh tokens on mount
  useEffect(() => {
    if (user && isPremium) {
      refreshTokens();
    }
  }, [user, isPremium, refreshTokens]);

  const recentTools = [
    { name: "AI Text Generator", path: "/tools/ai-text-generator", icon: Sparkles, tokens: 10 },
    { name: "AI Logo Maker", path: "/tools/ai-logo-maker", icon: Sparkles, tokens: 40 },
    { name: "AI Image Enhancer", path: "/tools/ai-image-enhancer", icon: Sparkles, tokens: 25 },
    { name: "AI Code Explainer", path: "/tools/ai-code-explainer", icon: Sparkles, tokens: 10 },
  ];

  const stats = [
    { label: "Token Balance", value: tokenInfo.balance.toLocaleString(), icon: Coins, highlight: true },
    { label: "Total Used", value: tokenInfo.usedTotal.toLocaleString(), icon: Zap },
    { label: "Days Active", value: profile ? Math.floor((Date.now() - new Date(profile.created_at).getTime()) / (1000 * 60 * 60 * 24)) : 0, icon: Calendar },
  ];

  const handleManageSubscription = async () => {
    setIsLoadingPortal(true);
    try {
      const { data, error } = await supabase.functions.invoke('customer-portal');
      if (error) throw error;
      if (data?.url) {
        window.open(data.url, '_blank');
      }
    } catch (error) {
      console.error("Portal error:", error);
      toast.error("Failed to open subscription management. Please try again.");
    } finally {
      setIsLoadingPortal(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-2 border-primary border-t-transparent" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <Helmet>
        <title>Dashboard - Toolnix Premium</title>
        <meta name="description" content="Manage your Toolnix subscription and access AI-powered tools." />
      </Helmet>

      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-xl bg-gradient-to-br from-primary to-accent shadow-lg">
                <Crown className="w-6 h-6 text-primary-foreground" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold">
                {isPremium ? "Premium Dashboard" : "Your Dashboard"}
              </h1>
            </div>
            <p className="text-muted-foreground text-lg">
              Welcome back, {profile?.full_name || user?.email?.split('@')[0] || 'User'}!
            </p>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid md:grid-cols-3 gap-6 mb-10"
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className={`p-6 rounded-xl border transition-colors ${
                  stat.highlight 
                    ? 'bg-gradient-to-br from-primary/10 to-accent/10 border-primary/30' 
                    : 'bg-card border-border hover:border-primary/30'
                }`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className={`p-2 rounded-lg ${stat.highlight ? 'bg-primary/20' : 'bg-primary/10'}`}>
                    <stat.icon className={`w-5 h-5 ${stat.highlight ? 'text-primary' : 'text-primary'}`} />
                  </div>
                  <span className="text-muted-foreground">{stat.label}</span>
                </div>
                <div className={`text-3xl font-bold ${stat.highlight ? 'gradient-text' : ''}`}>
                  {stat.value}
                </div>
                {stat.highlight && isPremium && (
                  <div className="mt-2 text-sm text-muted-foreground">
                    of {PREMIUM_MONTHLY_TOKENS} monthly tokens
                  </div>
                )}
              </div>
            ))}
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Token Balance & Subscription */}
            <div className="space-y-6">
              {isPremium && <TokenBalance variant="detailed" />}
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="p-6 rounded-xl bg-card border border-border"
              >
                <div className="flex items-center gap-3 mb-6">
                  <CreditCard className="w-5 h-5 text-primary" />
                  <h2 className="text-xl font-semibold">Subscription</h2>
                </div>

                {isPremium ? (
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 p-4 rounded-lg bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20">
                      <Crown className="w-6 h-6 text-primary" />
                      <div>
                        <div className="font-semibold">Premium Plan</div>
                        <div className="text-sm text-muted-foreground">
                          {profile?.subscription_end_date 
                            ? `Renews on ${new Date(profile.subscription_end_date).toLocaleDateString()}`
                            : "Active subscription"
                          }
                        </div>
                      </div>
                    </div>

                    <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                      <div className="text-sm text-muted-foreground mb-1">Monthly Token Quota</div>
                      <div className="font-semibold">{PREMIUM_MONTHLY_TOKENS} AI tokens / month</div>
                      {tokenInfo.resetDate && (
                        <div className="text-xs text-muted-foreground mt-1">
                          Resets on {new Date(tokenInfo.resetDate).toLocaleDateString()}
                        </div>
                      )}
                    </div>

                    <Button 
                      variant="outline" 
                      className="w-full"
                      onClick={handleManageSubscription}
                      disabled={isLoadingPortal}
                    >
                      {isLoadingPortal ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-2 border-foreground border-t-transparent mr-2" />
                          Loading...
                        </>
                      ) : (
                        <>
                          <Settings className="w-4 h-4 mr-2" />
                          Manage Subscription
                          <ExternalLink className="w-4 h-4 ml-2" />
                        </>
                      )}
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                      <div className="font-semibold mb-1">Free Plan</div>
                      <div className="text-sm text-muted-foreground">
                        Upgrade to access AI-powered tools and get {PREMIUM_MONTHLY_TOKENS} tokens monthly.
                      </div>
                    </div>

                    <Button 
                      className="w-full btn-primary"
                      onClick={() => navigate("/pricing")}
                    >
                      <Sparkles className="w-4 h-4 mr-2" />
                      Upgrade to Premium
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                )}
              </motion.div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {/* Token Usage History */}
              {isPremium && <TokenUsageHistory limit={5} />}

              {/* Quick Access Tools */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="p-6 rounded-xl bg-card border border-border"
              >
                <div className="flex items-center gap-3 mb-6">
                  <BarChart3 className="w-5 h-5 text-primary" />
                  <h2 className="text-xl font-semibold">AI Tools</h2>
                </div>

                <div className="space-y-3">
                  {recentTools.map((tool) => (
                    <button
                      key={tool.path}
                      onClick={() => navigate(tool.path)}
                      className="w-full flex items-center justify-between p-4 rounded-lg bg-secondary/50 border border-border hover:border-primary/30 hover:bg-secondary transition-colors text-left"
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-primary/10">
                          <tool.icon className="w-4 h-4 text-primary" />
                        </div>
                        <span className="font-medium">{tool.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">{tool.tokens} tokens</span>
                        <ArrowRight className="w-4 h-4 text-muted-foreground" />
                      </div>
                    </button>
                  ))}
                </div>

                <Button 
                  variant="outline" 
                  className="w-full mt-4"
                  onClick={() => navigate("/category/ai")}
                >
                  View All AI Tools
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </motion.div>
            </div>
          </div>

          {/* Account Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-8 p-6 rounded-xl bg-card border border-border"
          >
            <div className="flex items-center gap-3 mb-6">
              <Settings className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-semibold">Account</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <div className="text-sm text-muted-foreground mb-1">Email</div>
                <div className="font-medium">{user?.email}</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">Member Since</div>
                <div className="font-medium">
                  {profile?.created_at 
                    ? new Date(profile.created_at).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })
                    : '-'
                  }
                </div>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <Button variant="outline" onClick={() => navigate("/profile")}>
                Edit Profile
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Dashboard;
