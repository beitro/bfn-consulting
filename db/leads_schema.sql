CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS bfn_leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_code VARCHAR(32) NOT NULL UNIQUE,
  full_name VARCHAR(120) NOT NULL,
  biz_name VARCHAR(120) NOT NULL,
  whatsapp VARCHAR(20) NOT NULL,
  biz_type VARCHAR(100) NOT NULL,
  segment VARCHAR(100) NOT NULL,
  pain TEXT NOT NULL,
  status VARCHAR(24) NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'pilot', 'closed', 'spam')),
  source VARCHAR(64) NOT NULL DEFAULT 'bfn-web-umkm',
  utm_source VARCHAR(120),
  utm_campaign VARCHAR(120),
  utm_medium VARCHAR(120),
  referrer TEXT,
  ip_hash VARCHAR(64),
  n8n_forwarded BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_bfn_leads_status_created ON bfn_leads(status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_bfn_leads_whatsapp ON bfn_leads(whatsapp);
CREATE INDEX IF NOT EXISTS idx_bfn_leads_ip_created ON bfn_leads(ip_hash, created_at DESC);
