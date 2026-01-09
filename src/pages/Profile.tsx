import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { User, Mail, Crown, Calendar, Settings, LogOut, Loader2, Check, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/contexts/AuthContext";
import Layout from "@/components/layout/Layout";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const Profile = () => {
  const { user, profile, isPremium, signOut, loading, refreshProfile } = useAuth();
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);
  const [isLoadingPortal, setIsLoadingPortal] = useState(false);

  const handleManageSubscription = async () => {
    setIsLoadingPortal(true);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        toast.error("Please sign in to manage your subscription");
        return;
      }

      const { data, error } = await supabase.functions.invoke('customer-portal', {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });

      if (error) throw error;
      if (data?.url) {
        window.open(data.url, '_blank');
      }
    } catch (error) {
      console.error('Error opening customer portal:', error);
      toast.error("Failed to open subscription management");
    } finally {
      setIsLoadingPortal(false);
    }
  };

  useEffect(() => {
    if (!loading && !user) {
      navigate("/auth");
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    if (profile) {
      setFullName(profile.full_name || "");
    }
  }, [profile]);

  const handleUpdateProfile = async () => {
    if (!user) return;
    
    setIsUpdating(true);
    try {
      const { error } = await supabase
        .from('profiles')
        .update({ full_name: fullName })
        .eq('user_id', user.id);

      if (error) throw error;

      await refreshProfile();
      toast.success("Profile updated successfully!");
    } catch (error) {
      toast.error("Failed to update profile");
    } finally {
      setIsUpdating(false);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    toast.success("Signed out successfully");
    navigate("/");
  };

  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </Layout>
    );
  }

  if (!user || !profile) {
    return null;
  }

  return (
    <Layout>
      <Helmet>
        <title>Profile Settings - Toolnix</title>
        <meta name="description" content="Manage your Toolnix account settings and subscription." />
      </Helmet>

      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 rounded-xl bg-gradient-to-br from-primary to-accent">
                <Settings className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">Profile Settings</h1>
                <p className="text-muted-foreground">Manage your account and subscription</p>
              </div>
            </div>

            <div className="grid gap-8">
              {/* Account Info */}
              <div className="p-6 rounded-2xl bg-card border border-border">
                <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                  <User className="w-5 h-5 text-primary" />
                  Account Information
                </h2>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input
                        id="email"
                        type="email"
                        value={profile.email || ""}
                        disabled
                        className="pl-10 bg-secondary/50"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input
                        id="fullName"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Enter your name"
                        className="pl-10"
                      />
                    </div>
                  </div>

                  <Button
                    onClick={handleUpdateProfile}
                    disabled={isUpdating || fullName === profile.full_name}
                    className="btn-primary"
                  >
                    {isUpdating ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin mr-2" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Check className="w-4 h-4 mr-2" />
                        Save Changes
                      </>
                    )}
                  </Button>
                </div>
              </div>

              {/* Subscription */}
              <div className="p-6 rounded-2xl bg-card border border-border">
                <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                  <Crown className="w-5 h-5 text-primary" />
                  Active Plan
                </h2>

                <div className={`p-6 rounded-xl border-2 ${isPremium ? 'border-primary bg-primary/5' : 'border-border bg-secondary/30'}`}>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${isPremium ? 'bg-gradient-to-br from-primary to-accent' : 'bg-secondary'}`}>
                        <Crown className={`w-5 h-5 ${isPremium ? 'text-primary-foreground' : 'text-muted-foreground'}`} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">
                          {isPremium ? "Premium" : "Free"} Plan
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {isPremium ? "Full access to all AI tools" : "Access to 200+ free tools"}
                        </p>
                      </div>
                    </div>
                    {isPremium && (
                      <span className="px-3 py-1 rounded-full bg-primary/20 text-primary text-sm font-medium">
                        Active
                      </span>
                    )}
                  </div>

                  {isPremium && profile.subscription_end_date && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      <span>
                        Renews on {new Date(profile.subscription_end_date).toLocaleDateString()}
                      </span>
                    </div>
                  )}

                  {isPremium && (
                    <Button
                      onClick={handleManageSubscription}
                      disabled={isLoadingPortal}
                      variant="outline"
                      className="w-full mt-4"
                    >
                      {isLoadingPortal ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin mr-2" />
                          Loading...
                        </>
                      ) : (
                        <>
                          <CreditCard className="w-4 h-4 mr-2" />
                          Manage Subscription
                        </>
                      )}
                    </Button>
                  )}

                  {!isPremium && (
                    <Button
                      onClick={() => navigate("/pricing")}
                      className="w-full mt-4 btn-primary"
                    >
                      <Crown className="w-4 h-4 mr-2" />
                      Upgrade to Premium
                    </Button>
                  )}
                </div>
              </div>

              {/* Sign Out */}
              <div className="p-6 rounded-2xl bg-card border border-border">
                <h2 className="text-xl font-semibold mb-4">Account Actions</h2>
                <Button
                  variant="destructive"
                  onClick={handleSignOut}
                  className="flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Profile;
