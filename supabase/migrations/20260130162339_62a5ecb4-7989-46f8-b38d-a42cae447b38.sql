-- Create table to track form submissions for rate limiting
CREATE TABLE public.briefing_rate_limits (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  ip_address TEXT NOT NULL,
  submitted_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create index for efficient queries
CREATE INDEX idx_rate_limits_ip_time ON public.briefing_rate_limits (ip_address, submitted_at);

-- Enable RLS
ALTER TABLE public.briefing_rate_limits ENABLE ROW LEVEL SECURITY;

-- Allow the service role to manage rate limits (edge functions use service role)
-- No public access policies needed since this is backend-only

-- Clean up old entries automatically (older than 24 hours)
CREATE OR REPLACE FUNCTION public.cleanup_old_rate_limits()
RETURNS void AS $$
BEGIN
  DELETE FROM public.briefing_rate_limits WHERE submitted_at < now() - interval '24 hours';
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;