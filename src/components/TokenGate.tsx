import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Coins, Crown, Lock, Sparkles, ArrowRight, Zap, Star, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { useTokens, TOKEN_COSTS, DEFAULT_TOKEN_COST } from "@/hooks/useTokens";

interface TokenGateProps {
  toolName: string;
  toolSlug: string;
  children: React.ReactNode;
  onUseTokens: () => Promise<boolean>; // Returns true if tokens were consumed successfully
}

const TokenGate = ({ toolName, toolSlug, children, onUseTokens }: TokenGateProps) => {
  const { user, isPremium, loading: authLoading } = useAuth();
  const { tokenInfo, hasEnoughTokens, loading: tokenLoading } = useTokens();

  const loading = authLoading || tokenLoading;
  const tokenCost = TOKEN_COSTS[toolSlug] || DEFAULT_TOKEN_COST;

  // Show loading state
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="rounded-full h-10 w-10 border-2 border-primary border-t-transparent"
        />
      </div>
    );
  }

  // Not logged in - show sign up prompt
  if (!user) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl mx-auto text-center py-12 px-4"
      >
        <div className="relative mb-10">
          <motion.div
            animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute inset-0 bg-gradient-to-r from-primary/30 via-accent/30 to-primary/30 blur-3xl rounded-full"
          />
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative inline-flex items-center justify-center w-28 h-28 rounded-2xl bg-gradient-to-br from-primary via-primary to-accent shadow-2xl shadow-primary/30"
          >
            <Crown className="w-14 h-14 text-primary-foreground" />
          </motion.div>
        </div>

        <div className="space-y-5 mb-10">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
            <Lock className="w-4 h-4" />
            Premium AI Feature
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold">
            Unlock <span className="gradient-text">{toolName}</span>
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-lg mx-auto">
            This AI-powered tool requires {tokenCost} tokens per use. 
            Sign up for Premium to get {500} tokens monthly.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild className="btn-primary h-12 px-8 text-base gap-2">
            <Link to="/auth">
              <Sparkles className="w-5 h-5" />
              Sign Up for Premium
              <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
          <Button asChild variant="outline" className="h-12 px-8 text-base">
            <Link to="/pricing">View Pricing</Link>
          </Button>
        </div>

        <p className="mt-8 text-sm text-muted-foreground">
          ✨ Join thousands of creators using Toolnix AI tools
        </p>
      </motion.div>
    );
  }

  // User is logged in but not premium
  if (!isPremium) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl mx-auto text-center py-12 px-4"
      >
        <div className="relative mb-10">
          <motion.div
            animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute inset-0 bg-gradient-to-r from-primary/30 via-accent/30 to-primary/30 blur-3xl rounded-full"
          />
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative inline-flex items-center justify-center w-28 h-28 rounded-2xl bg-gradient-to-br from-primary via-primary to-accent shadow-2xl shadow-primary/30"
          >
            <Crown className="w-14 h-14 text-primary-foreground" />
          </motion.div>
        </div>

        <div className="space-y-5 mb-10">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
            <Lock className="w-4 h-4" />
            Premium AI Feature
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold">
            Unlock <span className="gradient-text">{toolName}</span>
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-lg mx-auto">
            This AI-powered tool requires {tokenCost} tokens per use. 
            Upgrade to Premium for {500} tokens monthly.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { icon: Sparkles, label: "AI-Powered", color: "from-purple-500 to-pink-500" },
            { icon: Zap, label: "Instant Results", color: "from-yellow-500 to-orange-500" },
            { icon: Star, label: "Premium Quality", color: "from-blue-500 to-cyan-500" },
            { icon: Shield, label: "Secure & Private", color: "from-green-500 to-emerald-500" },
          ].map((feature) => (
            <div key={feature.label} className="p-4 rounded-xl bg-secondary/50 border border-border">
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${feature.color} flex items-center justify-center mx-auto mb-2`}>
                <feature.icon className="w-5 h-5 text-white" />
              </div>
              <span className="text-sm font-medium">{feature.label}</span>
            </div>
          ))}
        </div>

        <Button asChild className="btn-primary h-12 px-8 text-base gap-2">
          <Link to="/pricing">
            <Crown className="w-5 h-5" />
            Upgrade to Premium
            <ArrowRight className="w-5 h-5" />
          </Link>
        </Button>
      </motion.div>
    );
  }

  // User is premium but has no tokens
  if (!hasEnoughTokens(toolSlug)) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl mx-auto text-center py-12 px-4"
      >
        <div className="relative mb-10">
          <motion.div
            animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute inset-0 bg-gradient-to-r from-orange-500/30 via-red-500/30 to-orange-500/30 blur-3xl rounded-full"
          />
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative inline-flex items-center justify-center w-28 h-28 rounded-2xl bg-gradient-to-br from-orange-500 to-red-500 shadow-2xl shadow-orange-500/30"
          >
            <Coins className="w-14 h-14 text-white" />
          </motion.div>
        </div>

        <div className="space-y-5 mb-10">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-500 text-sm font-medium">
            <Coins className="w-4 h-4" />
            Insufficient Tokens
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold">
            You Need More <span className="text-orange-500">Tokens</span>
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-lg mx-auto">
            <span className="font-semibold">{toolName}</span> requires <span className="text-orange-500 font-bold">{tokenCost} tokens</span>, 
            but you only have <span className="font-bold">{tokenInfo.balance} tokens</span> remaining.
          </p>

          {tokenInfo.resetDate && (
            <p className="text-sm text-muted-foreground">
              Your tokens will reset on{' '}
              <span className="font-medium text-foreground">
                {new Date(tokenInfo.resetDate).toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </span>
            </p>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild className="h-12 px-8 text-base gap-2 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600">
            <Link to="/pricing">
              <Coins className="w-5 h-5" />
              Get More Tokens
              <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
          <Button asChild variant="outline" className="h-12 px-8 text-base">
            <Link to="/dashboard">View Token Usage</Link>
          </Button>
        </div>
      </motion.div>
    );
  }

  // User has tokens - show the tool with token cost badge
  return (
    <div className="relative">
      {/* Token cost badge */}
      <div className="absolute -top-3 right-0 z-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30 text-sm font-medium">
          <Coins className="w-4 h-4 text-primary" />
          <span>{tokenCost} tokens per use</span>
          <span className="text-muted-foreground">•</span>
          <span className="text-primary">{tokenInfo.balance} available</span>
        </div>
      </div>
      
      {children}
    </div>
  );
};

export default TokenGate;
