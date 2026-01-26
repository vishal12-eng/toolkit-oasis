-- Create ads table for Adsterra smartlinks management
CREATE TABLE public.ads (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  smartlink_url TEXT NOT NULL,
  image_url TEXT,
  placement TEXT NOT NULL DEFAULT 'sidebar',
  is_active BOOLEAN NOT NULL DEFAULT true,
  click_count INTEGER NOT NULL DEFAULT 0,
  impression_count INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create index for active ads lookup
CREATE INDEX idx_ads_active_placement ON public.ads (is_active, placement);

-- Enable Row Level Security
ALTER TABLE public.ads ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can view active ads
CREATE POLICY "Anyone can view active ads"
ON public.ads
FOR SELECT
USING (is_active = true);

-- Policy: Admins can manage all ads
CREATE POLICY "Admins can manage all ads"
ON public.ads
FOR ALL
USING (public.has_role(auth.uid(), 'admin'))
WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Function to increment ad clicks
CREATE OR REPLACE FUNCTION public.increment_ad_click(ad_id UUID)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  UPDATE public.ads
  SET click_count = click_count + 1, updated_at = now()
  WHERE id = ad_id;
END;
$$;

-- Function to increment ad impressions
CREATE OR REPLACE FUNCTION public.increment_ad_impression(ad_id UUID)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  UPDATE public.ads
  SET impression_count = impression_count + 1
  WHERE id = ad_id;
END;
$$;

-- Trigger for updated_at
CREATE TRIGGER update_ads_updated_at
BEFORE UPDATE ON public.ads
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Create storage bucket for ad images
INSERT INTO storage.buckets (id, name, public)
VALUES ('ad-images', 'ad-images', true);

-- Storage policy: Anyone can view ad images
CREATE POLICY "Anyone can view ad images"
ON storage.objects
FOR SELECT
USING (bucket_id = 'ad-images');

-- Storage policy: Admins can upload ad images
CREATE POLICY "Admins can upload ad images"
ON storage.objects
FOR INSERT
WITH CHECK (bucket_id = 'ad-images' AND public.has_role(auth.uid(), 'admin'));

-- Storage policy: Admins can update ad images
CREATE POLICY "Admins can update ad images"
ON storage.objects
FOR UPDATE
USING (bucket_id = 'ad-images' AND public.has_role(auth.uid(), 'admin'));

-- Storage policy: Admins can delete ad images
CREATE POLICY "Admins can delete ad images"
ON storage.objects
FOR DELETE
USING (bucket_id = 'ad-images' AND public.has_role(auth.uid(), 'admin'));