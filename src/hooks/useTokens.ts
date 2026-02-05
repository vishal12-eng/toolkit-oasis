import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';

// Token costs for different AI tools - text tools cost less, image tools cost more
export const TOKEN_COSTS: Record<string, number> = {
  // Text AI Tools (lower cost: 5-15 tokens)
  'ai-text-generator': 10,
  'ai-grammar-checker': 5,
  'ai-paraphraser': 8,
  'ai-summarizer': 8,
  'ai-translator': 10,
  'ai-email-writer': 10,
  'ai-story-writer': 15,
  'ai-product-description': 10,
  'ai-hashtag-generator': 5,
  'ai-code-explainer': 10,
  'ai-resume-builder': 15,
  'bio-generator': 8,
  
  // Image AI Tools (higher cost: 20-50 tokens)
  'ai-image-enhancer': 25,
  'ai-background-remover': 30,
  'ai-smart-crop': 20,
  'ai-logo-maker': 40,
  'ai-image-colorizer': 35,
  'watermark-remover': 50,
};

// Default token cost for unspecified tools
export const DEFAULT_TOKEN_COST = 10;

// Monthly token quota for premium users
export const PREMIUM_MONTHLY_TOKENS = 500;

export interface TokenUsageRecord {
  id: string;
  tool_name: string;
  tool_slug: string;
  tokens_consumed: number;
  created_at: string;
}

export interface TokenInfo {
  balance: number;
  usedTotal: number;
  resetDate: string | null;
  isPremium: boolean;
}

export const useTokens = () => {
  const { user, isPremium, profile } = useAuth();
  const [tokenInfo, setTokenInfo] = useState<TokenInfo>({
    balance: 0,
    usedTotal: 0,
    resetDate: null,
    isPremium: false,
  });
  const [usageHistory, setUsageHistory] = useState<TokenUsageRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchTokenInfo = useCallback(async () => {
    if (!user) {
      setTokenInfo({ balance: 0, usedTotal: 0, resetDate: null, isPremium: false });
      setLoading(false);
      return;
    }

    try {
      // Get token info from profile
      const { data: profileData, error } = await supabase
        .from('profiles')
        .select('token_balance, tokens_used_total, token_reset_date, subscription_plan, subscription_end_date')
        .eq('user_id', user.id)
        .single();

      if (error) throw error;

      const isActivePremium = profileData?.subscription_plan === 'premium' && 
        (!profileData?.subscription_end_date || new Date(profileData.subscription_end_date) > new Date());

      setTokenInfo({
        balance: profileData?.token_balance || 0,
        usedTotal: profileData?.tokens_used_total || 0,
        resetDate: profileData?.token_reset_date || null,
        isPremium: isActivePremium,
      });
    } catch (error) {
      console.error('Error fetching token info:', error);
    } finally {
      setLoading(false);
    }
  }, [user]);

  const fetchUsageHistory = useCallback(async () => {
    if (!user) {
      setUsageHistory([]);
      return;
    }

    try {
      const { data, error } = await supabase
        .from('token_usage')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(50);

      if (error) throw error;
      setUsageHistory(data || []);
    } catch (error) {
      console.error('Error fetching usage history:', error);
    }
  }, [user]);

  useEffect(() => {
    fetchTokenInfo();
    fetchUsageHistory();
  }, [fetchTokenInfo, fetchUsageHistory, profile]);

  const getTokenCost = (toolSlug: string): number => {
    return TOKEN_COSTS[toolSlug] || DEFAULT_TOKEN_COST;
  };

  const hasEnoughTokens = (toolSlug: string): boolean => {
    const cost = getTokenCost(toolSlug);
    return tokenInfo.balance >= cost;
  };

  const refreshTokens = useCallback(async () => {
    await Promise.all([fetchTokenInfo(), fetchUsageHistory()]);
  }, [fetchTokenInfo, fetchUsageHistory]);

  return {
    tokenInfo,
    usageHistory,
    loading,
    getTokenCost,
    hasEnoughTokens,
    refreshTokens,
    TOKEN_COSTS,
  };
};
