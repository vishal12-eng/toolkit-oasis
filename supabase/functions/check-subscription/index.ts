import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import Stripe from "https://esm.sh/stripe@18.5.0";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.57.2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

// Monthly token quota for premium users
const PREMIUM_MONTHLY_TOKENS = 500;

const logStep = (step: string, details?: any) => {
  const detailsStr = details ? ` - ${JSON.stringify(details)}` : '';
  console.log(`[CHECK-SUBSCRIPTION] ${step}${detailsStr}`);
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  const supabaseClient = createClient(
    Deno.env.get("SUPABASE_URL") ?? "",
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
    { auth: { persistSession: false } }
  );

  try {
    logStep("Function started");

    const stripeKey = Deno.env.get("STRIPE_SECRET_KEY");
    if (!stripeKey) throw new Error("STRIPE_SECRET_KEY is not set");
    logStep("Stripe key verified");

    const authHeader = req.headers.get("Authorization");
    if (!authHeader) throw new Error("No authorization header provided");
    logStep("Authorization header found");

    const token = authHeader.replace("Bearer ", "");
    const { data: userData, error: userError } = await supabaseClient.auth.getUser(token);
    if (userError) throw new Error(`Authentication error: ${userError.message}`);
    const user = userData.user;
    if (!user?.email) throw new Error("User not authenticated or email not available");
    logStep("User authenticated", { userId: user.id, email: user.email });

    const stripe = new Stripe(stripeKey, { apiVersion: "2025-08-27.basil" });
    const customers = await stripe.customers.list({ email: user.email, limit: 1 });
    
    if (customers.data.length === 0) {
      logStep("No customer found, updating unsubscribed state");
      
      // Update profile to free plan
      await supabaseClient
        .from('profiles')
        .update({ 
          subscription_plan: 'free',
          subscription_end_date: null,
          subscription_start_date: null,
          updated_at: new Date().toISOString()
        })
        .eq('user_id', user.id);

      return new Response(JSON.stringify({ 
        subscribed: false,
        subscription_plan: 'free'
      }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200,
      });
    }

    const customerId = customers.data[0].id;
    logStep("Found Stripe customer", { customerId });

    const subscriptions = await stripe.subscriptions.list({
      customer: customerId,
      status: "active",
      limit: 1,
    });

    const hasActiveSub = subscriptions.data.length > 0;
    let subscriptionEnd = null;
    let subscriptionStart = null;

    if (hasActiveSub) {
      const subscription = subscriptions.data[0];
      subscriptionEnd = new Date(subscription.current_period_end * 1000).toISOString();
      subscriptionStart = new Date(subscription.current_period_start * 1000).toISOString();
      logStep("Active subscription found", { subscriptionId: subscription.id, endDate: subscriptionEnd });

      // Get current profile to check if we need to grant tokens
      const { data: currentProfile } = await supabaseClient
        .from('profiles')
        .select('subscription_plan, token_reset_date, token_balance')
        .eq('user_id', user.id)
        .single();

      const wasNotPremium = currentProfile?.subscription_plan !== 'premium';
      const needsTokenReset = !currentProfile?.token_reset_date || 
        new Date(currentProfile.token_reset_date) < new Date();

      // Update profile with premium status
      const updateData: any = {
        subscription_plan: 'premium',
        subscription_start_date: subscriptionStart,
        subscription_end_date: subscriptionEnd,
        updated_at: new Date().toISOString()
      };

      // Grant tokens if user is new to premium OR if token reset date has passed
      if (wasNotPremium || needsTokenReset) {
        updateData.token_balance = PREMIUM_MONTHLY_TOKENS;
        updateData.token_reset_date = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
        logStep("Granting monthly tokens", { tokens: PREMIUM_MONTHLY_TOKENS });
      }

      await supabaseClient
        .from('profiles')
        .update(updateData)
        .eq('user_id', user.id);

      logStep("Profile updated to premium");
    } else {
      logStep("No active subscription found");
      
      // Update profile to free plan
      await supabaseClient
        .from('profiles')
        .update({ 
          subscription_plan: 'free',
          subscription_end_date: null,
          subscription_start_date: null,
          updated_at: new Date().toISOString()
        })
        .eq('user_id', user.id);
    }

    // Fetch updated profile
    const { data: updatedProfile } = await supabaseClient
      .from('profiles')
      .select('token_balance, tokens_used_total, token_reset_date')
      .eq('user_id', user.id)
      .single();

    return new Response(JSON.stringify({
      subscribed: hasActiveSub,
      subscription_plan: hasActiveSub ? 'premium' : 'free',
      subscription_end: subscriptionEnd,
      token_balance: updatedProfile?.token_balance || 0,
      tokens_used_total: updatedProfile?.tokens_used_total || 0,
      token_reset_date: updatedProfile?.token_reset_date || null
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    logStep("ERROR", { message: errorMessage });
    return new Response(JSON.stringify({ error: errorMessage }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});
