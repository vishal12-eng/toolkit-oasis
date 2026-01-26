import { useState, useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import { useNavigate } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { Plus, Edit, Trash2, ExternalLink, Image, BarChart3, Eye, MousePointer, Upload, Shield } from "lucide-react";
import { motion } from "framer-motion";

interface Ad {
  id: string;
  name: string;
  smartlink_url: string;
  image_url: string | null;
  placement: string;
  is_active: boolean;
  click_count: number;
  impression_count: number;
  created_at: string;
  updated_at: string;
}

const AdminAds = () => {
  const navigate = useNavigate();
  const { user, profile } = useAuth();
  const [ads, setAds] = useState<Ad[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingAd, setEditingAd] = useState<Ad | null>(null);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    smartlink_url: "",
    image_url: "",
    placement: "sidebar",
    is_active: true,
  });

  useEffect(() => {
    checkAdminStatus();
  }, [user]);

  const checkAdminStatus = async () => {
    if (!user) {
      navigate("/auth");
      return;
    }

    try {
      const { data, error } = await supabase.rpc('has_role', {
        _user_id: user.id,
        _role: 'admin'
      });

      if (error) throw error;

      if (!data) {
        toast.error("Access denied. Admin privileges required.");
        navigate("/");
        return;
      }

      setIsAdmin(true);
      fetchAds();
    } catch (error) {
      console.error("Error checking admin status:", error);
      toast.error("Failed to verify admin status");
      navigate("/");
    }
  };

  const fetchAds = async () => {
    try {
      const { data, error } = await supabase
        .from('ads')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setAds(data || []);
    } catch (error) {
      console.error("Error fetching ads:", error);
      toast.error("Failed to load ads");
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error("Please upload an image file");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be less than 5MB");
      return;
    }

    setUploading(true);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from('ad-images')
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('ad-images')
        .getPublicUrl(fileName);

      setFormData(prev => ({ ...prev, image_url: publicUrl }));
      toast.success("Image uploaded successfully");
    } catch (error) {
      console.error("Error uploading image:", error);
      toast.error("Failed to upload image");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.smartlink_url) {
      toast.error("Name and Smartlink URL are required");
      return;
    }

    try {
      if (editingAd) {
        const { error } = await supabase
          .from('ads')
          .update({
            name: formData.name,
            smartlink_url: formData.smartlink_url,
            image_url: formData.image_url || null,
            placement: formData.placement,
            is_active: formData.is_active,
          })
          .eq('id', editingAd.id);

        if (error) throw error;
        toast.success("Ad updated successfully");
      } else {
        const { error } = await supabase
          .from('ads')
          .insert({
            name: formData.name,
            smartlink_url: formData.smartlink_url,
            image_url: formData.image_url || null,
            placement: formData.placement,
            is_active: formData.is_active,
          });

        if (error) throw error;
        toast.success("Ad created successfully");
      }

      setDialogOpen(false);
      resetForm();
      fetchAds();
    } catch (error) {
      console.error("Error saving ad:", error);
      toast.error("Failed to save ad");
    }
  };

  const handleEdit = (ad: Ad) => {
    setEditingAd(ad);
    setFormData({
      name: ad.name,
      smartlink_url: ad.smartlink_url,
      image_url: ad.image_url || "",
      placement: ad.placement,
      is_active: ad.is_active,
    });
    setDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this ad?")) return;

    try {
      const { error } = await supabase
        .from('ads')
        .delete()
        .eq('id', id);

      if (error) throw error;
      toast.success("Ad deleted successfully");
      fetchAds();
    } catch (error) {
      console.error("Error deleting ad:", error);
      toast.error("Failed to delete ad");
    }
  };

  const toggleAdStatus = async (ad: Ad) => {
    try {
      const { error } = await supabase
        .from('ads')
        .update({ is_active: !ad.is_active })
        .eq('id', ad.id);

      if (error) throw error;
      toast.success(`Ad ${!ad.is_active ? 'activated' : 'deactivated'}`);
      fetchAds();
    } catch (error) {
      console.error("Error toggling ad status:", error);
      toast.error("Failed to update ad status");
    }
  };

  const resetForm = () => {
    setEditingAd(null);
    setFormData({
      name: "",
      smartlink_url: "",
      image_url: "",
      placement: "sidebar",
      is_active: true,
    });
  };

  const totalClicks = ads.reduce((sum, ad) => sum + ad.click_count, 0);
  const totalImpressions = ads.reduce((sum, ad) => sum + ad.impression_count, 0);
  const activeAds = ads.filter(ad => ad.is_active).length;

  if (!isAdmin) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-[50vh]">
          <div className="flex flex-col items-center gap-4">
            <Shield className="h-16 w-16 text-muted-foreground" />
            <p className="text-muted-foreground">Verifying admin access...</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <>
      <Helmet>
        <title>Ad Management - Admin Panel | Toolnix</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <Layout>
        <div className="container max-w-7xl py-8 px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Ad Management
                </h1>
                <p className="text-muted-foreground mt-1">
                  Manage Adsterra smartlinks and ad placements
                </p>
              </div>
              
              <Dialog open={dialogOpen} onOpenChange={(open) => {
                setDialogOpen(open);
                if (!open) resetForm();
              }}>
                <DialogTrigger asChild>
                  <Button className="gap-2">
                    <Plus className="h-4 w-4" />
                    Add New Ad
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-lg">
                  <DialogHeader>
                    <DialogTitle>{editingAd ? "Edit Ad" : "Create New Ad"}</DialogTitle>
                    <DialogDescription>
                      {editingAd ? "Update the ad details below" : "Add a new Adsterra smartlink"}
                    </DialogDescription>
                  </DialogHeader>
                  
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Ad Name *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="e.g., Sidebar Banner 1"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="smartlink_url">Smartlink URL *</Label>
                      <Input
                        id="smartlink_url"
                        value={formData.smartlink_url}
                        onChange={(e) => setFormData(prev => ({ ...prev, smartlink_url: e.target.value }))}
                        placeholder="https://..."
                        type="url"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Ad Image</Label>
                      <div className="flex gap-2">
                        <Input
                          value={formData.image_url}
                          onChange={(e) => setFormData(prev => ({ ...prev, image_url: e.target.value }))}
                          placeholder="Image URL or upload"
                          className="flex-1"
                        />
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => fileInputRef.current?.click()}
                          disabled={uploading}
                        >
                          {uploading ? "..." : <Upload className="h-4 w-4" />}
                        </Button>
                      </div>
                      {formData.image_url && (
                        <div className="mt-2 p-2 border rounded-lg bg-secondary/30">
                          <img
                            src={formData.image_url}
                            alt="Preview"
                            className="max-h-32 mx-auto rounded"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = '/placeholder.svg';
                            }}
                          />
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="placement">Placement</Label>
                      <Select
                        value={formData.placement}
                        onValueChange={(value) => setFormData(prev => ({ ...prev, placement: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select placement" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="sidebar">Sidebar</SelectItem>
                          <SelectItem value="header">Header</SelectItem>
                          <SelectItem value="footer">Footer</SelectItem>
                          <SelectItem value="in-content">In-Content</SelectItem>
                          <SelectItem value="popup">Popup</SelectItem>
                          <SelectItem value="interstitial">Interstitial</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="flex items-center justify-between">
                      <Label htmlFor="is_active">Active</Label>
                      <Switch
                        id="is_active"
                        checked={formData.is_active}
                        onCheckedChange={(checked) => setFormData(prev => ({ ...prev, is_active: checked }))}
                      />
                    </div>

                    <DialogFooter>
                      <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                        Cancel
                      </Button>
                      <Button type="submit">
                        {editingAd ? "Update Ad" : "Create Ad"}
                      </Button>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <Card className="bg-gradient-to-br from-card to-primary/5 border-primary/20">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Total Ads</p>
                      <p className="text-3xl font-bold">{ads.length}</p>
                    </div>
                    <div className="p-3 rounded-full bg-primary/20">
                      <Image className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-card to-green-500/5 border-green-500/20">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Active Ads</p>
                      <p className="text-3xl font-bold text-green-500">{activeAds}</p>
                    </div>
                    <div className="p-3 rounded-full bg-green-500/20">
                      <BarChart3 className="h-6 w-6 text-green-500" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-card to-blue-500/5 border-blue-500/20">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Total Impressions</p>
                      <p className="text-3xl font-bold text-blue-500">{totalImpressions.toLocaleString()}</p>
                    </div>
                    <div className="p-3 rounded-full bg-blue-500/20">
                      <Eye className="h-6 w-6 text-blue-500" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-card to-orange-500/5 border-orange-500/20">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Total Clicks</p>
                      <p className="text-3xl font-bold text-orange-500">{totalClicks.toLocaleString()}</p>
                    </div>
                    <div className="p-3 rounded-full bg-orange-500/20">
                      <MousePointer className="h-6 w-6 text-orange-500" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Ads Table */}
            <Card>
              <CardHeader>
                <CardTitle>All Ads</CardTitle>
                <CardDescription>Manage your Adsterra smartlinks</CardDescription>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="flex justify-center py-12">
                    <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent" />
                  </div>
                ) : ads.length === 0 ? (
                  <div className="text-center py-12">
                    <Image className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">No ads yet. Create your first ad above.</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Image</TableHead>
                          <TableHead>Name</TableHead>
                          <TableHead>Placement</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead className="text-right">Impressions</TableHead>
                          <TableHead className="text-right">Clicks</TableHead>
                          <TableHead className="text-right">CTR</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {ads.map((ad) => (
                          <TableRow key={ad.id}>
                            <TableCell>
                              {ad.image_url ? (
                                <img
                                  src={ad.image_url}
                                  alt={ad.name}
                                  className="w-16 h-10 object-cover rounded"
                                  onError={(e) => {
                                    (e.target as HTMLImageElement).src = '/placeholder.svg';
                                  }}
                                />
                              ) : (
                                <div className="w-16 h-10 bg-secondary rounded flex items-center justify-center">
                                  <Image className="h-4 w-4 text-muted-foreground" />
                                </div>
                              )}
                            </TableCell>
                            <TableCell className="font-medium">{ad.name}</TableCell>
                            <TableCell>
                              <Badge variant="outline" className="capitalize">
                                {ad.placement}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <Switch
                                checked={ad.is_active}
                                onCheckedChange={() => toggleAdStatus(ad)}
                              />
                            </TableCell>
                            <TableCell className="text-right">{ad.impression_count.toLocaleString()}</TableCell>
                            <TableCell className="text-right">{ad.click_count.toLocaleString()}</TableCell>
                            <TableCell className="text-right">
                              {ad.impression_count > 0
                                ? ((ad.click_count / ad.impression_count) * 100).toFixed(2) + '%'
                                : '0%'}
                            </TableCell>
                            <TableCell className="text-right">
                              <div className="flex justify-end gap-2">
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => window.open(ad.smartlink_url, '_blank')}
                                  title="Open Smartlink"
                                >
                                  <ExternalLink className="h-4 w-4" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => handleEdit(ad)}
                                  title="Edit"
                                >
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => handleDelete(ad.id)}
                                  className="text-destructive hover:text-destructive"
                                  title="Delete"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </Layout>
    </>
  );
};

export default AdminAds;