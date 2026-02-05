import { Coins, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { useTokens } from "@/hooks/useTokens";
import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";

interface TokenBalanceProps {
  variant?: "compact" | "detailed";
  className?: string;
}

const TokenBalance = ({ variant = "compact", className }: TokenBalanceProps) => {
  const { tokenInfo, loading } = useTokens();
  const { isPremium, user } = useAuth();

  if (!user) return null;

  if (loading) {
    return (
      <div className={cn("flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary/50", className)}>
        <div className="animate-pulse w-4 h-4 bg-muted rounded" />
        <div className="animate-pulse w-12 h-4 bg-muted rounded" />
      </div>
    );
  }

  if (variant === "compact") {
    return (
      <Link 
        to="/dashboard"
        className={cn(
          "flex items-center gap-2 px-3 py-1.5 rounded-lg transition-colors",
          isPremium 
            ? "bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/20 hover:border-primary/40" 
            : "bg-secondary/50 hover:bg-secondary",
          className
        )}
      >
        <Coins className={cn("w-4 h-4", isPremium ? "text-primary" : "text-muted-foreground")} />
        <span className="text-sm font-medium">
          {tokenInfo.balance.toLocaleString()}
        </span>
        {isPremium && <Sparkles className="w-3 h-3 text-primary" />}
      </Link>
    );
  }

  // Detailed variant for dashboard
  return (
    <div className={cn("p-6 rounded-xl bg-card border border-border", className)}>
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-lg bg-primary/10">
          <Coins className="w-5 h-5 text-primary" />
        </div>
        <h3 className="text-lg font-semibold">AI Tokens</h3>
      </div>

      <div className="space-y-4">
        <div className="flex items-baseline justify-between">
          <span className="text-muted-foreground">Available</span>
          <span className="text-3xl font-bold gradient-text">{tokenInfo.balance.toLocaleString()}</span>
        </div>

        <div className="h-2 bg-secondary rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-primary to-accent transition-all"
            style={{ width: `${Math.min((tokenInfo.balance / 500) * 100, 100)}%` }}
          />
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-muted-foreground">Total Used</span>
            <div className="font-medium">{tokenInfo.usedTotal.toLocaleString()} tokens</div>
          </div>
          <div>
            <span className="text-muted-foreground">Resets On</span>
            <div className="font-medium">
              {tokenInfo.resetDate 
                ? new Date(tokenInfo.resetDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
                : 'N/A'
              }
            </div>
          </div>
        </div>

        {!isPremium && (
          <Link 
            to="/pricing" 
            className="btn-primary w-full text-center py-2 text-sm inline-flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            Upgrade for More Tokens
          </Link>
        )}
      </div>
    </div>
  );
};

export default TokenBalance;
