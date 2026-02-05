import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Crown, Lock, Sparkles, ArrowRight, Zap, Star, Shield, Coins } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { useTokens, TOKEN_COSTS, DEFAULT_TOKEN_COST, PREMIUM_MONTHLY_TOKENS } from "@/hooks/useTokens";

interface PremiumGateProps {
  toolName: string;
  toolSlug?: string;
  children: React.ReactNode;
}

const PremiumGate = ({ toolName, toolSlug, children }: PremiumGateProps) => {
  const { user, isPremium, loading: authLoading } = useAuth();
  const { tokenInfo, loading: tokenLoading } = useTokens();

  const loading = authLoading || tokenLoading;
  const tokenCost = toolSlug ? (TOKEN_COSTS[toolSlug] || DEFAULT_TOKEN_COST) : DEFAULT_TOKEN_COST;
  const hasEnoughTokens = tokenInfo.balance >= tokenCost;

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

  // If user is premium and has tokens, show the tool with token info
  if (isPremium && hasEnoughTokens) {
    return (
      <div className="relative">
        {/* Token cost badge */}
        <div className="mb-6 flex justify-end">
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
  }

  // Premium user with insufficient tokens
  if (isPremium && !hasEnoughTokens) {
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
            <Coins className="w-14 h-14 text-primary-foreground" />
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
            <span className="font-semibold">{toolName}</span> requires{' '}
            <span className="text-orange-500 font-bold">{tokenCost} tokens</span>, 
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
          <Button asChild className="h-12 px-8 text-base gap-2 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-primary-foreground">
            <Link to="/dashboard">
              <Coins className="w-5 h-5" />
              View Token Usage
              <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
          <Button asChild variant="outline" className="h-12 px-8 text-base">
            <Link to="/tools">Browse Free Tools</Link>
          </Button>
        </div>
      </motion.div>
    );
  }

  // Show premium gate for non-premium users or not logged in
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-2xl mx-auto text-center py-12 px-4"
    >
      {/* Animated Background Glow */}
      <div className="relative mb-10">
        <motion.div
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute inset-0 bg-gradient-to-r from-primary/30 via-accent/30 to-primary/30 blur-3xl rounded-full"
        />
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative inline-flex items-center justify-center w-28 h-28 rounded-2xl bg-gradient-to-br from-primary via-primary to-accent shadow-2xl shadow-primary/30"
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
          >
            <Crown className="w-14 h-14 text-primary-foreground" />
          </motion.div>
        </motion.div>
      </div>

      <div className="space-y-5 mb-10">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium"
        >
          <Lock className="w-4 h-4" />
          Premium AI Feature
        </motion.div>
        
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-3xl md:text-4xl font-bold"
        >
          Unlock <span className="gradient-text">{toolName}</span>
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-lg text-muted-foreground max-w-lg mx-auto"
        >
          This AI-powered tool requires <span className="text-primary font-semibold">{tokenCost} tokens</span> per use. 
          Upgrade to Premium for <span className="font-semibold">{PREMIUM_MONTHLY_TOKENS} tokens monthly</span>.
        </motion.p>
      </div>

      {/* Features Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10"
      >
        {[
          { icon: Sparkles, label: "AI-Powered", color: "from-purple-500 to-pink-500" },
          { icon: Zap, label: "Instant Results", color: "from-yellow-500 to-orange-500" },
          { icon: Star, label: "Premium Quality", color: "from-blue-500 to-cyan-500" },
          { icon: Shield, label: "Secure & Private", color: "from-green-500 to-emerald-500" },
        ].map((feature, index) => (
          <motion.div
            key={feature.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7 + index * 0.1 }}
            className="p-4 rounded-xl bg-secondary/50 border border-border hover:border-primary/30 transition-colors"
          >
            <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${feature.color} flex items-center justify-center mx-auto mb-2`}>
              <feature.icon className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-sm font-medium">{feature.label}</span>
          </motion.div>
        ))}
      </motion.div>

      {/* CTA Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="flex flex-col sm:flex-row gap-4 justify-center"
      >
        {user ? (
          <Button asChild className="btn-primary h-12 px-8 text-base gap-2">
            <Link to="/pricing">
              <Crown className="w-5 h-5" />
              Upgrade to Premium
              <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
        ) : (
          <>
            <Button asChild className="btn-primary h-12 px-8 text-base gap-2">
              <Link to="/auth">
                <Sparkles className="w-5 h-5" />
                Sign Up for Premium
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-12 px-8 text-base">
              <Link to="/pricing">
                View Pricing
              </Link>
            </Button>
          </>
        )}
      </motion.div>

      {/* Trust Badge */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="mt-8 text-sm text-muted-foreground"
      >
        ✨ Join thousands of creators using Toolnix AI tools
      </motion.p>
    </motion.div>
  );
};

export default PremiumGate;
