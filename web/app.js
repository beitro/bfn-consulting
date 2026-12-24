/* ==========================================================================
   BFN Consulting — Bright UMKM & GenZ Experience
   ========================================================================== */

const BFN_CONFIG = {
  // Kosongkan untuk mengarahkan seluruh CTA ke Instagram resmi BFN (@bfn.consulting).
  // Isi format 628xxxxxxxxxx jika ingin mengaktifkan redirect WhatsApp langsung.
  whatsappNumber: '',
  instagramUrl: 'https://instagram.com/bfn.consulting',
  // Endpoint HTTPS relatif (Vercel Serverless / backend proxy) — tidak menembak localhost
  leadsApiUrl: '/api/leads',
};

const I18N = {
  id: {
    nav_pain: 'Masalah UMKM',
    nav_gastro: 'Gastro Cashier',
    nav_pricing: 'Paket Pilot',
    nav_portfolio: 'Karya Lain',
    nav_audit: 'Audit Gratis',
    nav_cta: 'DM Instagram',
    drawer_cta_wa: 'DM Instagram @bfn.consulting',
    hero_pill: 'Untuk Owner F&amp;B &amp; UMKM yang Capek Jadi Admin',
    hero_title: 'Stop jadi admin di bisnis sendiri.',
    hero_lead:
      'Bon kertas sering nyelip, orderan WA ketimpa, uang laci nggak pernah klop? BFN bantu rapikan kasir, dapur, dan rekap harian bisnismu biar jalan otomatis—tanpa jargon ribet.',
    hero_cta_wa: 'Daftar Pilot via Instagram',
    hero_cta_ig: 'Lihat Tips di @bfn.consulting',
    proof_1: 'Pilot 30 hari siap pakai',
    proof_2: 'WiFi mati, kasir tetap jalan',
    proof_3: 'Pantau omzet langsung dari HP',
    hero_bot_note: 'Rekap jam 15:00 aman. Laci &amp; QRIS klop 100%, selisih Rp 0.',
    pain_kicker: 'KENAPA BANYAK UMKM STUCK?',
    pain_title: 'Bisnis makin ramai, tapi owner makin capek.',
    pain_sub:
      'Masalahnya bukan kurang kerja keras. Kamu cuma kejebak jadi "jembatan manusia" yang nyalin bon, chat, dan stok tiap malam.',
    pain1_t: 'Bon kertas hilang &amp; uang laci selisih',
    pain1_d:
      'Jam ramai bikin nota ketumpuk atau basah. Pas tutup toko, hitungan catatan nggak pernah sama dengan uang masuk.',
    pain2_t: 'Chat orderan WA tenggelam',
    pain2_d:
      'Orderan masuk lewat WhatsApp pribadi, ketimpa chat supplier dan komplain. Salah kirim atau lupa catat jadi langganan.',
    pain3_t: 'Lembur cuma buat rekap Excel',
    pain3_d:
      'Waktu istirahat habis buat mindahin data penjualan ke spreadsheet. Mau buka cabang kedua? Keburu takut bocor duluan.',
    sol_kicker: 'SOLUSI UTAMA BFN',
    sol_title: 'Satu sistem kasir &amp; otomasi yang langsung jalan di outletmu.',
    sol_sub:
      'Kami nggak cuma kasih link aplikasi lalu lepas tangan. Tim BFN bantu setup menu, dapur, sampai tim kasirmu lancar pakai.',
    prod_fobe_badge: 'F&amp;B · Live v1.1.1',
    prod_fobe_title: 'FoBe — Gastro Cashier',
    prod_fobe_desc:
      'Khusus kafe, resto, warung, dan booth minuman. Kasir offline-first, layar dapur (KDS) real-time, stok resep (BOM/FEFO), dan laporan otomatis ke Telegram <code>@Gastro_ceobot</code>.',
    prod_fobe_guide:
      '<strong>Panduan Pratinjau Demo:</strong> Buka mode pratinjau terkunci FoBe untuk melihat tampilan kasir, denah meja, dan layar dapur langsung dari browser tanpa perlu install aplikasi.',
    prod_fobe_demo: 'Coba Demo FoBe (RestoPro) →',
    prod_see_pkg: 'Lihat Paket',
    prod_pos_badge: 'Ritel &amp; Jasa · Live v1.0.1',
    prod_pos_title: 'Portal POS',
    prod_pos_desc:
      'Khusus toko ritel, jasa, dan usaha multi-produk non-dapur. Katalog SKU cepat, manajemen stok barang, cetak struk rapi, dan rekap shift kasir harian.',
    prod_pos_guide:
      '<strong>Panduan Coba Cepat:</strong> Buka demo Portal POS, coba tambah item ke keranjang kasir, cek ringkasan pembayaran, dan lihat laporan shift.',
    prod_pos_demo: 'Coba Demo Portal POS →',
    prod_consult: 'Konsultasi Setup',
    tab_pos: '1. Kasir &amp; Dapur (FoBe)',
    tab_stock: '2. Stok &amp; Laporan Owner',
    tab_auto: '3. Paket Otomasi UMKM',
    p1_chip: 'Ujung Tombak F&amp;B',
    p1_title: 'Kasir cepat, dapur nggak teriak-teriak lagi.',
    p1_desc:
      'Dirancang buat kafe, warung, resto, dan booth minuman. Kasir cukup login pakai PIN 4-digit, pesanan langsung muncul di layar dapur (KDS) secara real-time.',
    p1_li1: '<strong>Offline-First:</strong> Internet putus? Transaksi tetap masuk antrean lokal dan sinkron otomatis saat online.',
    p1_li2: '<strong>KDS Dapur Real-Time:</strong> Kurangi salah masak dan bon kertas basah di area dapur.',
    p1_li3: '<strong>Bisa di Tablet / HP:</strong> Nggak perlu beli mesin kasir mahal jutaan rupiah.',
    p1_stat_l: 'Target Kecepatan Kasir',
    p1_stat_v: '&lt; 10 Detik',
    p1_stat_d: 'Dari pilih menu sampai cetak struk atau QRIS—aman pas jam makan siang lagi penuh.',
    p2_chip: 'Anti-Bocor',
    p2_title: 'Pantau omzet &amp; stok bahan langsung dari Telegram.',
    p2_desc:
      'Nggak perlu nunggu admin kirim file Excel tengah malam. Setiap penjualan otomatis memotong stok resep (BOM) dan rekapnya dikirim ke HP owner.',
    p2_li1: '<strong>Notifikasi @Gastro_ceobot:</strong> Cek omzet harian, menu terlaris, dan alert stok menipis via Telegram.',
    p2_li2: '<strong>Akuntansi Stok Rapi:</strong> Lacak pemakaian bahan baku (FEFO) biar bahan nggak gampang terbuang.',
    p2_li3: '<strong>Audit Shift Jelas:</strong> Setiap uang masuk tunai maupun QRIS tercatat per shift kasir.',
    p2_stat_l: 'Transparansi Owner',
    p2_stat_v: 'Real-Time',
    p2_stat_d: 'Bisa tinggal outlet dengan tenang karena laporan masuk otomatis ke HP kamu.',
    p3_chip: 'Fixed-Scope Kit',
    p3_title: 'Rapikan chat WA, form order, dan rekap spreadsheet otomatis.',
    p3_desc:
      'Untuk UMKM non-F&amp;B atau bisnis yang butuh alur admin otomatis, kami pasang sistem siap pakai (WhatsApp/Form → Google Sheets → Notifikasi Tim) dengan harga &amp; ruang lingkup terkunci.',
    p3_li1: '<strong>Tanpa Biaya Bulanan Mahal:</strong> Berjalan di Google Workspace &amp; workflow otomasi ringan.',
    p3_li2: '<strong>Scope Jelas &amp; Cepat:</strong> Pengerjaan terstruktur 1–2 minggu, bukan proyek molor tanpa ujung.',
    p3_li3: '<strong>Dokumentasi Sederhana:</strong> Tim kamu diajari cara pakainya sampai mandiri.',
    p3_stat_l: 'Paket Custom Terkunci',
    p3_stat_d: 'Sudah termasuk setup workflow, uji coba bareng tim, dan maksimal 2x revisi.',
    price_kicker: 'MULAI TANPA RISIKO BESAR',
    price_title: 'Coba dulu 30 hari di outletmu, baru lanjut langganan.',
    price_sub: 'Harga transparan ramah UMKM. Nggak ada biaya tersembunyi.',
    pkg1_badge: 'HARGA PROMO PILOT · BULAN 1',
    pkg1_title: 'Pilot 30 Hari Gastro Cashier',
    pkg1_desc: 'Cocok buat resto, kafe, atau booth yang mau langsung rapikan kasir &amp; dapur bulan ini.',
    pkg1_unit: '/ 30 hari pertama (Harga Promo + Setup Lengkap)',
    pkg1_li1: 'Setup menu, kategori, dan PIN kasir sampai siap jualan',
    pkg1_li2: 'Aktifkan Kasir Offline-First + Layar Dapur (KDS)',
    pkg1_li3: 'Integrasi laporan owner via Telegram <code>@Gastro_ceobot</code>',
    pkg1_li4: 'Pendampingan operasional selama 30 hari pilot',
    pkg1_cta: 'Ambil Pilot Rp399rb via IG',
    pkg2_badge: 'PRO · HARGA PROMO EARLY ADOPTER',
    pkg2_title: 'Langganan Pro Gastro Cashier',
    pkg2_desc: 'Setelah 30 hari pilot cocok dan tim lancar pakai, cukup bayar biaya langganan bulanan ringan.',
    pkg2_unit: '/ bulan / outlet (Harga Promo Rutin mulai Bulan ke-2)',
    pkg2_li1: 'Akses penuh POS, KDS Dapur, dan Stok Resep (BOM)',
    pkg2_li2: 'Backup data harian otomatis &amp; monitoring sistem',
    pkg2_li3: 'Update fitur berkala tanpa biaya tambahan',
    pkg2_li4: 'Bisa berhenti kapan saja, data tetap milikmu',
    pkg2_cta: 'Cek Kesiapan Outlet Dulu',
    pkg3_badge: 'CUSTOM TERKUNCI',
    pkg3_title: 'Kit Otomasi / Portal POS',
    pkg3_desc: 'Butuh Portal POS ritel, integrasi WA, atau rekap Google Sheets otomatis dengan scope jelas?',
    pkg3_unit: '/ proyek (sekali bayar, maks 2x revisi)',
    pkg3_li1: 'Audit alur kerja &amp; pemetaan titik bocor admin',
    pkg3_li2: 'Implementasi Portal POS / n8n / Google Workspace',
    pkg3_li3: 'Panduan pemakaian sederhana untuk tim operasional',
    pkg3_li4: 'Tanpa kontrak vendor lock-in yang mengikat',
    pkg3_cta: 'Diskusi Kebutuhan di Instagram',
    tbl_col_tier: 'Paket FoBe (v1.1.1)',
    tbl_col_fitur: 'Fokus Fitur',
    tbl_col_status: 'Status Live',
    tbl_col_harga: 'Biaya',
    tbl_free_fitur: 'Kasir dasar 1 outlet untuk uji coba mandiri',
    tbl_mid_fitur: 'Multi-kasir &amp; manajemen stok bahan harian',
    tbl_pro_fitur: 'Full POS + KDS Dapur + BOM/FEFO + @Gastro_ceobot',
    tbl_pilot_fitur: 'Paket Pro + setup menu/PIN &amp; pendampingan 30 hari',
    tbl_live: 'Aktif di Prod',
    tbl_preview: 'Preview / Rollout',
    tbl_ready: 'Siap Daftar',
    tbl_promo_tag: 'Harga Promo',
    tbl_promo_pilot_tag: 'Promo Bulan 1',
    faq1_q: 'Kalau WiFi outlet lagi mati, apakah kasir FoBe masih bisa dipakai?',
    faq1_a: 'Bisa. FoBe (Gastro Cashier) memakai arsitektur offline-first sehingga transaksi tetap tersimpan aman di perangkat dan otomatis sinkron begitu internet kembali.',
    faq2_q: 'Apa bedanya FoBe (Gastro Cashier) dan Portal POS?',
    faq2_a: 'FoBe dirancang khusus untuk bisnis F&amp;B yang butuh layar dapur (KDS) dan stok resep (BOM), sedangkan Portal POS cocok untuk toko ritel, jasa, dan katalog SKU umum.',
    faq3_q: 'Apakah wajib beli mesin kasir khusus?',
    faq3_a: 'Tidak wajib. Kedua sistem berjalan langsung lewat browser di tablet Android, iPad, laptop, maupun HP yang sudah ada di outletmu.',
    port_kicker: 'KARYA &amp; PORTOFOLIO LAIN',
    port_title: 'DuaSaku — Aplikasi Keuangan Pasangan (Android)',
    port_desc:
      'Selain sistem UMKM, tim BFN juga merancang <strong>DuaSaku</strong>: aplikasi pencatat keuangan bersama untuk pasangan (anggaran, tagihan rutin, dan scan struk). Saat ini berstatus <em>prerelease showcase</em> sebagai bukti standar kualitas desain &amp; rekayasa produk mobile kami.',
    port_cta_apk: 'Download Demo APK (Android · ~73MB)',
    port_apk_note: 'Catatan: Build prerelease Android (<code>apk-12</code>). Aktifkan izin instalasi APK di perangkat Android saat mencoba.',
    port_cta_ig: 'Ikuti Update di @bfn.consulting',
    port_cta_fobe: 'Lihat Demo FoBe (RestoPro) →',
    port_cta_pos: 'Lihat Demo Portal POS →',
    port_lab_sub: 'Dibangun untuk praktis, bukan cuma keren di slide.',
    tenant1_desc: 'Tenant demo lengkap FoBe dengan layar dapur (KDS), multi-meja, dan rekap harian otomatis.',
    tenant2_desc: 'Implementasi tenant F&amp;B aktif di lingkungan produksi untuk pencatatan order cepat.',
    tenant3_desc: 'Sistem kasir ritel &amp; jasa aktif untuk katalog SKU, cetak struk, dan kontrol shift kasir.',
    audit_kicker: 'AUDIT CEPAT 1 MENIT',
    audit_title: 'Bingung mulai dari mana? Ceritakan kondisi usahamu.',
    audit_sub:
      'Isi form singkat ini—data usahamu langsung tercatat untuk tim BFN, lalu kamu bisa lanjut DM ke Instagram @bfn.consulting.',
    chan_wa_t: 'DM Instagram Resmi BFN',
    chan_wa_d: 'Respon cepat di jam kerja · @bfn.consulting',
    chan_ig_t: 'Instagram @bfn.consulting',
    chan_ig_d: 'Tips harian AI &amp; otomasi praktis untuk UMKM',
    form_name_l: 'Nama Kamu / Nama Usaha',
    form_wa_l: 'Nomor WhatsApp Aktif',
    form_type_l: 'Jenis Usaha',
    form_pain_l: 'Masalah Paling Bikin Pusing Sekarang',
    form_submit: 'Kirim &amp; Lanjut ke Instagram',
    form_hint: 'Gratis cek kecocokan. Tanpa spam.',
    legal_priv_t: 'Privacy Policy',
    legal_priv_d:
      'Data yang Anda kirim melalui formulir audit (nama/usaha, nomor WhatsApp, jenis usaha, kendala, serta parameter UTM) hanya digunakan tim BFN Consulting untuk menindaklanjuti konsultasi dan setup sistem Anda. Kami tidak menjual atau membagikan data Anda ke pihak ketiga di luar kebutuhan operasional layanan.',
    legal_terms_t: 'Terms &amp; Conditions',
    legal_terms_d:
      'Paket Pilot 30 Hari berlaku untuk 1 outlet dengan pendampingan setup awal sesuai ruang lingkup yang disepakati. Langganan bulanan dapat dihentikan kapan saja sebelum periode berikutnya tanpa penalti, dan data transaksi tetap menjadi milik pemilik usaha.',
    footer_contact: 'Kontak Resmi: hello@bfnconsulting.id · Jam Kerja Senin–Sabtu 09.00–17.00 WIB',
  },
  en: {
    nav_pain: 'SME Pain Points',
    nav_gastro: 'Gastro Cashier',
    nav_pricing: 'Pilot Plans',
    nav_portfolio: 'Other Work',
    nav_audit: 'Free Audit',
    nav_cta: 'DM Instagram',
    drawer_cta_wa: 'DM @bfn.consulting',
    hero_pill: 'Built for F&amp;B &amp; SME Owners Tired of Manual Admin',
    hero_title: 'Stop being the admin in your own business.',
    hero_lead:
      'Lost paper receipts, buried WhatsApp orders, and cash drawers that never match? BFN organizes your POS, kitchen, and daily recaps automatically—zero tech jargon.',
    hero_cta_wa: 'Join Pilot via Instagram',
    hero_cta_ig: 'Tips on @bfn.consulting',
    proof_1: '30-day ready-to-run pilot',
    proof_2: 'Works even when WiFi drops',
    proof_3: 'Track daily sales on your phone',
    hero_bot_note: '15:00 recap clear. Drawer &amp; QRIS match 100%, Rp 0 variance.',
    pain_kicker: 'WHY DO GROWING SMES GET STUCK?',
    pain_title: 'Sales go up, yet the owner gets more exhausted.',
    pain_sub:
      'It is not a lack of hard work. You are trapped acting as human middleware—copying receipts, chats, and stock every night.',
    pain1_t: 'Lost paper receipts &amp; cash mismatches',
    pain1_d:
      'Rush hour piles up paper notes. At closing time, manual records rarely match the cash drawer.',
    pain2_t: 'Buried WhatsApp order chats',
    pain2_d:
      'Customer orders arrive in personal WhatsApp, buried under supplier chats. Missed orders become routine.',
    pain3_t: 'Overtime just to update spreadsheets',
    pain3_d:
      'Your evenings go into copying sales numbers into Excel. Want to open a second branch? Too risky without clean data.',
    sol_kicker: 'BFN CORE SOLUTION',
    sol_title: 'One POS &amp; automation system set up live for your outlet.',
    sol_sub:
      'We do not just hand you a login link and disappear. BFN sets up your menu, kitchen screen, and trains your cashiers.',
    prod_fobe_badge: 'F&amp;B · Live v1.1.1',
    prod_fobe_title: 'FoBe — Gastro Cashier',
    prod_fobe_desc:
      'Built for cafes, restaurants, and beverage booths. Offline-first POS, real-time Kitchen Display (KDS), recipe stock (BOM/FEFO), and automated Telegram reports via <code>@Gastro_ceobot</code>.',
    prod_fobe_guide:
      '<strong>Demo Preview Guide:</strong> Open FoBe\'s locked preview mode to inspect the cashier, floor plan, and kitchen display layout directly in your browser without installing anything.',
    prod_fobe_demo: 'Try FoBe Demo (RestoPro) →',
    prod_see_pkg: 'View Plans',
    prod_pos_badge: 'Retail &amp; Services · Live v1.0.1',
    prod_pos_title: 'Portal POS',
    prod_pos_desc:
      'Built for retail stores, service desks, and non-kitchen businesses. Fast SKU catalog, inventory tracking, clean thermal receipts, and daily shift summaries.',
    prod_pos_guide:
      '<strong>Quick Try Guide:</strong> Open Portal POS demo, add items to the cart, test checkout, and inspect the cashier shift report.',
    prod_pos_demo: 'Try Portal POS Demo →',
    prod_consult: 'Book Setup Call',
    tab_pos: '1. Cashier &amp; Kitchen (FoBe)',
    tab_stock: '2. Stock &amp; Owner Reports',
    tab_auto: '3. SME Automation Kit',
    p1_chip: 'F&amp;B Frontline',
    p1_title: 'Fast checkout, zero shouting across the kitchen.',
    p1_desc:
      'Designed for cafes, warungs, restaurants, and drink booths. Cashiers sign in with a 4-digit PIN and orders appear on the Kitchen Display (KDS) in real time.',
    p1_li1: '<strong>Offline-First:</strong> Internet drops? Orders stay queued locally and sync automatically once back online.',
    p1_li2: '<strong>Real-Time Kitchen KDS:</strong> Eliminate lost paper tickets and misread orders in the kitchen.',
    p1_li3: '<strong>Runs on Tablet / Phone:</strong> No need to buy expensive proprietary POS hardware.',
    p1_stat_l: 'Target Checkout Speed',
    p1_stat_v: '&lt; 10 Seconds',
    p1_stat_d: 'From menu selection to receipt or QRIS—built to hold up during peak lunch rush.',
    p2_chip: 'Leak-Proof',
    p2_title: 'Monitor daily revenue &amp; ingredients right from Telegram.',
    p2_desc:
      'Stop waiting for midnight Excel recaps. Every sale deducts recipe ingredients (BOM) automatically and sends summaries to the owner.',
    p2_li1: '<strong>@Gastro_ceobot Alerts:</strong> Check daily sales, top sellers, and low-stock warnings on Telegram.',
    p2_li2: '<strong>Clean Ingredient Accounting:</strong> Track raw material usage (FEFO) to reduce kitchen waste.',
    p2_li3: '<strong>Clear Shift Audits:</strong> Every cash and QRIS payment is logged per cashier shift.',
    p2_stat_l: 'Owner Visibility',
    p2_stat_v: 'Real-Time',
    p2_stat_d: 'Step away from the outlet with peace of mind as live reports arrive on your phone.',
    p3_chip: 'Fixed-Scope Kit',
    p3_title: 'Automate WhatsApp orders, forms, and spreadsheet recaps.',
    p3_desc:
      'For non-F&amp;B SMEs needing clean admin workflows, we deploy a ready-to-use pipeline (WhatsApp/Form → Google Sheets → Team Alerts) with locked scope and pricing.',
    p3_li1: '<strong>Low Monthly Overhead:</strong> Runs on Google Workspace &amp; lightweight automation workflows.',
    p3_li2: '<strong>Clear 1–2 Week Delivery:</strong> Structured rollout instead of endless open-ended projects.',
    p3_li3: '<strong>Simple Handover Docs:</strong> Your team is trained until they can run it independently.',
    p3_stat_l: 'Fixed-Scope Package',
    p3_stat_d: 'Includes workflow setup, team testing, and up to 2 revision rounds.',
    price_kicker: 'START WITH LOW RISK',
    price_title: 'Try 30 days in your outlet before committing monthly.',
    price_sub: 'Transparent SME-friendly pricing. No hidden fees.',
    pkg1_badge: 'PILOT PROMO · MONTH 1',
    pkg1_title: '30-Day Gastro Cashier Pilot',
    pkg1_desc: 'Ideal for restaurants, cafes, or booths ready to organize cashier and kitchen ops this month.',
    pkg1_unit: '/ first 30 days (Promo Price + Full Setup)',
    pkg1_li1: 'Full menu, category, and cashier PIN setup ready to sell',
    pkg1_li2: 'Offline-First POS + Kitchen Display (KDS) activation',
    pkg1_li3: 'Owner Telegram reporting via <code>@Gastro_ceobot</code>',
    pkg1_li4: 'Hands-on operational support throughout the 30-day pilot',
    pkg1_cta: 'Start Rp399k Pilot via IG',
    pkg2_badge: 'PRO · EARLY ADOPTER PROMO',
    pkg2_title: 'Gastro Cashier Pro Plan',
    pkg2_desc: 'Once the 30-day pilot fits your team, continue on a simple, predictable monthly subscription.',
    pkg2_unit: '/ month / outlet (Promo Monthly Rate from Month 2)',
    pkg2_li1: 'Full access to POS, Kitchen KDS, and Recipe Stock (BOM)',
    pkg2_li2: 'Automated daily backups &amp; system monitoring',
    pkg2_li3: 'Regular feature updates at no extra cost',
    pkg2_li4: 'Cancel anytime; your business data stays yours',
    pkg2_cta: 'Check Outlet Readiness First',
    pkg3_badge: 'FIXED-SCOPE CUSTOM',
    pkg3_title: 'Automation Kit / Portal POS',
    pkg3_desc: 'Need Portal POS for retail, WhatsApp integration, or automated Google Sheets recaps with fixed scope?',
    pkg3_unit: '/ project (one-time, up to 2 revisions)',
    pkg3_li1: 'Workflow audit &amp; admin bottleneck mapping',
    pkg3_li2: 'Portal POS / n8n / Google Workspace implementation',
    pkg3_li3: 'Plain-language guide for your operational team',
    pkg3_li4: 'Zero restrictive vendor lock-in contracts',
    pkg3_cta: 'Discuss Scope on Instagram',
    tbl_col_tier: 'FoBe Plan (v1.1.1)',
    tbl_col_fitur: 'Key Focus',
    tbl_col_status: 'Live Status',
    tbl_col_harga: 'Price',
    tbl_free_fitur: 'Core POS for 1 outlet (self-serve trial)',
    tbl_mid_fitur: 'Multi-cashier &amp; daily ingredient stock control',
    tbl_pro_fitur: 'Full POS + Kitchen KDS + BOM/FEFO + @Gastro_ceobot',
    tbl_pilot_fitur: 'Pro Plan + menu/PIN setup &amp; 30-day onboarding',
    tbl_live: 'Live in Prod',
    tbl_preview: 'Preview / Rollout',
    tbl_ready: 'Open Now',
    tbl_promo_tag: 'Promo Price',
    tbl_promo_pilot_tag: 'Month 1 Promo',
    faq1_q: 'If outlet WiFi goes down, does FoBe POS still work?',
    faq1_a: 'Yes. FoBe (Gastro Cashier) uses an offline-first architecture so transactions save safely on the device and sync automatically when internet returns.',
    faq2_q: 'What is the difference between FoBe (Gastro Cashier) and Portal POS?',
    faq2_a: 'FoBe is purpose-built for F&amp;B with Kitchen Display (KDS) and recipe BOM stock, while Portal POS fits retail stores, service businesses, and general SKU catalogs.',
    faq3_q: 'Do I have to buy dedicated POS hardware?',
    faq3_a: 'No. Both systems run in a browser on Android tablets, iPads, laptops, or phones you already own.',
    port_kicker: 'OTHER WORK &amp; PORTFOLIO',
    port_title: 'DuaSaku — Couples Finance App (Android)',
    port_desc:
      'Beyond SME systems, BFN built <strong>DuaSaku</strong>: a shared budgeting, recurring bills, and receipt-scanning app for couples. Currently a <em>prerelease showcase</em> demonstrating our mobile product engineering standards.',
    port_cta_apk: 'Download Demo APK (Android · ~73MB)',
    port_apk_note: 'Note: Android prerelease build (<code>apk-12</code>). Allow APK installation from unknown sources on your Android device to try it.',
    port_cta_ig: 'Follow Updates on @bfn.consulting',
    port_cta_fobe: 'View FoBe Demo (RestoPro) →',
    port_cta_pos: 'View Portal POS Demo →',
    port_lab_sub: 'Built to work in the field, not just look good on slides.',
    tenant1_desc: 'Full-featured FoBe demo tenant with Kitchen Display (KDS), multi-table flow, and daily recaps.',
    tenant2_desc: 'Active F&amp;B production tenant running fast order entry and daily cashier tracking.',
    tenant3_desc: 'Live retail &amp; service POS handling SKU catalogs, receipt printing, and shift control.',
    audit_kicker: '1-MINUTE QUICK AUDIT',
    audit_title: 'Not sure where to start? Tell us about your business.',
    audit_sub:
      'Fill out this short form—your details are logged for the BFN team, then continue via Instagram DM @bfn.consulting.',
    chan_wa_t: 'Official BFN Instagram DM',
    chan_wa_d: 'Fast response during business hours · @bfn.consulting',
    chan_ig_t: 'Instagram @bfn.consulting',
    chan_ig_d: 'Daily AI &amp; practical automation tips for SMEs',
    form_name_l: 'Your Name / Business Name',
    form_wa_l: 'Active WhatsApp Number',
    form_type_l: 'Business Type',
    form_pain_l: 'Biggest Operational Headache Right Now',
    form_submit: 'Submit &amp; Continue to Instagram',
    form_hint: 'Free fit check. Zero spam.',
    legal_priv_t: 'Privacy Policy',
    legal_priv_d:
      'Information submitted through the audit form (name/business, WhatsApp number, business type, bottleneck, and UTM parameters) is used solely by BFN Consulting to follow up on your consultation and system setup. We never sell or share your data with unrelated third parties.',
    legal_terms_t: 'Terms &amp; Conditions',
    legal_terms_d:
      'The 30-Day Pilot covers 1 outlet with initial setup assistance within the agreed scope. Monthly subscriptions can be cancelled anytime before the next billing cycle with no penalty, and all transaction data remains owned by the business.',
    footer_contact: 'Official Contact: hello@bfnconsulting.id · Mon–Sat 09:00–17:00 WIB',
  },
};

function normalizeWhatsAppDigits(raw) {
  const digits = String(raw || '').replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('0')) return `62${digits.slice(1)}`;
  if (digits.startsWith('8')) return `62${digits}`;
  return digits;
}

function isValidWhatsAppDigits(normalized) {
  return /^628\d{7,12}$/.test(normalized);
}

function getTrackingParams() {
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: params.get('utm_source') || '',
    utm_medium: params.get('utm_medium') || '',
    utm_campaign: params.get('utm_campaign') || '',
    utm_content: params.get('utm_content') || '',
    utm_term: params.get('utm_term') || '',
    referrer: document.referrer || '',
  };
}

function buildContactUrl(message) {
  const wa = String(BFN_CONFIG.whatsappNumber || '').replace(/\D/g, '');
  if (wa) {
    return `https://wa.me/${wa}?text=${encodeURIComponent(message)}`;
  }
  return BFN_CONFIG.instagramUrl;
}

function wireWhatsAppLinks() {
  document.querySelectorAll('[data-wa-link]').forEach((el) => {
    const msg = el.getAttribute('data-wa-msg') || 'Halo BFN! Saya ingin konsultasi sistem usaha.';
    el.setAttribute('href', buildContactUrl(msg));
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
      if (dict[key]) node.innerHTML = dict[key];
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
    document.body.classList.toggle('drawer-open', open);
  };

  btn.addEventListener('click', () => {
    setOpen(drawer.hidden);
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  // Tutup drawer saat klik di area backdrop atau di luar konten drawer
  drawer.addEventListener('click', (e) => {
    if (e.target === drawer) setOpen(false);
  });

  document.addEventListener('click', (e) => {
    if (drawer.hidden) return;
    if (!drawer.contains(e.target) && !btn.contains(e.target)) {
      setOpen(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !drawer.hidden) {
      setOpen(false);
      btn.focus();
    }
  });
}

function initSolutionTabs() {
  const tabs = Array.from(document.querySelectorAll('.tab-btn'));
  const panels = Array.from(document.querySelectorAll('.tab-panel'));
  if (!tabs.length) return;

  const activate = (target, focusTab = false) => {
    tabs.forEach((t) => {
      const active = t.getAttribute('data-tab') === target;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
      t.setAttribute('tabindex', active ? '0' : '-1');
      if (active && focusTab) t.focus();
    });
    panels.forEach((p) => {
      const active = p.getAttribute('data-panel') === target;
      p.classList.toggle('is-active', active);
      p.hidden = !active;
    });
  };

  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => activate(tab.getAttribute('data-tab')));
    tab.addEventListener('keydown', (e) => {
      let nextIdx = null;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = tabs.length - 1;

      if (nextIdx !== null) {
        e.preventDefault();
        activate(tabs[nextIdx].getAttribute('data-tab'), true);
      }
    });
  });
}

function setFormStatus(statusEl, message, type = '', contactFallbackUrl = '') {
  statusEl.className = `form-hint${type ? ` is-${type}` : ''}`;
  statusEl.textContent = message;

  if (contactFallbackUrl) {
    const br = document.createElement('br');
    const link = document.createElement('a');
    link.href = contactFallbackUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.className = 'wa-fallback-link';
    link.textContent = BFN_CONFIG.whatsappNumber ? 'Buka WhatsApp Manual →' : 'Buka Instagram @bfn.consulting →';
    statusEl.appendChild(br);
    statusEl.appendChild(link);
  }
}

function initAuditForm() {
  const form = document.getElementById('audit-form');
  const statusEl = document.getElementById('form-status');
  if (!form || !statusEl) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const bizName = String(data.get('biz_name') || '').trim();
    const rawWhatsapp = String(data.get('whatsapp') || '').trim();
    const normalizedWa = normalizeWhatsAppDigits(rawWhatsapp);
    const bizType = String(data.get('biz_type') || '').trim();
    const pain = String(data.get('pain') || '').trim();

    if (!bizName || !rawWhatsapp || !pain) {
      setFormStatus(statusEl, 'Mohon lengkapi nama usaha, nomor WA, dan kendala utama dulu ya.', 'error');
      return;
    }

    if (!isValidWhatsAppDigits(normalizedWa)) {
      setFormStatus(
        statusEl,
        'Format nomor WhatsApp belum valid. Gunakan format 08xx atau 628xx (10–15 digit).',
        'error'
      );
      return;
    }

    const tracking = getTrackingParams();
    const payload = {
      // Skema kanonik Backend / n8n-lead-intake.json
      full_name: bizName,
      company_name: bizName,
      whatsapp: normalizedWa,
      segment: bizType,
      primary_bottleneck: pain,
      // Alias kompatibilitas
      bizName,
      bizType,
      pain,
      ...tracking,
      source: 'bfn-web-umkm',
    };

    const summary =
      `Halo BFN! Saya mau cek sistem usaha:\n` +
      `• Nama/Usaha: ${bizName}\n` +
      `• WA: ${normalizedWa}\n` +
      `• Jenis: ${bizType}\n` +
      `• Kendala: ${pain}`;
    const contactUrl = buildContactUrl(summary);
    const channelLabel = BFN_CONFIG.whatsappNumber ? 'WhatsApp' : 'Instagram @bfn.consulting';

    setFormStatus(statusEl, `Menyimpan data & menyiapkan ${channelLabel}...`);

    try {
      await fetch(BFN_CONFIG.leadsApiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    } catch (_) {
      // Jangan blokir handoff kontak jika endpoint API belum aktif/offline
    }

    const opened = window.open(contactUrl, '_blank', 'noopener,noreferrer');
    if (opened) {
      setFormStatus(
        statusEl,
        `${channelLabel} dibuka. Jika tab tidak muncul di HP, klik tombol di bawah:`,
        'success',
        contactUrl
      );
    } else {
      setFormStatus(
        statusEl,
        `Pop-up diblokir browser. Klik tombol di bawah untuk lanjut ke ${channelLabel}:`,
        'error',
        contactUrl
      );
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  wireWhatsAppLinks();
  initLanguageToggle();
  initMobileDrawer();
  initSolutionTabs();
  initAuditForm();
});
