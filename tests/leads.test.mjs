import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildN8nPayload,
  createLeadsHandler,
  createMemoryRateLimiter,
  normalizeWhatsApp,
  validateAndNormalizeLead,
} from '../lib/leadsHandler.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function createMockRes() {
  const headers = new Map();
  return {
    statusCode: 200,
    headers,
    body: null,
    ended: false,
    setHeader(k, v) {
      headers.set(k.toLowerCase(), v);
    },
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.body = payload;
      this.ended = true;
      return this;
    },
    end() {
      this.ended = true;
      return this;
    },
  };
}

function createMockPool() {
  const queries = [];
  return {
    queries,
    async query(sql, params = []) {
      queries.push({ sql, params });
      if (sql.includes('SELECT COUNT(*)')) {
        return { rows: [{ cnt: 0 }] };
      }
      if (sql.includes('INSERT INTO bfn_leads')) {
        return {
          rows: [
            {
              id: '00000000-0000-4000-8000-000000000001',
              lead_code: params[0],
              status: params[7],
              created_at: new Date().toISOString(),
            },
          ],
        };
      }
      return { rows: [] };
    },
  };
}

test('normalizeWhatsApp normalizes Indonesian mobile numbers to 628...', () => {
  assert.deepEqual(normalizeWhatsApp('0812-3456-7890'), { ok: true, value: '6281234567890' });
  assert.deepEqual(normalizeWhatsApp('+62 813 9988 7766'), { ok: true, value: '6281399887766' });
  assert.deepEqual(normalizeWhatsApp('6285611223344'), { ok: true, value: '6285611223344' });
  assert.equal(normalizeWhatsApp('0215551234').ok, false);
  assert.equal(normalizeWhatsApp('12345').ok, false);
});

test('validateAndNormalizeLead sanitizes HTML tags and preserves UTM fields', () => {
  const res = validateAndNormalizeLead({
    bizName: '  Raka <script>alert(1)</script> Kopi Senja  ',
    whatsapp: '0812 3456 7890',
    bizType: 'F&B (Kafe / Resto / Warung / Booth)',
    pain: 'Bon kertas sering hilang <b>tiap malam</b> dan stok selisih',
    utm_source: 'instagram',
    utm_campaign: 'bfn_launch_q1',
    referrer: 'https://instagram.com/bfnconsulting.id',
  });

  assert.equal(res.ok, true);
  assert.equal(res.lead.full_name, 'Raka scriptalert(1)/script Kopi Senja');
  assert.equal(res.lead.whatsapp, '6281234567890');
  assert.equal(res.lead.status, 'new');
  assert.equal(res.lead.utm_source, 'instagram');
  assert.equal(res.lead.utm_campaign, 'bfn_launch_q1');
  assert.equal(res.lead.referrer, 'https://instagram.com/bfnconsulting.id');
});

test('POST /api/leads validates, persists lead with status new and UTMs, and forwards synced n8n payload', async () => {
  const pool = createMockPool();
  const forwardedPayloads = [];
  const handler = createLeadsHandler({
    pool,
    rateLimiter: createMemoryRateLimiter({ maxRequests: 5, windowMs: 60000 }),
    env: {
      N8N_LEAD_WEBHOOK_URL: 'https://n8n.example.com/webhook/dinamis-lead-intake',
    },
    fetchImpl: async (_url, opts) => {
      forwardedPayloads.push(JSON.parse(opts.body));
      return { ok: true, status: 200, json: async () => ({ ok: true }) };
    },
  });

  const req = {
    method: 'POST',
    headers: { 'x-forwarded-for': '203.0.113.10' },
    body: {
      bizName: 'Kopi Senja',
      whatsapp: '081234567890',
      bizType: 'F&B (Kafe / Resto / Warung / Booth)',
      pain: 'Rekap kasir dan chat WA masih manual tiap malam',
      utm_source: 'ig_reels',
      utm_campaign: 'pilot_desember',
      referrer: 'https://bfnconsulting.id/?utm_source=ig_reels',
    },
  };
  const res = createMockRes();

  await handler(req, res);

  assert.equal(res.statusCode, 201);
  assert.equal(res.body.ok, true);
  assert.equal(res.body.status, 'new');
  assert.equal(res.body.whatsapp, '6281234567890');
  assert.equal(res.body.forwarded, true);

  const insertQuery = pool.queries.find((q) => q.sql.includes('INSERT INTO bfn_leads'));
  assert.ok(insertQuery);
  assert.equal(insertQuery.params[7], 'new');
  assert.equal(insertQuery.params[9], 'ig_reels');
  assert.equal(insertQuery.params[10], 'pilot_desember');

  assert.equal(forwardedPayloads.length, 1);
  assert.equal(forwardedPayloads[0].full_name, 'Kopi Senja');
  assert.equal(forwardedPayloads[0].bizName, 'Kopi Senja');
  assert.equal(forwardedPayloads[0].segment, 'F&B (Kafe / Resto / Warung / Booth)');
  assert.equal(forwardedPayloads[0].primary_bottleneck, 'Rekap kasir dan chat WA masih manual tiap malam');
  assert.equal(forwardedPayloads[0].whatsapp, '6281234567890');
  assert.equal(forwardedPayloads[0].utm_source, 'ig_reels');
});

test('POST /api/leads enforces rate limiting (429 after max requests)', async () => {
  const pool = createMockPool();
  const handler = createLeadsHandler({
    pool,
    rateLimiter: createMemoryRateLimiter({ maxRequests: 2, windowMs: 60000 }),
    env: {},
  });

  const makeReq = () => ({
    method: 'POST',
    headers: { 'x-forwarded-for': '198.51.100.22' },
    body: {
      bizName: 'Warung Maju',
      whatsapp: '081299887766',
      bizType: 'F&B (Kafe / Resto / Warung / Booth)',
      pain: 'Bon kertas sering hilang saat jam ramai',
    },
  });

  const res1 = createMockRes();
  await handler(makeReq(), res1);
  assert.equal(res1.statusCode, 201);

  const res2 = createMockRes();
  await handler(makeReq(), res2);
  assert.equal(res2.statusCode, 201);

  const res3 = createMockRes();
  await handler(makeReq(), res3);
  assert.equal(res3.statusCode, 429);
  assert.ok(res3.headers.get('retry-after'));
});

test('n8n-lead-intake.json is valid JSON and maps bizName, bizType, pain, whatsapp, and UTM fields', async () => {
  const raw = await fs.readFile(path.join(__dirname, '../automation/n8n-lead-intake.json'), 'utf8');
  const workflow = JSON.parse(raw);
  const setNode = workflow.nodes.find((n) => n.id === 'set-normalize-lead');
  assert.ok(setNode);

  const assignments = setNode.parameters.assignments.assignments;
  const byName = Object.fromEntries(assignments.map((a) => [a.name, a.value]));

  assert.match(byName.full_name, /bizName/);
  assert.match(byName.company_name, /bizName/);
  assert.match(byName.segment_tier, /bizType/);
  assert.match(byName.primary_bottleneck, /pain/);
  assert.match(byName.whatsapp, /whatsapp/);
  assert.ok(byName.utm_source);
  assert.ok(byName.utm_campaign);
  assert.ok(byName.lead_status);

  const payload = buildN8nPayload(
    {
      full_name: 'Kopi Senja',
      biz_name: 'Kopi Senja',
      company_name: 'Kopi Senja',
      whatsapp: '6281234567890',
      biz_type: 'F&B',
      segment: 'F&B',
      pain: 'Rekap manual',
      primary_bottleneck: 'Rekap manual',
      status: 'new',
      source: 'bfn-web-umkm',
      utm_source: 'ig',
      utm_campaign: 'q1',
      utm_medium: 'social',
      referrer: 'https://instagram.com',
    },
    'BFN-TEST-1'
  );
  assert.equal(payload.lead_id, 'BFN-TEST-1');
  assert.equal(payload.status, 'new');
});
