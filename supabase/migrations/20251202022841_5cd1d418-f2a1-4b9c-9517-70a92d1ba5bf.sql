-- Create AI usage tracking table
CREATE TABLE ai_usage_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  created_at timestamp with time zone DEFAULT now() NOT NULL,
  operation_type text NOT NULL CHECK (operation_type IN ('photo_optimization', 'combo_creation', 'instagram_template', 'instagram_captions')),
  model_used text NOT NULL,
  estimated_cost_brl numeric(10, 4) NOT NULL DEFAULT 0.11,
  photo_id uuid,
  combo_id uuid,
  status text NOT NULL DEFAULT 'success' CHECK (status IN ('success', 'failed')),
  error_message text,
  metadata jsonb
);

-- Enable RLS
ALTER TABLE ai_usage_logs ENABLE ROW LEVEL SECURITY;

-- Admins can view all logs
CREATE POLICY "Admins can view all AI usage logs"
  ON ai_usage_logs
  FOR SELECT
  USING (has_role(auth.uid(), 'admin'::app_role));

-- Users can view their own logs
CREATE POLICY "Users can view their own AI usage logs"
  ON ai_usage_logs
  FOR SELECT
  USING (auth.uid() = user_id);

-- Create index for efficient queries
CREATE INDEX idx_ai_usage_user_created ON ai_usage_logs(user_id, created_at DESC);
CREATE INDEX idx_ai_usage_operation_type ON ai_usage_logs(operation_type);
CREATE INDEX idx_ai_usage_created_at ON ai_usage_logs(created_at DESC);