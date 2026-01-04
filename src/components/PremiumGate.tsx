import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Crown, Lock, Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";

interface PremiumGateProps {
  toolName: string;
  children: React.ReactNode;
}

const PremiumGate = ({ toolName, children }: PremiumGateProps) => {
  const { user, isPremium, loading } = useAuth();

  // Show loading state
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  // If user is premium, show the tool
  if (isPremium) {
    return <>{children}</>;
  }

  // Show premium gate
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-lg mx-auto text-center py-12"
    >
      <div className="relative mb-8">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 blur-3xl rounded-full" />
        <div className="relative inline-flex items-center justify-center w-24 h-24 rounded-2xl bg-gradient-to-br from-primary to-accent">
          <Crown className="w-12 h-12 text-primary-foreground" />
        </div>
      </div>

      <div className="space-y-4 mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
          <Lock className="w-4 h-4" />
          Premium Feature
        </div>
        
        <h2 className="text-2xl md:text-3xl font-bold">
          Unlock {toolName}
        </h2>
        
        <p className="text-muted-foreground max-w-md mx-auto">
          This AI-powered tool is available exclusively for Premium members. 
          Upgrade now to access all AI tools and unlock powerful features.
        </p>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4 max-w-xs mx-auto text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Sparkles className="w-4 h-4 text-primary" />
            <span>AI-Powered</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Sparkles className="w-4 h-4 text-primary" />
            <span>Unlimited Use</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Sparkles className="w-4 h-4 text-primary" />
            <span>High Quality</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Sparkles className="w-4 h-4 text-primary" />
            <span>Fast Processing</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center mt-6">
          {user ? (
            <Button asChild className="btn-primary">
              <Link to="/pricing">
                <Crown className="w-4 h-4 mr-2" />
                Upgrade to Premium
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          ) : (
            <>
              <Button asChild className="btn-primary">
                <Link to="/auth">
                  Sign Up for Premium
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/pricing">
                  View Pricing
                </Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default PremiumGate;
