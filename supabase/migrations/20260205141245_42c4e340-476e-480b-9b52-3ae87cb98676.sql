-- Token Usage System for AI Tools

-- Add token fields to profiles table
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS token_balance INTEGER NOT NULL DEFAULT 0,
ADD COLUMN IF NOT EXISTS tokens_used_total INTEGER NOT NULL DEFAULT 0,
ADD COLUMN IF NOT EXISTS token_reset_date TIMESTAMP WITH TIME ZONE;

-- Create token usage history table
CREATE TABLE IF NOT EXISTS public.token_usage (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  tool_name TEXT NOT NULL,
  tool_slug TEXT NOT NULL,
  tokens_consumed INTEGER NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on token_usage
ALTER TABLE public.token_usage ENABLE ROW LEVEL SECURITY;

-- Create policies for token_usage
CREATE POLICY "Users can view their own token usage"
ON public.token_usage
FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Service role can insert token usage"
ON public.token_usage
FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_token_usage_user_id ON public.token_usage(user_id);
CREATE INDEX IF NOT EXISTS idx_token_usage_created_at ON public.token_usage(created_at DESC);

-- Function to deduct tokens (called from edge function)
CREATE OR REPLACE FUNCTION public.deduct_tokens(
  _user_id UUID,
  _tool_name TEXT,
  _tool_slug TEXT,
  _tokens INTEGER
)
RETURNS JSON
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  _current_balance INTEGER;
  _new_balance INTEGER;
  _is_premium BOOLEAN;
BEGIN
  -- Check if user is premium and has active subscription
  SELECT 
    token_balance,
    subscription_plan = 'premium' AND 
    (subscription_end_date IS NULL OR subscription_end_date > now())
  INTO _current_balance, _is_premium
  FROM public.profiles
  WHERE user_id = _user_id;
  
  -- If not premium, return error
  IF NOT _is_premium THEN
    RETURN json_build_object('success', false, 'error', 'Premium subscription required');
  END IF;
  
  -- Check if enough tokens
  IF _current_balance < _tokens THEN
    RETURN json_build_object('success', false, 'error', 'Insufficient tokens', 'balance', _current_balance, 'required', _tokens);
  END IF;
  
  -- Deduct tokens
  _new_balance := _current_balance - _tokens;
  
  UPDATE public.profiles
  SET 
    token_balance = _new_balance,
    tokens_used_total = tokens_used_total + _tokens,
    updated_at = now()
  WHERE user_id = _user_id;
  
  -- Record usage
  INSERT INTO public.token_usage (user_id, tool_name, tool_slug, tokens_consumed)
  VALUES (_user_id, _tool_name, _tool_slug, _tokens);
  
  RETURN json_build_object('success', true, 'balance', _new_balance, 'consumed', _tokens);
END;
$$;

-- Function to grant tokens to a user (for subscription purchases)
CREATE OR REPLACE FUNCTION public.grant_tokens(
  _user_id UUID,
  _tokens INTEGER
)
RETURNS JSON
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  _new_balance INTEGER;
BEGIN
  UPDATE public.profiles
  SET 
    token_balance = token_balance + _tokens,
    token_reset_date = CASE 
      WHEN token_reset_date IS NULL OR token_reset_date < now() 
      THEN now() + INTERVAL '1 month'
      ELSE token_reset_date
    END,
    updated_at = now()
  WHERE user_id = _user_id
  RETURNING token_balance INTO _new_balance;
  
  RETURN json_build_object('success', true, 'balance', _new_balance);
END;
$$;

-- Function to get user token info
CREATE OR REPLACE FUNCTION public.get_token_info(_user_id UUID)
RETURNS JSON
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT json_build_object(
    'balance', COALESCE(token_balance, 0),
    'used_total', COALESCE(tokens_used_total, 0),
    'reset_date', token_reset_date,
    'is_premium', subscription_plan = 'premium' AND 
      (subscription_end_date IS NULL OR subscription_end_date > now())
  )
  FROM public.profiles
  WHERE user_id = _user_id;
$$;