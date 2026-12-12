/* ==========================================================================
   BFN Consulting — Bright UMKM & GenZ Experience
   ========================================================================== */

const BFN_CONFIG = {
  // Ganti nomor WhatsApp di bawah ini dengan nomor resmi BFN (format 628xxx tanpa +)
  whatsappNumber: '6281200000000',
  instagramUrl: 'https://instagram.com/bfnconsulting.id',
  n8nWebhookUrl: 'http://localhost:5678/webhook/dinamis-lead-intake',
};

const I18N = {
  id: {
    nav_pain: 'Masalah UMKM',
    nav_gastro: 'Gastro Cashier',
    nav_pricing: 'Paket Pilot',
    nav_portfolio: 'Karya Lain',
    nav_audit: 'Audit Gratis',
    nav_cta: 'Chat WhatsApp',
    hero_pill: 'Untuk Owner F&B & UMKM yang Capek Jadi Admin',
    hero_title: 'Stop jadi admin di bisnis sendiri.',
    hero_lead:
      'Bon kertas sering nyelip, orderan WA ketimpa, uang laci nggak pernah klop? BFN bantu rapikan kasir, dapur, dan rekap harian bisnismu biar jalan otomatis—tanpa jargon ribet.',
    hero_cta_wa: 'Daftar Pilot via WhatsApp',
    hero_cta_ig: 'Lihat Tips di @bfnconsulting.id',
    proof_1: 'Pilot 30 hari siap pakai',
    proof_2: 'WiFi mati, kasir tetap jalan',
    proof_3: 'Pantau omzet langsung dari HP',
    pain_kicker: 'KENAPA BANYAK UMKM STUCK?',
    pain_title: 'Bisnis makin ramai, tapi owner makin capek.',
    pain_sub:
      'Masalahnya bukan kurang kerja keras. Kamu cuma kejebak jadi "jembatan manusia" yang nyalin bon, chat, dan stok tiap malam.',
    pain1_t: 'Bon kertas hilang & uang laci selisih',
    pain1_d:
      'Jam ramai bikin nota ketumpuk atau basah. Pas tutup toko, hitungan catatan nggak pernah sama dengan uang masuk.',
    pain2_t: 'Chat orderan WA tenggelam',
    pain2_d:
      'Orderan masuk lewat WhatsApp pribadi, ketimpa chat supplier dan komplain. Salah kirim atau lupa catat jadi langganan.',
    pain3_t: 'Lembur cuma buat rekap Excel',
    pain3_d:
      'Waktu istirahat habis buat mindahin data penjualan ke spreadsheet. Mau buka cabang kedua? Keburu takut bocor duluan.',
    sol_kicker: 'SOLUSI UTAMA BFN',
    sol_title: 'Satu sistem kasir & otomasi yang langsung jalan di outletmu.',
    sol_sub:
      'Kami nggak cuma kasih link aplikasi lalu lepas tangan. Tim BFN bantu setup menu, dapur, sampai tim kasirmu lancar pakai.',
    price_kicker: 'MULAI TANPA RISIKO BESAR',
    price_title: 'Coba dulu 30 hari di outletmu, baru lanjut langganan.',
    price_sub: 'Harga transparan ramah UMKM. Nggak ada biaya tersembunyi.',
    audit_kicker: 'AUDIT CEPAT 1 MENIT',
    audit_title: 'Bingung mulai dari mana? Ceritakan kondisi usahamu.',
    audit_sub:
      'Isi form singkat ini—sistem kami akan merangkum rekomendasi paket yang paling pas, lalu kamu bisa langsung kirim hasilnya ke WhatsApp BFN.',
  },
  en: {
    nav_pain: 'SME Pain Points',
    nav_gastro: 'Gastro Cashier',
    nav_pricing: 'Pilot Plans',
    nav_portfolio: 'Other Work',
    nav_audit: 'Free Audit',
    nav_cta: 'Chat WhatsApp',
    hero_pill: 'Built for F&B & SME Owners Tired of Manual Admin',
    hero_title: 'Stop being the admin in your own business.',
    hero_lead:
      'Lost paper receipts, buried WhatsApp orders, and cash drawers that never match? BFN organizes your POS, kitchen, and daily recaps automatically—zero tech jargon.',
    hero_cta_wa: 'Join Pilot via WhatsApp',
    hero_cta_ig: 'Tips on @bfnconsulting.id',
    proof_1: '30-day ready-to-run pilot',
    proof_2: 'Works even when WiFi drops',
    proof_3: 'Track daily sales on your phone',
    pain_kicker: 'WHY DO GROWING SMES GET STUCK?',
    pain_title: 'Sales go up, yet the owner gets more exhausted.',
    pain_sub:
      'It is not a lack of hard work. You are trapped acting as human middleware—copying receipts, chats, and stock every night.',
    pain1_t: 'Lost paper receipts & cash mismatches',
    pain1_d:
      'Rush hour piles up paper notes. At closing time, manual records rarely match the cash drawer.',
    pain2_t: 'Buried WhatsApp order chats',
    pain2_d:
      'Customer orders arrive in personal WhatsApp, buried under supplier chats. Missed orders become routine.',
    pain3_t: 'Overtime just to update spreadsheets',
    pain3_d:
      'Your evenings go into copying sales numbers into Excel. Want to open a second branch? Too risky without clean data.',
    sol_kicker: 'BFN CORE SOLUTION',
    sol_title: 'One POS & automation system set up live for your outlet.',
    sol_sub:
      'We do not just hand you a login link and disappear. BFN sets up your menu, kitchen screen, and trains your cashiers.',
    price_kicker: 'START WITH LOW RISK',
    price_title: 'Try 30 days in your outlet before committing monthly.',
    price_sub: 'Transparent SME-friendly pricing. No hidden fees.',
    audit_kicker: '1-MINUTE QUICK AUDIT',
    audit_title: 'Not sure where to start? Tell us about your business.',
    audit_sub:
      'Fill out this short form and send the summary straight to BFN WhatsApp for a tailored recommendation.',
  },
};

function buildWhatsAppUrl(message) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${BFN_CONFIG.whatsappNumber}?text=${encoded}`;
}

function wireWhatsAppLinks() {
  document.querySelectorAll('[data-wa-link]').forEach((el) => {
    const msg = el.getAttribute('data-wa-msg') || 'Halo BFN! Saya ingin konsultasi sistem usaha.';
    el.setAttribute('href', buildWhatsAppUrl(msg));
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener noreferrer');
  });
}

function initLanguageToggle() {
  const toggle = document.getElementById('lang-toggle');
  if (!toggle) return;

  const setLang = (lang) => {
    const dict = I18N[lang] || I18N.id;
    document.documentElement.lang = lang;
    document.documentElement.setAttribute('data-lang', lang);

    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      if (dict[key]) node.textContent = dict[key];
    });

    toggle.querySelectorAll('[data-lang-opt]').forEach((opt) => {
      opt.classList.toggle('is-active', opt.getAttribute('data-lang-opt') === lang);
    });
  };

  toggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-lang') || 'id';
    setLang(current === 'id' ? 'en' : 'id');
  });
}

function initMobileDrawer() {
  const btn = document.getElementById('nav-toggle');
  const drawer = document.getElementById('mobile-drawer');
  if (!btn || !drawer) return;

  const setOpen = (open) => {
    drawer.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
  };

  btn.addEventListener('click', () => {
    setOpen(drawer.hidden);
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !drawer.hidden) setOpen(false);
  });
}

function initSolutionTabs() {
  const tabs = Array.from(document.querySelectorAll('.tab-btn'));
  const panels = Array.from(document.querySelectorAll('.tab-panel'));
  if (!tabs.length) return;

  const activate = (target) => {
    tabs.forEach((t) => {
      const active = t.getAttribute('data-tab') === target;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });
    panels.forEach((p) => {
      const active = p.getAttribute('data-panel') === target;
      p.classList.toggle('is-active', active);
      p.hidden = !active;
    });
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => activate(tab.getAttribute('data-tab')));
  });
}

function initAuditForm() {
  const form = document.getElementById('audit-form');
  const statusEl = document.getElementById('form-status');
  if (!form || !statusEl) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const bizName = String(data.get('biz_name') || '').trim();
    const whatsapp = String(data.get('whatsapp') || '').trim();
    const bizType = String(data.get('biz_type') || '').trim();
    const pain = String(data.get('pain') || '').trim();

    if (!bizName || !whatsapp || !pain) {
      statusEl.textContent = 'Mohon lengkapi nama usaha, nomor WA, dan kendala utama dulu ya.';
      return;
    }

    const summary =
      `Halo BFN! Saya mau cek sistem usaha:\n` +
      `• Nama/Usaha: ${bizName}\n` +
      `• WA: ${whatsapp}\n` +
      `• Jenis: ${bizType}\n` +
      `• Kendala: ${pain}`;

    // Kirim silent ke webhook n8n jika aktif di lokal (tidak memblokir redirect WA)
    try {
      fetch(BFN_CONFIG.n8nWebhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bizName, whatsapp, bizType, pain, source: 'bfn-web-umkm' }),
      }).catch(() => {});
    } catch (_) {
      // Abaikan jika webhook offline
    }

    statusEl.textContent = 'Membuka WhatsApp dengan ringkasan usahamu...';
    window.open(buildWhatsAppUrl(summary), '_blank', 'noopener,noreferrer');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  wireWhatsAppLinks();
  initLanguageToggle();
  initMobileDrawer();
  initSolutionTabs();
  initAuditForm();
});
