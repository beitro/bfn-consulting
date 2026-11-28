(function () {
  'use strict';

  const I18N = {
    id: {
      skip: 'Lompat ke konten utama',
      nav_steps: 'Langkah',
      nav_about: 'Profil',
      nav_portfolio: 'Portofolio',
      nav_arch: 'Arsitektur',
      nav_services: 'Layanan',
      nav_diag: 'Diagnostik',
      nav_book: 'Konsultasi',
      nav_cta: 'Jadwalkan Sesi',
      logo_replace: 'Ganti Logo',
      logo_reset: 'Reset BFN',
      about_title: 'Tentang BFN Corp.',
      about_lead: 'BFN Consulting adalah unit konsultansi dari BFN Corp (Beyond Frame NextGen Corp). Kami memetakan akar masalah operasional, merapikan alur kerja, lalu menerapkan otomasi yang benar-benar bisa dipakai dan dimiliki klien.',
      ab1_k: 'Entitas Induk',
      ab2_k: 'Fokus Kami',
      ab2_v: 'Efisiensi Operasi, Redesain SOP, dan Otomasi AI',
      ab3_k: 'Cara Kerja',
      ab3_v: 'Berjalan di server Anda sendiri, tanpa ketergantungan vendor',
      ab4_k: 'Untuk Siapa',
      ab4_v: 'Founder/eksekutif dan tim perusahaan yang ingin bergerak lebih cepat',
      port_title: 'Produk & sistem yang sudah kami bangun.',
      port_sub: 'Beberapa sistem operasional, aplikasi lintas platform, dan mesin AI yang aktif kami kembangkan.',
      p1_d: 'Kasir dan manajemen dapur F&B dengan pencatatan transaksi PostgreSQL yang rapi.',
      p2_d: 'Aplikasi Android untuk keuangan pasangan: transaksi bersama, budget bulanan, tagihan, dan catatan. Saat ini tersedia sebagai prerelease.',
      p3_d: 'Sistem orkestrasi 17 peran AI untuk riset, engineering, dan eksekusi operasional.',
      p4_d: 'Diagnostik kesiapan operasi 6 dimensi yang langsung terhubung ke alur intake n8n.',
      arch_title: 'Arsitektur di balik sistem yang kami bangun.',
      arch_sub: 'Modular, ringan dirawat, dan seluruh datanya tetap berada di infrastruktur Anda.',
      ar1_t: 'Interface & Intake',
      ar2_t: 'Orchestration & AI',
      ar3_t: 'Data & Sovereignty',
      ar_stack: 'Teknologi Inti',
      ar_sec: 'Batas Keamanan',
      hero_title: 'Rapikan alur kerja, percepat keputusan, dan biarkan sistem bekerja untuk tim Anda.',
      hero_lead: 'Kami mendampingi founder dan perusahaan yang ingin lepas dari kerja manual berulang. Mulai dari memetakan masalah sampai membangun otomasi yang sepenuhnya Anda pegang.',
      hero_cta1: 'Cek Skor Tim Anda',
      hero_cta2: 'Lihat Cara Kerjanya',
      fact1_k: 'Prinsip',
      fact1_v: 'Bereskan alur dulu, baru otomasi',
      fact2_k: 'Aset',
      fact2_v: 'Semua kode & SOP milik Anda',
      fact3_k: 'Privasi',
      fact3_v: 'Data terisolasi, patuh UU PDP',
      sim_bar: 'SIMULASI ILUSTRATIF // OPS',
      seg_org: 'Perusahaan',
      seg_ind: 'Personal / Founder',
      sim_k1: 'Kecepatan Keputusan (Contoh)',
      sim_k2: 'Waktu yang Kembali (Contoh)',
      comp1_k: 'Beli SaaS Saja',
      comp1_v: 'Nambah aplikasi di atas alur yang masih berantakan.',
      comp2_v: 'Rapikan alurnya dulu, baru pasang otomasi yang pas.',
      steps_title: 'Alur kerja kita, dari obrolan pertama sampai sistem jalan.',
      steps_sub: 'Jelas di setiap tahap, jadi Anda selalu tahu apa yang sedang dikerjakan dan hasilnya.',
      s1_t: 'Cek Skor (3 Menit)',
      s1_d: 'Jawab 6 pertanyaan singkat untuk lihat di mana waktu tim paling banyak habis.',
      s2_t: 'Ngobrol Fokus (20 Menit)',
      s2_d: 'Kita bahas konteks bisnis Anda, targetnya, dan langkah paling masuk akal.',
      s3_t: 'Audit Lapangan (7–14 Hari)',
      s3_d: 'Kami petakan proses yang macet dan susun rencana perbaikan 90 hari.',
      s4_t: 'Bangun & Otomasi (4–6 Mgg)',
      s4_d: 'SOP dirapikan, alat kerja disambungkan, dan agen AI diuji langsung di tim.',
      s5_t: 'Serah Terima Penuh',
      s5_d: 'Tim Anda kami latih sampai mandiri. Semua kode, akses, dan SOP jadi milik Anda.',
      tiers_title: 'Pilihan paket konsultasi.',
      tiers_sub: 'Mulai dari audit cepat hingga transformasi penuh tanpa ketergantungan vendor.',
      t1_b: 'Tier 1 · 7–14 Hari Kerja',
      t1_d: 'Audit proses untuk menemukan kebocoran biaya dan prioritas perbaikan.',
      t1_p: 'Mulai IDR 7,5 Jt',
      t1_ps: 'Individu / UMKM · Korporasi mulai IDR 25 Jt',
      t1_l1: 'Peta Proses & Bottleneck',
      t1_l2: 'Scorecard Efisiensi Biaya',
      t1_l3: 'Blueprint To-Be & Roadmap 90 Hari',
      t1_btn: 'Pilih Tier 1',
      t2_b: 'Tier 2 · 4–6 Minggu',
      t2_d: 'Perancangan ulang SOP, integrasi workflow, AI internal, dan serah terima penuh.',
      t2_p: 'Mulai IDR 25 Jt',
      t2_ps: 'Menengah · Korporasi mulai IDR 140 Jt',
      t2_l1: 'Redesain SOP & Alur Keputusan',
      t2_l2: 'Otomasi Workflow & API',
      t2_l3: 'Dashboard KPI & 14 Hari Hypercare',
      t2_btn: 'Pilih Tier 2',
      t3_b: 'Tier 3 · Retainer Bulanan',
      t3_d: 'Pendampingan berkala untuk menjaga kelincahan operasi saat ekspansi.',
      t3_p: 'Mulai IDR 12 Jt/bln',
      t3_ps: 'Maksimal 6 klien aktif',
      t3_l1: 'Review KPI Dwi-Mingguan',
      t3_l2: 'Ekspansi Otomasi & AI Baru',
      t3_l3: 'Akses Prioritas Penasihat Utama',
      t3_btn: 'Pilih Tier 3',
      diag_title: 'Diagnostik Kesiapan Operasi.',
      diag_sub: 'Jawab 6 indikator singkat untuk melihat skor, 2 hambatan utama, dan rekomendasi paket.',
      q1: '1. Otomasi Proses — Seberapa banyak tugas rutin berjalan otomatis?',
      q2: '2. Kecepatan Keputusan — Seberapa cepat persetujuan operasional selesai?',
      q3: '3. Kelincahan Tim — Seberapa cepat tim beradaptasi saat prioritas berubah?',
      q4: '4. Integrasi Alat — Apakah CRM, keuangan, dan alat kerja tersinkron?',
      q5: '5. Efisiensi Biaya — Seberapa jelas visibilitas biaya operasional Anda?',
      q6: '6. Ketahanan SOP — Jika staf kunci absen, apakah operasi tetap berjalan?',
      l_1: '1 · Manual', l_2: '2 · Minim', l_3: '3 · Parsial', l_4: '4 · Mayoritas', l_5: '5 · Penuh',
      d_1: '1 · Mingguan', d_2: '2 · Harian', d_3: '3 · 1–2 Hari', d_4: '4 · Hitungan Jam', d_5: '5 · Real-time',
      a_1: '1 · Kaku', a_2: '2 · Lambat', a_3: '3 · Cukup', a_4: '4 · Lincah', a_5: '5 · Dinamis',
      i_1: '1 · Terpisah', i_2: '2 · Ekspor CSV', i_3: '3 · Parsial', i_4: '4 · API Sinkron', i_5: '5 · Terpusat',
      c_1: '1 · Gelap', c_2: '2 · Kasar', c_3: '3 · Bulanan', c_4: '4 · Mingguan', c_5: '5 · Real-time',
      r_1: '1 · Berhenti', r_2: '2 · Terganggu', r_3: '3 · Dibantu', r_4: '4 · Ada SOP', r_5: '5 · Mandiri',
      diag_submit: 'Hitung Skor',
      diag_reset: 'Atur Ulang',
      diag_wait: 'Menunggu Input',
      diag_empty: 'Lengkapi 6 indikator untuk melihat skor kesiapan, 2 hambatan utama, dan rekomendasi paket.',
      diag_bn_title: 'Dua Hambatan Prioritas',
      diag_rec_label: 'REKOMENDASI LAYANAN',
      diag_rec_btn: 'Lanjut ke Konsultasi',
      book_title: 'Yuk, ngobrol 20 menit.',
      book_sub: 'Ceritakan singkat kendala tim Anda. Hasil diagnostik di atas otomatis ikut terkirim.',
      f_name: 'Nama Lengkap',
      f_org: 'Perusahaan / Peran',
      f_email: 'Email Kerja',
      f_wa: 'Nomor WhatsApp',
      f_entity: 'Kategori Klien',
      opt_badan: 'Badan Usaha (PT / CV / UMKM)',
      opt_orang: 'Individu / Founder',
      f_tier: 'Fokus Layanan',
      f_notes: 'Hambatan Utama Saat Ini',
      f_webhook: 'Integrasi Webhook n8n (Opsional)',
      f_submit: 'Kirim Brief',
      f_copy: 'Salin Brief',
      f_dl: 'Unduh .txt',
      log_title: 'RIWAYAT SESI',
      footer_note: '© 2026 Beyond Frame NextGen Corp · Kanal resmi dan alamat kontak belum dipublikasikan'
    },
    en: {
      skip: 'Skip to main content',
      nav_steps: 'Steps',
      nav_about: 'About',
      nav_portfolio: 'Portfolio',
      nav_arch: 'Architecture',
      nav_services: 'Services',
      nav_diag: 'Diagnostic',
      nav_book: 'Consult',
      nav_cta: 'Book Session',
      logo_replace: 'Replace Logo',
      logo_reset: 'Reset BFN',
      about_title: 'About BFN Corp.',
      about_lead: 'BFN Consulting is the consulting arm of BFN Corp (Beyond Frame NextGen Corp). We diagnose operational bottlenecks, redesign workflows, and implement automation that clients can use and own.',
      ab1_k: 'Parent Entity',
      ab2_k: 'What We Do',
      ab2_v: 'Operational Efficiency, SOP Redesign, and AI Automation',
      ab3_k: 'How It Runs',
      ab3_v: 'Deployed on your own infrastructure with zero vendor lock-in',
      ab4_k: 'Who It Is For',
      ab4_v: 'Founders, executives, and growing teams ready to move faster',
      port_title: 'Products & systems we have built.',
      port_sub: 'Real operational platforms, cross-platform apps, and AI orchestration tools in active use.',
      p1_d: 'F&B POS and kitchen operations backed by clean PostgreSQL transaction tracking.',
      p2_d: 'An Android app for couples to track shared transactions, monthly budgets, recurring bills, and notes. It is currently released as a prerelease.',
      p3_d: '17-role AI orchestration engine for research, engineering, and business execution.',
      p4_d: '6-dimension operational diagnostic wired directly into an automated n8n intake pipeline.',
      arch_title: 'The architecture behind what we build.',
      arch_sub: 'Modular, easy to maintain, and hosted where you stay in full control.',
      ar1_t: 'Interface & Intake',
      ar2_t: 'Orchestration & AI',
      ar3_t: 'Data & Sovereignty',
      ar_stack: 'Core Stack',
      ar_sec: 'Security Boundary',
      hero_title: 'Run a faster, leaner operation without micromanaging every step.',
      hero_lead: 'We work with founders and teams ready to drop repetitive manual work. From mapping bottlenecks to building automation you actually own.',
      hero_cta1: 'Check Your Score',
      hero_cta2: 'See How We Work',
      fact1_k: 'Principle',
      fact1_v: 'Fix the workflow before automating',
      fact2_k: 'Ownership',
      fact2_v: 'Code & SOPs stay yours',
      fact3_k: 'Privacy',
      fact3_v: 'Isolated data, PDP compliant',
      sim_bar: 'ILLUSTRATIVE SIM // OPS',
      seg_org: 'Company',
      seg_ind: 'Founder / Solo',
      sim_k1: 'Decision Speed (Sample)',
      sim_k2: 'Hours Reclaimed (Sample)',
      comp1_k: 'Buying SaaS Alone',
      comp1_v: 'Adds another tool on top of messy workflows.',
      comp2_v: 'Clean up the workflow first, then automate what matters.',
      steps_title: 'How we work together, from first chat to live system.',
      steps_sub: 'Clear milestones at every stage, so you always know what is shipping next.',
      s1_t: '3-Min Readiness Check',
      s1_d: 'Answer 6 quick questions to spot where your team loses time.',
      s2_t: '20-Min Focus Call',
      s2_d: 'We align on your context, goals, and the most practical next move.',
      s3_t: 'Field Audit (7–14 Days)',
      s3_d: 'We map stuck workflows and hand you a concrete 90-day action plan.',
      s4_t: 'Build & Automate (4–6 Wks)',
      s4_d: 'Streamline SOPs, connect your tools, and test AI agents with your team.',
      s5_t: 'Full Handover',
      s5_d: 'We train your team until self-sufficient. All code, access, and SOPs stay yours.',
      tiers_title: 'Consulting engagement tiers.',
      tiers_sub: 'Start with a rapid audit or move straight to full transformation with zero lock-in.',
      t1_b: 'Tier 1 · 7–14 Business Days',
      t1_d: 'Process audit to uncover cost leakage and high-ROI improvement priorities.',
      t1_p: 'From USD 500',
      t1_ps: 'Individuals / SMEs · Corporate from USD 1,800',
      t1_l1: 'Process & Bottleneck Map',
      t1_l2: 'Cost & Efficiency Scorecard',
      t1_l3: 'To-Be Blueprint & 90-Day Roadmap',
      t1_btn: 'Select Tier 1',
      t2_b: 'Tier 2 · 4–6 Weeks',
      t2_d: 'SOP redesign, workflow integration, internal AI agents, and full handover.',
      t2_p: 'From USD 1,800',
      t2_ps: 'Mid-market · Corporate from USD 10,000',
      t2_l1: 'SOP & Decision Flow Redesign',
      t2_l2: 'Workflow & API Automation',
      t2_l3: 'Live KPI Dashboard & 14-Day Hypercare',
      t2_btn: 'Select Tier 2',
      t3_b: 'Tier 3 · Monthly Retainer',
      t3_d: 'Ongoing strategic partnership to keep operations agile as you scale.',
      t3_p: 'From USD 800/mo',
      t3_ps: 'Capped at 6 active clients',
      t3_l1: 'Bi-Weekly KPI Reviews',
      t3_l2: 'New Workflow & AI Expansion',
      t3_l3: 'Priority Principal Advisor Access',
      t3_btn: 'Select Tier 3',
      diag_title: 'Operational Readiness Diagnostic.',
      diag_sub: 'Answer 6 indicators to see your score, top 2 bottlenecks, and recommended tier.',
      q1: '1. Process Automation — How much routine work runs without manual copy-paste?',
      q2: '2. Decision Speed — How fast are operational approvals completed?',
      q3: '3. Team Agility — How smoothly does the team adapt when priorities shift?',
      q4: '4. Tool Integration — Are CRM, finance, and ops tools synced?',
      q5: '5. Cost Efficiency — How clear is your unit-level operational cost visibility?',
      q6: '6. SOP Resilience — If a key person is away, do operations keep running?',
      l_1: '1 · Manual', l_2: '2 · Minimal', l_3: '3 · Partial', l_4: '4 · Mostly', l_5: '5 · Full',
      d_1: '1 · Weeks', d_2: '2 · Days', d_3: '3 · 1–2 Days', d_4: '4 · Hours', d_5: '5 · Real-time',
      a_1: '1 · Rigid', a_2: '2 · Slow', a_3: '3 · Moderate', a_4: '4 · Agile', a_5: '5 · Dynamic',
      i_1: '1 · Siloed', i_2: '2 · CSV Export', i_3: '3 · Partial', i_4: '4 · API Synced', i_5: '5 · Unified',
      c_1: '1 · Blind', c_2: '2 · Rough', c_3: '3 · Monthly', c_4: '4 · Weekly', c_5: '5 · Real-time',
      r_1: '1 · Halts', r_2: '2 · Disrupted', r_3: '3 · Assisted', r_4: '4 · SOP Ready', r_5: '5 · Resilient',
      diag_submit: 'Calculate Score',
      diag_reset: 'Reset',
      diag_wait: 'Awaiting Input',
      diag_empty: 'Complete all 6 indicators to view your readiness score, top 2 bottlenecks, and recommended tier.',
      diag_bn_title: 'Top 2 Bottlenecks',
      diag_rec_label: 'RECOMMENDED TIER',
      diag_rec_btn: 'Proceed to Booking',
      book_title: 'Let us talk for 20 minutes.',
      book_sub: 'Tell us briefly what is slowing your team down. Your diagnostic score attaches automatically.',
      f_name: 'Full Name',
      f_org: 'Company / Role',
      f_email: 'Work Email',
      f_wa: 'WhatsApp Number',
      f_entity: 'Client Category',
      opt_badan: 'Organization (Company / SME)',
      opt_orang: 'Individual / Founder',
      f_tier: 'Service Focus',
      f_notes: 'Main Operational Bottleneck',
      f_webhook: 'n8n Webhook Integration (Optional)',
      f_submit: 'Submit Brief',
      f_copy: 'Copy Brief',
      f_dl: 'Download .txt',
      log_title: 'SESSION HISTORY',
      footer_note: '© 2026 Beyond Frame NextGen Corp · Official contact details pending publication'
    }
  };

  const DIMENSIONS = [
    {
      key: 'q_automation',
      label: { id: 'Otomasi Proses', en: 'Process Automation' },
      short: { id: 'Otomasi', en: 'Auto' },
      bottleneck: {
        id: 'Tugas rutin masih mengandalkan salin-tempel manual.',
        en: 'Routine tasks still rely on manual copy-paste.'
      },
      action: {
        id: 'Otomasi alur kerja berulang.',
        en: 'Automate repetitive workflows.'
      }
    },
    {
      key: 'q_decision',
      label: { id: 'Kecepatan Keputusan', en: 'Decision Speed' },
      short: { id: 'Keputusan', en: 'Speed' },
      bottleneck: {
        id: 'Persetujuan berlapis memperlambat respons pasar.',
        en: 'Layered approvals slow down execution.'
      },
      action: {
        id: 'Terapkan eskalasi jelas dan dashboard harian.',
        en: 'Set clear escalation rules and live metrics.'
      }
    },
    {
      key: 'q_agility',
      label: { id: 'Kelincahan Tim', en: 'Team Agility' },
      short: { id: 'Kelincahan', en: 'Agility' },
      bottleneck: {
        id: 'Struktur kerja kaku saat prioritas berubah.',
        en: 'Rigid workflows struggle when priorities shift.'
      },
      action: {
        id: 'Redesain SOP berbasis peran.',
        en: 'Redesign role-based SOPs.'
      }
    },
    {
      key: 'q_integration',
      label: { id: 'Integrasi Alat', en: 'Tool Integration' },
      short: { id: 'Integrasi', en: 'Sync' },
      bottleneck: {
        id: 'Sistem terpisah menciptakan data ganda.',
        en: 'Disconnected tools create duplicate data.'
      },
      action: {
        id: 'Hubungkan sistem utama via API.',
        en: 'Connect core tools via API.'
      }
    },
    {
      key: 'q_cost',
      label: { id: 'Efisiensi Biaya', en: 'Cost Efficiency' },
      short: { id: 'Biaya', en: 'Cost' },
      bottleneck: {
        id: 'Kebocoran biaya operasional belum terpantau.',
        en: 'Operational cost leakage lacks visibility.'
      },
      action: {
        id: 'Audit biaya per unit dan konsolidasi alat.',
        en: 'Audit unit costs and consolidate tools.'
      }
    },
    {
      key: 'q_resilience',
      label: { id: 'Ketahanan SOP', en: 'SOP Resilience' },
      short: { id: 'Ketahanan', en: 'SOP' },
      bottleneck: {
        id: 'Operasi bergantung pada individu tertentu.',
        en: 'Operations depend heavily on key individuals.'
      },
      action: {
        id: 'Dokumentasikan SOP hidup untuk tim.',
        en: 'Document living SOPs for team handover.'
      }
    }
  ];

  const SIM_MODES = {
    badan: {
      id: {
        decision: '5 hari → 6 jam',
        decisionSub: 'Alur persetujuan ringkas',
        manual: '18 jam/mgg',
        manualSub: 'Dialihkan ke otomasi',
        input: 'ERP, WA & Sheet Terpisah',
        core: 'Audit + SOP Baru',
        output: 'Workflow + KPI Live'
      },
      en: {
        decision: '5 days → 6 hrs',
        decisionSub: 'Streamlined approvals',
        manual: '18 hrs/wk',
        manualSub: 'Shifted to automation',
        input: 'Siloed ERP, Chat & Sheets',
        core: 'Audit + New SOPs',
        output: 'Workflows + Live KPIs'
      }
    },
    orang: {
      id: {
        decision: 'Harian → Real-time',
        decisionSub: 'Delegasi terstruktur',
        manual: '14 jam/mgg',
        manualSub: 'Waktu kembali ke strategi',
        input: 'Inbox, Kalender & Catatan',
        core: 'Delegasi + Asisten AI',
        output: 'Operasi Ringkas'
      },
      en: {
        decision: 'Daily → Real-time',
        decisionSub: 'Structured delegation',
        manual: '14 hrs/wk',
        manualSub: 'Time returned to strategy',
        input: 'Inbox, Calendar & Notes',
        core: 'Delegation + AI Assistant',
        output: 'Lean Operations'
      }
    }
  };

  const TIER_LABELS = {
    'diagnostic-sprint': 'Tier 1 — Rapid Efficiency Diagnostic',
    'dynamic-transformation': 'Tier 2 — Dynamic Ops & Automation Sprint',
    'fractional-partner': 'Tier 3 — Fractional AI & Ops Partner'
  };

  const ARCH_LAYERS = {
    interface: {
      badge: 'LAYER 01 // INTERFACE & INTAKE',
      title: {
        id: 'Titik Masuk Klien & Diagnostik Cepat',
        en: 'Client Entry & Rapid Diagnostic'
      },
      desc: {
        id: 'Antarmuka web responsif (HTML/CSS/JS atau React/Expo) yang mengumpulkan metrik kesiapan operasi dan meneruskan brief terstruktur via webhook terenkripsi.',
        en: 'Responsive web/mobile interfaces (HTML/CSS/JS or React/Expo) capturing operational metrics and routing structured briefs via encrypted webhooks.'
      },
      stack: 'Web App, React Native / Expo, REST Webhook API',
      sec: {
        id: 'Validasi skema input, CORS terkontrol, & zero hardcoded secrets',
        en: 'Schema validation, controlled CORS, & zero hardcoded secrets'
      }
    },
    orchestration: {
      badge: 'LAYER 02 // ORCHESTRATION & AI',
      title: {
        id: 'Otomasi Workflow & Orkestrasi Multi-Agen',
        en: 'Workflow Automation & Multi-Agent Orchestration'
      },
      desc: {
        id: 'Menghubungkan CRM, keuangan, dan notifikasi melalui n8n serta merutekan tugas AI lewat 9Router & Hermes Prime dengan persetujuan manusia (HITL).',
        en: 'Connects CRM, finance, and alerts via n8n while routing AI tasks through 9Router & Hermes Prime with human-in-the-loop (HITL) gates.'
      },
      stack: 'n8n Self-Hosted, 9Router LLM Gateway, Hermes Prime',
      sec: {
        id: 'Idempotency key, retry/DLQ terukur, & tanpa pelatihan AI lintas klien',
        en: 'Idempotency keys, bounded retry/DLQ, & zero cross-client AI training'
      }
    },
    sovereignty: {
      badge: 'LAYER 03 // DATA & SOVEREIGNTY',
      title: {
        id: 'Isolasi Data & Kepemilikan Penuh Klien',
        en: 'Data Isolation & Full Client Sovereignty'
      },
      desc: {
        id: 'Seluruh database, skrip, dan dokumentasi SOP disimpan di infrastruktur serta repositori Git klien sesuai standar UU PDP.',
        en: 'All databases, automation scripts, and SOPs live inside client-owned infrastructure and Git repositories under strict privacy rules.'
      },
      stack: 'PostgreSQL, DuckDB, Docker, Client Git Repository',
      sec: {
        id: 'Single-tenant isolation, akses JIT ber-MFA, & kepatuhan UU No. 27/2022',
        en: 'Single-tenant isolation, MFA JIT access, & PDP Law compliance'
      }
    }
  };

  const state = {
    lang: 'id',
    simMode: 'badan',
    archLayer: 'interface',
    score: null,
    maturity: null,
    tier: 'diagnostic-sprint',
    entity: 'badan',
    values: [0, 0, 0, 0, 0, 0],
    bottlenecks: []
  };

  function applyLanguage(lang) {
    state.lang = lang;
    document.documentElement.lang = lang;
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll('.lang-btn').forEach((b) => {
      b.classList.toggle('is-active', b.getAttribute('data-lang') === lang);
    });
    renderSimulator();
    renderArchLayer();
    drawRadarSvg(state.values);
    if (state.score !== null) renderDiagnosticResult();
    updateBriefPreview();
  }

  function renderArchLayer() {
    const data = ARCH_LAYERS[state.archLayer];
    if (!data) return;
    const badge = document.getElementById('arch-badge');
    const heading = document.getElementById('arch-heading');
    const desc = document.getElementById('arch-desc');
    const stack = document.getElementById('arch-stack');
    const sec = document.getElementById('arch-sec');
    if (badge) badge.textContent = data.badge;
    if (heading) heading.textContent = data.title[state.lang];
    if (desc) desc.textContent = data.desc[state.lang];
    if (stack) stack.textContent = data.stack;
    if (sec) sec.textContent = data.sec[state.lang];
  }

  function initArchitectureTabs() {
    const btns = document.querySelectorAll('.arch-layer-btn');
    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.archLayer = btn.getAttribute('data-arch') || 'interface';
        btns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        renderArchLayer();
      });
    });
  }

  function initReplaceableLogo() {
    const input = document.getElementById('logo-upload-input');
    const resetBtn = document.getElementById('logo-reset-btn');
    const slots = document.querySelectorAll('[data-logo-slot]');
    const DEFAULT_SRC = 'assets/bfn-logo.png';

    function setLogoSrc(src) {
      slots.forEach((img) => {
        img.src = src;
      });
    }

    try {
      const saved = localStorage.getItem('bfn_custom_logo_v1');
      if (saved) setLogoSrc(saved);
    } catch {
      // Ignore storage errors
    }

    if (input) {
      input.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          const result = String(reader.result || '');
          if (!result) return;
          setLogoSrc(result);
          try {
            localStorage.setItem('bfn_custom_logo_v1', result);
          } catch {
            // Ignore quota errors
          }
        };
        reader.readAsDataURL(file);
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        setLogoSrc(DEFAULT_SRC);
        if (input) input.value = '';
        try {
          localStorage.removeItem('bfn_custom_logo_v1');
        } catch {
          // Ignore storage errors
        }
      });
    }
  }

  function initLanguageSwitcher() {
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const lang = btn.getAttribute('data-lang');
        if (lang && I18N[lang]) applyLanguage(lang);
      });
    });
  }

  function initHeroCanvas() {
    const canvas = document.getElementById('hero-field');
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let rafId = null;

    const nodes = Array.from({ length: 24 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00035,
      vy: (Math.random() - 0.5) * 0.00035
    }));

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function tick() {
      ctx.clearRect(0, 0, width, height);
      for (const n of nodes) {
        n.x = (n.x + n.vx + 1) % 1;
        n.y = (n.y + n.vy + 1) % 1;
      }
      ctx.strokeStyle = 'rgba(45, 212, 191, 0.14)';
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = (nodes[i].x - nodes[j].x) * width;
          const dy = (nodes[i].y - nodes[j].y) * height;
          const dist = Math.hypot(dx, dy);
          if (dist < 170) {
            ctx.globalAlpha = (1 - dist / 170) * 0.6;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x * width, nodes[i].y * height);
            ctx.lineTo(nodes[j].x * width, nodes[j].y * height);
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 0.65;
      ctx.fillStyle = '#2dd4bf';
      for (const n of nodes) {
        ctx.beginPath();
        ctx.arc(n.x * width, n.y * height, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
      rafId = requestAnimationFrame(tick);
    }

    resize();
    tick();
    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !rafId) {
        tick();
      }
    });
  }

  function initMobileMenu() {
    const toggle = document.getElementById('menu-toggle');
    const closeBtn = document.getElementById('menu-close');
    const drawer = document.getElementById('mobile-menu');
    if (!toggle || !drawer) return;

    function setOpen(open) {
      drawer.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    }

    toggle.addEventListener('click', () => setOpen(true));
    if (closeBtn) closeBtn.addEventListener('click', () => setOpen(false));
    drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !drawer.hidden) setOpen(false);
    });
  }

  function renderSimulator() {
    const data = SIM_MODES[state.simMode][state.lang];
    document.getElementById('sim-decision').textContent = data.decision;
    document.getElementById('sim-decision-sub').textContent = data.decisionSub;
    document.getElementById('sim-manual').textContent = data.manual;
    document.getElementById('sim-manual-sub').textContent = data.manualSub;
    document.getElementById('sim-input').textContent = data.input;
    document.getElementById('sim-core').textContent = data.core;
    document.getElementById('sim-output').textContent = data.output;
  }

  function initHeroSimulator() {
    const btns = document.querySelectorAll('[data-sim-mode]');
    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.simMode = btn.getAttribute('data-sim-mode') || 'badan';
        btns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        renderSimulator();
      });
    });
  }

  function initTierButtons() {
    const tierSelect = document.getElementById('book-tier');
    document.querySelectorAll('.tier-select-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tier = btn.getAttribute('data-tier');
        if (tierSelect && tier) {
          tierSelect.value = tier;
          updateBriefPreview();
        }
        document.getElementById('konsultasi').scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  function drawRadarSvg(values) {
    const svg = document.getElementById('radar-svg');
    if (!svg) return;
    const cx = 130;
    const cy = 110;
    const maxR = 72;
    const count = DIMENSIONS.length;

    const pt = (index, ratio) => {
      const angle = (Math.PI * 2 * index) / count - Math.PI / 2;
      return [cx + Math.cos(angle) * maxR * ratio, cy + Math.sin(angle) * maxR * ratio];
    };

    let rings = '';
    [0.25, 0.5, 0.75, 1].forEach((r) => {
      const coords = DIMENSIONS.map((_, i) => pt(i, r).join(',')).join(' ');
      rings += `<polygon points="${coords}" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>`;
    });

    let axes = '';
    let labels = '';
    DIMENSIONS.forEach((d, i) => {
      const [x, y] = pt(i, 1);
      axes += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>`;
      const [lx, ly] = pt(i, 1.24);
      labels += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" fill="#a3b3c9" font-size="9.5" font-family="JetBrains Mono, monospace" text-anchor="middle" dominant-baseline="middle">${d.short[state.lang]}</text>`;
    });

    const dataPoints = DIMENSIONS.map((_, i) => pt(i, (values[i] || 1) / 5).join(',')).join(' ');
    const shape = `<polygon points="${dataPoints}" fill="rgba(45, 212, 191, 0.22)" stroke="#2dd4bf" stroke-width="1.8"/>`;
    svg.innerHTML = rings + axes + shape + labels;
  }

  function renderDiagnosticResult() {
    const lang = state.lang;
    document.getElementById('res-score').textContent = String(state.score);
    const badge = document.getElementById('res-maturity');
    badge.textContent = state.maturity;
    badge.className = `maturity-badge is-${state.maturity.toLowerCase()}`;

    document.getElementById('res-summary').textContent =
      lang === 'en'
        ? `Your readiness index is ${state.maturity} (${state.score}/100).`
        : `Skor kesiapan operasi Anda berada pada level ${state.maturity} (${state.score}/100).`;

    const barsEl = document.getElementById('res-bars');
    barsEl.innerHTML = DIMENSIONS.map((d, idx) => {
      const val = state.values[idx];
      const pct = (val / 5) * 100;
      const warnClass = val <= 2 ? 'is-warn' : '';
      return `
        <div class="dim-bar-row">
          <span>${d.label[lang]}</span>
          <span class="mono-label">${val}/5</span>
          <div class="dim-bar-track"><div class="dim-bar-fill ${warnClass}" style="width:${pct}%"></div></div>
        </div>
      `;
    }).join('');

    const bnBox = document.getElementById('res-bottlenecks');
    const bnList = document.getElementById('res-bottleneck-list');
    bnList.innerHTML = state.bottlenecks
      .map((b) => `<li><strong>${b.label[lang]} (${b.val}/5):</strong> ${b.bottleneck[lang]} <em>${b.action[lang]}</em></li>`)
      .join('');
    bnBox.hidden = false;

    const recReasons = {
      'diagnostic-sprint': {
        id: 'Mulai dengan audit 7–14 hari untuk memetakan kebocoran proses.',
        en: 'Start with a 7–14 day audit to pinpoint process leakage.'
      },
      'dynamic-transformation': {
        id: 'Sprint 4–6 minggu untuk merapikan SOP dan mengintegrasikan alur kerja.',
        en: 'A 4–6 week sprint to streamline SOPs and integrate workflows.'
      },
      'fractional-partner': {
        id: 'Mitra Fractional untuk menjaga kelincahan dan ekspansi otomasi.',
        en: 'A fractional partner to sustain agility and scale automation.'
      }
    };

    document.getElementById('res-rec-title').textContent = TIER_LABELS[state.tier];
    document.getElementById('res-rec-reason').textContent = recReasons[state.tier][lang];
    document.getElementById('res-rec-box').hidden = false;
  }

  function initDiagnostic() {
    const form = document.getElementById('diagnostic-form');
    const resetBtn = document.getElementById('diag-reset');
    const progressText = document.getElementById('diag-progress-text');
    const progressFill = document.getElementById('diag-progress-fill');
    if (!form) return;

    function updateProgress() {
      let answered = 0;
      DIMENSIONS.forEach((d) => {
        if (form.querySelector(`input[name="${d.key}"]:checked`)) answered++;
      });
      progressText.textContent = `${answered}/6`;
      progressFill.style.width = `${(answered / 6) * 100}%`;
    }

    form.addEventListener('change', (e) => {
      if (e.target && e.target.name && e.target.name.startsWith('q_')) {
        const errEl = document.getElementById(`err-${e.target.name}`);
        if (errEl) errEl.hidden = true;
      }
      updateProgress();
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;
      const values = [];

      DIMENSIONS.forEach((d) => {
        const checked = form.querySelector(`input[name="${d.key}"]:checked`);
        const errEl = document.getElementById(`err-${d.key}`);
        if (!checked) {
          valid = false;
          if (errEl) {
            errEl.textContent = state.lang === 'en' ? `Select a score for ${d.label.en}.` : `Pilih skor untuk ${d.label.id}.`;
            errEl.hidden = false;
          }
        } else {
          if (errEl) errEl.hidden = true;
          values.push(Number(checked.value));
        }
      });

      if (!valid) return;

      const entityChecked = form.querySelector('input[name="entity_type"]:checked');
      const entity = entityChecked ? entityChecked.value : 'badan';
      const sum = values.reduce((acc, v) => acc + v, 0);
      const score = Math.round(((sum - 6) / 24) * 100);

      let maturity = 'Fragile';
      if (score >= 80) maturity = 'Dynamic';
      else if (score >= 60) maturity = 'Scaling';
      else if (score >= 35) maturity = 'Reactive';

      let tier = 'diagnostic-sprint';
      if (score >= 75) tier = 'fractional-partner';
      else if (score >= 40) tier = 'dynamic-transformation';

      state.score = score;
      state.maturity = maturity;
      state.tier = tier;
      state.entity = entity;
      state.values = values;
      state.bottlenecks = DIMENSIONS.map((d, idx) => ({ ...d, val: values[idx] })).sort((a, b) => a.val - b.val).slice(0, 2);

      drawRadarSvg(values);
      renderDiagnosticResult();

      const bookEntity = document.getElementById('book-entity');
      const bookTier = document.getElementById('book-tier');
      if (bookEntity) bookEntity.value = entity;
      if (bookTier) bookTier.value = tier;
      updateBriefPreview();
    });

    resetBtn.addEventListener('click', () => {
      form.reset();
      DIMENSIONS.forEach((d) => {
        const errEl = document.getElementById(`err-${d.key}`);
        if (errEl) errEl.hidden = true;
      });
      state.score = null;
      state.maturity = null;
      state.values = [0, 0, 0, 0, 0, 0];
      state.bottlenecks = [];
      updateProgress();
      document.getElementById('res-score').textContent = '--';
      const badge = document.getElementById('res-maturity');
      badge.textContent = I18N[state.lang].diag_wait;
      badge.className = 'maturity-badge';
      document.getElementById('res-summary').textContent = I18N[state.lang].diag_empty;
      document.getElementById('res-bars').innerHTML = '';
      document.getElementById('res-bottlenecks').hidden = true;
      document.getElementById('res-rec-box').hidden = true;
      drawRadarSvg(state.values);
      updateBriefPreview();
    });

    drawRadarSvg(state.values);
  }

  function buildBriefText() {
    const lang = state.lang;
    const name = (document.getElementById('book-name')?.value || '').trim() || '-';
    const org = (document.getElementById('book-org')?.value || '').trim() || '-';
    const email = (document.getElementById('book-email')?.value || '').trim() || '-';
    const wa = (document.getElementById('book-wa')?.value || '').trim() || '-';
    const entity = document.getElementById('book-entity')?.value || 'badan';
    const tier = document.getElementById('book-tier')?.value || 'diagnostic-sprint';
    const notes = (document.getElementById('book-notes')?.value || '').trim() || '-';

    const scoreLine =
      state.score !== null
        ? `${state.score}/100 (${state.maturity}) — ${state.bottlenecks.map((b) => b.label[lang]).join(', ')}`
        : lang === 'en' ? 'Not calculated' : 'Belum dihitung';

    return [
      'BFN CONSULTING // EXECUTIVE BRIEF',
      '===================================',
      `${lang === 'en' ? 'Client' : 'Klien'}    : ${name} (${org})`,
      `${lang === 'en' ? 'Category' : 'Kategori'}  : ${entity === 'orang' ? (lang === 'en' ? 'Individual' : 'Individu') : (lang === 'en' ? 'Organization' : 'Badan Usaha')}`,
      `${lang === 'en' ? 'Contact' : 'Kontak'}    : ${email} | ${wa}`,
      `${lang === 'en' ? 'Service' : 'Layanan'}   : ${TIER_LABELS[tier] || tier}`,
      `${lang === 'en' ? 'Score' : 'Skor'}      : ${scoreLine}`,
      `${lang === 'en' ? 'Notes' : 'Catatan'}   : ${notes}`
    ].join('\n');
  }

  function updateBriefPreview() {
    const pre = document.getElementById('brief-preview-text');
    const tag = document.getElementById('brief-score-tag');
    if (pre) pre.textContent = buildBriefText();
    if (tag) {
      tag.textContent = state.score !== null ? `${state.score}/100 (${state.maturity})` : 'Skor: -';
    }
  }

  function renderSessionLogs() {
    const wrap = document.getElementById('session-log-wrap');
    const list = document.getElementById('session-log-list');
    if (!wrap || !list) return;

    let logs = [];
    try {
      logs = JSON.parse(localStorage.getItem('dynamic_booking_logs_v1') || '[]');
    } catch {
      logs = [];
    }
    if (!logs.length) {
      wrap.hidden = true;
      return;
    }
    wrap.hidden = false;
    list.innerHTML = logs
      .slice(-4)
      .reverse()
      .map((item) => `<li><strong>${item.name}</strong> (${item.tier}) — ${item.time}</li>`)
      .join('');
  }

  function initBookingForm() {
    const form = document.getElementById('booking-form');
    const statusEl = document.getElementById('booking-status');
    const copyBtn = document.getElementById('copy-brief-btn');
    const dlBtn = document.getElementById('download-brief-btn');
    if (!form) return;

    form.addEventListener('input', updateBriefPreview);
    form.addEventListener('change', updateBriefPreview);

    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(buildBriefText());
        statusEl.textContent = state.lang === 'en' ? 'Brief copied to clipboard.' : 'Brief disalin ke clipboard.';
      } catch {
        statusEl.textContent = state.lang === 'en' ? 'Copy manually from preview.' : 'Salin manual dari kotak pratinjau.';
      }
    });

    dlBtn.addEventListener('click', () => {
      const blob = new Blob([buildBriefText()], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'dynamic-advisory-brief.txt';
      a.click();
      URL.revokeObjectURL(url);
      statusEl.textContent = state.lang === 'en' ? 'Downloaded dynamic-advisory-brief.txt.' : 'File dynamic-advisory-brief.txt diunduh.';
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('book-name');
      const org = document.getElementById('book-org');
      const email = document.getElementById('book-email');
      const wa = document.getElementById('book-wa');

      const checks = [
        [name, 'err-book-name', state.lang === 'en' ? 'Name is required.' : 'Nama wajib diisi.'],
        [org, 'err-book-org', state.lang === 'en' ? 'Company/role is required.' : 'Perusahaan/peran wajib diisi.'],
        [email, 'err-book-email', state.lang === 'en' ? 'Valid email is required.' : 'Email valid wajib diisi.'],
        [wa, 'err-book-wa', state.lang === 'en' ? 'WhatsApp is required.' : 'WhatsApp wajib diisi.']
      ];

      let valid = true;
      checks.forEach(([input, errId, msg]) => {
        const errEl = document.getElementById(errId);
        const val = (input.value || '').trim();
        const emailInvalid = input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
        if (!val || emailInvalid) {
          valid = false;
          errEl.textContent = msg;
          errEl.hidden = false;
        } else {
          errEl.hidden = true;
        }
      });

      if (!valid) return;

      const payload = {
        name: name.value.trim(),
        organization: org.value.trim(),
        email: email.value.trim(),
        whatsapp: wa.value.trim(),
        entity_type: document.getElementById('book-entity').value,
        recommended_tier: document.getElementById('book-tier').value,
        diagnostic_score: state.score,
        maturity: state.maturity,
        notes: document.getElementById('book-notes').value.trim()
      };

      const webhookUrl = (document.getElementById('webhook-url').value || '').trim();
      if (webhookUrl) {
        statusEl.textContent = state.lang === 'en' ? 'Sending to n8n webhook...' : 'Mengirim ke webhook n8n...';
        try {
          const controller = new AbortController();
          const timer = setTimeout(() => controller.abort(), 8000);
          const res = await fetch(webhookUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
            signal: controller.signal
          });
          clearTimeout(timer);
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          statusEl.textContent = state.lang === 'en' ? 'Sent to n8n and saved locally.' : 'Terkirim ke n8n dan tersimpan lokal.';
        } catch (err) {
          statusEl.textContent = `Webhook error (${err.message}); saved locally.`;
        }
      } else {
        statusEl.textContent = state.lang === 'en' ? 'Brief saved locally.' : 'Brief tersimpan secara lokal.';
      }

      try {
        const existing = JSON.parse(localStorage.getItem('dynamic_booking_logs_v1') || '[]');
        existing.push({
          name: payload.name,
          tier: TIER_LABELS[payload.recommended_tier] || payload.recommended_tier,
          time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
        });
        localStorage.setItem('dynamic_booking_logs_v1', JSON.stringify(existing));
        renderSessionLogs();
      } catch {
        // Ignore storage errors
      }
    });

    updateBriefPreview();
    renderSessionLogs();
  }

  document.addEventListener('DOMContentLoaded', () => {
    initHeroCanvas();
    initMobileMenu();
    initLanguageSwitcher();
    initReplaceableLogo();
    initHeroSimulator();
    initArchitectureTabs();
    initTierButtons();
    initDiagnostic();
    initBookingForm();
  });
})();
