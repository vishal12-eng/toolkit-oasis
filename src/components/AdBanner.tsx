import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { ExternalLink } from "lucide-react";

interface Ad {
  id: string;
  name: string;
  smartlink_url: string;
  image_url: string | null;
  placement: string;
}

interface AdBannerProps {
  placement: "sidebar" | "header" | "footer" | "in-content" | "popup" | "interstitial";
  className?: string;
}

const AdBanner = ({ placement, className = "" }: AdBannerProps) => {
  const [ad, setAd] = useState<Ad | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAd();
  }, [placement]);

  const fetchAd = async () => {
    try {
      const { data, error } = await supabase
        .from('ads')
        .select('id, name, smartlink_url, image_url, placement')
        .eq('is_active', true)
        .eq('placement', placement)
        .limit(1)
        .maybeSingle();

      if (error) throw error;
      setAd(data);
      
      // Track impression if ad is loaded
      if (data) {
        trackImpression(data.id);
      }
    } catch (error) {
      console.error("Error fetching ad:", error);
    } finally {
      setLoading(false);
    }
  };

  const trackImpression = async (adId: string) => {
    try {
      await supabase.rpc('increment_ad_impression', { ad_id: adId });
    } catch (error) {
      console.error("Error tracking impression:", error);
    }
  };

  const handleClick = async () => {
    if (!ad) return;
    
    try {
      await supabase.rpc('increment_ad_click', { ad_id: ad.id });
    } catch (error) {
      console.error("Error tracking click:", error);
    }
  };

  if (loading || !ad) {
    return null;
  }

  const placementStyles: Record<string, string> = {
    sidebar: "w-full max-w-[300px]",
    header: "w-full max-w-[728px]",
    footer: "w-full max-w-[728px]",
    "in-content": "w-full max-w-[468px] mx-auto my-4",
    popup: "fixed bottom-4 right-4 z-50 max-w-[300px]",
    interstitial: "fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm",
  };

  return (
    <a
      href={ad.smartlink_url}
      target="_blank"
      rel="noopener noreferrer sponsored"
      onClick={handleClick}
      className={`block group ${placementStyles[placement]} ${className}`}
    >
      <div className="relative overflow-hidden rounded-lg border border-border/50 bg-gradient-to-br from-secondary/30 to-secondary/10 transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
        {ad.image_url ? (
          <img
            src={ad.image_url}
            alt={ad.name}
            className="w-full h-auto object-cover"
            loading="lazy"
          />
        ) : (
          <div className="flex items-center justify-center p-6 gap-2 text-sm text-muted-foreground">
            <span>Advertisement</span>
            <ExternalLink className="h-3 w-3" />
          </div>
        )}
        
        {/* Ad label */}
        <div className="absolute top-1 right-1 px-1.5 py-0.5 text-[10px] font-medium bg-background/80 text-muted-foreground rounded">
          Ad
        </div>
      </div>
    </a>
  );
};

export default AdBanner;