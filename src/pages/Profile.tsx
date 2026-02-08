import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { User, Mail, Crown, Calendar, Settings, LogOut, Loader2, Check, CreditCard, Shield, Sparkles, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/contexts/AuthContext";
import Layout from "@/components/layout/Layout";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import TokenBalance from "@/components/TokenBalance";
import TokenUsageHistory from "@/components/TokenUsageHistory";

const Profile = () => {
  const { user, profile, isPremium, signOut, loading, refreshProfile } = useAuth();
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);
  const [isLoadingPortal, setIsLoadingPortal] = useState(false);

  useEffect(() => {
    if (!loading && !user) navigate("/auth");
  }, [user, loading, navigate]);

  useEffect(() => {
    if (profile) setFullName(profile.full_name || "");
  }, [profile]);

  const handleManageSubscription = async () => {
    setIsLoadingPortal(true);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) { toast.error("Please sign in to manage your subscription"); return; }
      const { data, error } = await supabase.functions.invoke('customer-portal', { headers: { Authorization: `Bearer ${session.access_token}` } });
      if (error) throw error;
      if (data?.url) window.open(data.url, '_blank');
    } catch (error) {
      console.error('Error opening customer portal:', error);
      toast.error("Failed to open subscription management");
    } finally { setIsLoadingPortal(false); }
  };

  const handleUpdateProfile = async () => {
    if (!user) return;
    setIsUpdating(true);
    try {
      const { error } = await supabase.from('profiles').update({ full_name: fullName }).eq('user_id', user.id);
      if (error) throw error;
      await refreshProfile();
      toast.success("Profile updated successfully!");
    } catch { toast.error("Failed to update profile"); } finally { setIsUpdating(false); }
  };

  const handleSignOut = async () => { await signOut(); toast.success("Signed out successfully"); navigate("/"); };

  if (loading) return (
    <Layout><div className="min-h-screen flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div></Layout>
  );

  if (!user || !profile) return null;

  const joinDate = new Date(profile.created_at).toLocaleDateString("en-US", { month: "long", year: "numeric" });

  return (
    <Layout>
      <Helmet>
        <title>Profile Settings - Toolnix</title>
        <meta name="description" content="Manage your Toolnix account settings and subscription." />
      </Helmet>

      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-5xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            
            {/* Profile Header Card */}
            <div className="relative overflow-hidden rounded-2xl mb-8 p-8 border border-border" style={{ background: "var(--gradient-card)" }}>
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[100px]" />
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/20 rounded-full blur-[80px]" />
              </div>
              <div className="relative flex flex-col sm:flex-row items-start sm:items-center gap-6">
                <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl font-bold" style={{ background: "var(--gradient-primary)" }}>
                  <span className="text-primary-foreground">{(profile.full_name || profile.email || "U").charAt(0).toUpperCase()}</span>
                </div>
                <div className="flex-1">
                  <h1 className="text-2xl md:text-3xl font-bold font-heading">{profile.full_name || "Toolnix User"}</h1>
                  <p className="text-muted-foreground mt-1">{profile.email}</p>
                  <div className="flex flex-wrap items-center gap-3 mt-3">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${isPremium ? "bg-primary/20 text-primary" : "bg-secondary text-muted-foreground"}`}>
                      {isPremium ? <Crown className="w-3.5 h-3.5" /> : <Shield className="w-3.5 h-3.5" />}
                      {isPremium ? "Premium" : "Free"} Plan
                    </span>
                    <span className="text-xs text-muted-foreground">Member since {joinDate}</span>
                  </div>
                </div>
                <Button variant="destructive" onClick={handleSignOut} size="sm" className="flex items-center gap-2">
                  <LogOut className="w-4 h-4" />Sign Out
                </Button>
              </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              {/* Left Column */}
              <div className="lg:col-span-2 space-y-6">
                {/* Account Info */}
                <div className="p-6 rounded-2xl border border-border" style={{ background: "var(--gradient-card)" }}>
                  <h2 className="text-lg font-semibold mb-5 flex items-center gap-2">
                    <User className="w-5 h-5 text-primary" />Account Information
                  </h2>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input id="email" type="email" value={profile.email || ""} disabled className="pl-10 bg-secondary/50" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="fullName">Full Name</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input id="fullName" type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Enter your name" className="pl-10" />
                      </div>
                    </div>
                    <Button onClick={handleUpdateProfile} disabled={isUpdating || fullName === profile.full_name} className="btn-primary">
                      {isUpdating ? <><Loader2 className="w-4 h-4 animate-spin mr-2" />Saving...</> : <><Check className="w-4 h-4 mr-2" />Save Changes</>}
                    </Button>
                  </div>
                </div>

                {/* Token Usage History */}
                {isPremium && (
                  <div className="p-6 rounded-2xl border border-border" style={{ background: "var(--gradient-card)" }}>
                    <h2 className="text-lg font-semibold mb-5 flex items-center gap-2">
                      <BarChart3 className="w-5 h-5 text-primary" />Token Usage History
                    </h2>
                    <TokenUsageHistory />
                  </div>
                )}
              </div>

              {/* Right Column */}
              <div className="space-y-6">
                {/* Token Balance */}
                {isPremium && (
                  <div className="p-6 rounded-2xl border border-border" style={{ background: "var(--gradient-card)" }}>
                    <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-primary" />AI Tokens
                    </h2>
                    <TokenBalance />
                  </div>
                )}

                {/* Subscription */}
                <div className="p-6 rounded-2xl border border-border" style={{ background: "var(--gradient-card)" }}>
                  <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Crown className="w-5 h-5 text-primary" />Active Plan
                  </h2>
                  <div className={`p-5 rounded-xl border-2 ${isPremium ? "border-primary/30 bg-primary/5" : "border-border bg-secondary/30"}`}>
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`p-2 rounded-lg ${isPremium ? "bg-primary/20" : "bg-secondary"}`}>
                        <Crown className={`w-5 h-5 ${isPremium ? "text-primary" : "text-muted-foreground"}`} />
                      </div>
                      <div>
                        <h3 className="font-semibold">{isPremium ? "Premium" : "Free"}</h3>
                        <p className="text-xs text-muted-foreground">{isPremium ? "Full AI access" : "200+ free tools"}</p>
                      </div>
                      {isPremium && <span className="ml-auto px-2 py-0.5 rounded-full bg-primary/20 text-primary text-xs font-medium">Active</span>}
                    </div>
                    {isPremium && profile.subscription_end_date && (
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                        <Calendar className="w-3.5 h-3.5" />
                        Renews {new Date(profile.subscription_end_date).toLocaleDateString()}
                      </div>
                    )}
                    {isPremium ? (
                      <Button onClick={handleManageSubscription} disabled={isLoadingPortal} variant="outline" size="sm" className="w-full">
                        {isLoadingPortal ? <><Loader2 className="w-4 h-4 animate-spin mr-2" />Loading...</> : <><CreditCard className="w-4 h-4 mr-2" />Manage Subscription</>}
                      </Button>
                    ) : (
                      <Button onClick={() => navigate("/pricing")} className="w-full btn-primary" size="sm">
                        <Crown className="w-4 h-4 mr-2" />Upgrade to Premium
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Profile;
