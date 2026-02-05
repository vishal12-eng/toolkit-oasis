import { Clock, Coins } from "lucide-react";
import { useTokens, TokenUsageRecord } from "@/hooks/useTokens";
import { cn } from "@/lib/utils";

interface TokenUsageHistoryProps {
  className?: string;
  limit?: number;
}

const TokenUsageHistory = ({ className, limit = 10 }: TokenUsageHistoryProps) => {
  const { usageHistory, loading } = useTokens();

  if (loading) {
    return (
      <div className={cn("p-6 rounded-xl bg-card border border-border", className)}>
        <div className="animate-pulse space-y-4">
          <div className="h-5 bg-muted rounded w-32" />
          {[1, 2, 3].map(i => (
            <div key={i} className="flex justify-between items-center py-3">
              <div className="h-4 bg-muted rounded w-40" />
              <div className="h-4 bg-muted rounded w-16" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  const displayHistory = usageHistory.slice(0, limit);

  return (
    <div className={cn("p-6 rounded-xl bg-card border border-border", className)}>
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-lg bg-primary/10">
          <Clock className="w-5 h-5 text-primary" />
        </div>
        <h3 className="text-lg font-semibold">Token Usage History</h3>
      </div>

      {displayHistory.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">
          <Coins className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No AI tool usage yet</p>
          <p className="text-sm">Start using AI tools to see your history here</p>
        </div>
      ) : (
        <div className="space-y-1">
          {displayHistory.map((record: TokenUsageRecord) => (
            <div 
              key={record.id}
              className="flex items-center justify-between py-3 border-b border-border/50 last:border-0"
            >
              <div>
                <div className="font-medium">{record.tool_name}</div>
                <div className="text-xs text-muted-foreground">
                  {new Date(record.created_at).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </div>
              </div>
              <div className="flex items-center gap-1 text-orange-500">
                <Coins className="w-4 h-4" />
                <span className="font-medium">-{record.tokens_consumed}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TokenUsageHistory;
