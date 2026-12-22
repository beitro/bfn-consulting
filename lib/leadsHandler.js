import { createHash, randomBytes } from 'node:crypto';

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;

const CREATE_TABLE_SQL = `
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
`;

export function sanitizeText(value, maxLen = 200) {
  if (value === undefined || value === null) return '';
  return String(value)
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/[<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

export function normalizeWhatsApp(raw) {
  const cleaned = String(raw || '').replace(/[^\d+]/g, '');
  let digits = cleaned.startsWith('+') ? cleaned.slice(1) : cleaned;
  if (digits.startsWith('08')) {
    digits = '62' + digits.slice(1);
  } else if (digits.startsWith('8')) {
    digits = '62' + digits;
  }
  if (!/^628[1-9][0-9]{7,11}$/.test(digits)) {
    return {
      ok: false,
      error: 'Nomor WhatsApp tidak valid. Gunakan format Indonesia yang aktif (contoh: 0812xxxx atau 62812xxxx).',
    };
  }
  return { ok: true, value: digits };
}

export function validateAndNormalizeLead(body = {}) {
  const rawName = body.bizName ?? body.biz_name ?? body.full_name ?? body.name ?? body.company_name;
  const rawWa = body.whatsapp ?? body.phone;
  const rawType = body.bizType ?? body.biz_type ?? body.segment ?? body.company_size;
  const rawPain = body.pain ?? body.primary_bottleneck ?? body.pain_point;

  const bizName = sanitizeText(rawName, 120);
  if (bizName.length < 2) {
    return { ok: false, error: 'Nama atau nama usaha minimal 2 karakter.' };
  }

  const waResult = normalizeWhatsApp(rawWa);
  if (!waResult.ok) {
    return { ok: false, error: waResult.error };
  }

  const pain = sanitizeText(rawPain, 1000);
  if (pain.length < 5) {
    return { ok: false, error: 'Jelaskan kendala utama minimal 5 karakter.' };
  }

  const bizType = sanitizeText(rawType, 100) || 'Lainnya';
  const source = sanitizeText(body.source, 64) || 'bfn-web-umkm';
  const utmSource = sanitizeText(body.utm_source ?? body.utmSource, 120) || null;
  const utmCampaign = sanitizeText(body.utm_campaign ?? body.utmCampaign, 120) || null;
  const utmMedium = sanitizeText(body.utm_medium ?? body.utmMedium, 120) || null;
  const referrer = sanitizeText(body.referrer, 500) || null;

  return {
    ok: true,
    lead: {
      full_name: bizName,
      biz_name: bizName,
      company_name: bizName,
      whatsapp: waResult.value,
      biz_type: bizType,
      segment: bizType,
      pain,
      primary_bottleneck: pain,
      status: 'new',
      source,
      utm_source: utmSource,
      utm_campaign: utmCampaign,
      utm_medium: utmMedium,
      referrer,
    },
  };
}

export function createMemoryRateLimiter({ windowMs = RATE_WINDOW_MS, maxRequests = RATE_MAX_REQUESTS } = {}) {
  const hits = new Map();
  return {
    check(key, now = Date.now()) {
      const timestamps = (hits.get(key) || []).filter((ts) => now - ts < windowMs);
      if (timestamps.length >= maxRequests) {
        const oldest = timestamps[0];
        const retryAfterSeconds = Math.max(1, Math.ceil((windowMs - (now - oldest)) / 1000));
        hits.set(key, timestamps);
        return { allowed: false, remaining: 0, retryAfterSeconds };
      }
      timestamps.push(now);
      hits.set(key, timestamps);
      return { allowed: true, remaining: maxRequests - timestamps.length, retryAfterSeconds: 0 };
    },
  };
}

export function hashIp(ip, salt = 'bfn-leads-salt') {
  return createHash('sha256').update(`${salt}:${String(ip || 'unknown')}`).digest('hex');
}

export function getClientIp(req) {
  const xff = req.headers?.['x-forwarded-for'];
  if (typeof xff === 'string' && xff.trim()) {
    return xff.split(',')[0].trim();
  }
  const realIp = req.headers?.['x-real-ip'];
  if (typeof realIp === 'string' && realIp.trim()) {
    return realIp.trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

export function generateLeadCode() {
  const ts = Date.now().toString(36).toUpperCase();
  const rand = randomBytes(2).toString('hex').toUpperCase();
  return `BFN-${ts}-${rand}`;
}

export function buildN8nPayload(lead, leadCode) {
  return {
    lead_id: leadCode,
    status: lead.status,
    full_name: lead.full_name,
    bizName: lead.biz_name,
    company_name: lead.company_name,
    whatsapp: lead.whatsapp,
    bizType: lead.biz_type,
    segment: lead.segment,
    pain: lead.pain,
    primary_bottleneck: lead.primary_bottleneck,
    source: lead.source,
    utm_source: lead.utm_source,
    utm_campaign: lead.utm_campaign,
    utm_medium: lead.utm_medium,
    referrer: lead.referrer,
    submitted_at: new Date().toISOString(),
  };
}

export function createLeadsHandler({
  pool = null,
  fetchImpl = globalThis.fetch,
  rateLimiter = createMemoryRateLimiter(),
  env = process.env,
} = {}) {
  let schemaEnsured = false;

  async function ensureSchema() {
    if (!pool || schemaEnsured) return;
    await pool.query(CREATE_TABLE_SQL);
    schemaEnsured = true;
  }

  function applyCors(req, res) {
    const allowedRaw = String(env.ALLOWED_ORIGINS || '').trim();
    const origin = req.headers?.origin;
    if (origin && allowedRaw) {
      const allowed = new Set(allowedRaw.split(',').map((s) => s.trim()).filter(Boolean));
      if (allowed.has(origin)) {
        res.setHeader('Access-Control-Allow-Origin', origin);
        res.setHeader('Vary', 'Origin');
      }
    }
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  }

  return async function handleLeads(req, res) {
    applyCors(req, res);

    if (req.method === 'OPTIONS') {
      res.status(204).end();
      return;
    }

    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST, OPTIONS');
      res.status(405).json({ ok: false, error: 'Method tidak diizinkan. Gunakan POST.' });
      return;
    }

    let body = req.body;
    if (typeof body === 'string') {
      try {
        body = JSON.parse(body);
      } catch {
        res.status(400).json({ ok: false, error: 'Payload JSON tidak valid.' });
        return;
      }
    }
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      res.status(400).json({ ok: false, error: 'Body permintaan harus berupa objek JSON.' });
      return;
    }

    const clientIp = getClientIp(req);
    const ipHash = hashIp(clientIp, env.LEAD_IP_SALT || 'bfn-leads-salt');
    const memLimit = rateLimiter.check(ipHash);
    if (!memLimit.allowed) {
      res.setHeader('Retry-After', String(memLimit.retryAfterSeconds));
      res.status(429).json({
        ok: false,
        error: 'Terlalu banyak permintaan dari perangkat ini. Silakan coba lagi beberapa menit lagi.',
      });
      return;
    }

    if (env.TURNSTILE_SECRET_KEY) {
      const token = sanitizeText(body.turnstileToken ?? body['cf-turnstile-response'], 2048);
      if (!token) {
        res.status(400).json({ ok: false, error: 'Verifikasi anti-bot diperlukan.' });
        return;
      }
      try {
        const verifyRes = await fetchImpl('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({
            secret: env.TURNSTILE_SECRET_KEY,
            response: token,
            remoteip: clientIp,
          }),
        });
        const verifyJson = await verifyRes.json();
        if (!verifyJson?.success) {
          res.status(403).json({ ok: false, error: 'Verifikasi anti-bot gagal.' });
          return;
        }
      } catch {
        res.status(502).json({ ok: false, error: 'Gagal memverifikasi anti-bot.' });
        return;
      }
    }

    const validated = validateAndNormalizeLead(body);
    if (!validated.ok) {
      res.status(400).json({ ok: false, error: validated.error });
      return;
    }

    if (!pool) {
      res.status(503).json({ ok: false, error: 'Database belum terkonfigurasi.' });
      return;
    }

    try {
      await ensureSchema();

      const dbRate = await pool.query(
        `SELECT COUNT(*)::int AS cnt FROM bfn_leads WHERE ip_hash = $1 AND created_at > now() - interval '10 minutes'`,
        [ipHash]
      );
      if (Number(dbRate.rows[0]?.cnt || 0) >= RATE_MAX_REQUESTS) {
        res.setHeader('Retry-After', '600');
        res.status(429).json({
          ok: false,
          error: 'Batas pengiriman sementara tercapai. Silakan coba lagi dalam 10 menit.',
        });
        return;
      }

      const lead = validated.lead;
      const leadCode = generateLeadCode();

      const insertRes = await pool.query(
        `INSERT INTO bfn_leads (
          lead_code, full_name, biz_name, whatsapp, biz_type, segment, pain,
          status, source, utm_source, utm_campaign, utm_medium, referrer, ip_hash
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)
        RETURNING id, lead_code, status, created_at`,
        [
          leadCode,
          lead.full_name,
          lead.biz_name,
          lead.whatsapp,
          lead.biz_type,
          lead.segment,
          lead.pain,
          lead.status,
          lead.source,
          lead.utm_source,
          lead.utm_campaign,
          lead.utm_medium,
          lead.referrer,
          ipHash,
        ]
      );

      const saved = insertRes.rows[0];
      let forwarded = false;
      const n8nUrl = String(env.N8N_LEAD_WEBHOOK_URL || '').trim();

      if (n8nUrl && typeof fetchImpl === 'function') {
        try {
          const controller = new AbortController();
          const timer = setTimeout(() => controller.abort(), 4000);
          const n8nRes = await fetchImpl(n8nUrl, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              ...(env.N8N_WEBHOOK_SECRET ? { 'x-bfn-webhook-secret': env.N8N_WEBHOOK_SECRET } : {}),
            },
            body: JSON.stringify(buildN8nPayload(lead, saved.lead_code)),
            signal: controller.signal,
          });
          clearTimeout(timer);
          if (n8nRes.ok) {
            forwarded = true;
            await pool.query(`UPDATE bfn_leads SET n8n_forwarded = true, updated_at = now() WHERE id = $1`, [
              saved.id,
            ]);
          }
        } catch {
          // Non-blocking: lead is already persisted in PostgreSQL with status 'new'
        }
      }

      res.status(201).json({
        ok: true,
        leadId: saved.lead_code,
        status: saved.status,
        whatsapp: lead.whatsapp,
        forwarded,
      });
    } catch (err) {
      res.status(500).json({ ok: false, error: 'Gagal menyimpan data lead. Silakan coba lagi.' });
    }
  };
}
