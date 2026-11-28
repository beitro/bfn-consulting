# 03 — Arsitektur Delivery, Keamanan Data & Quality Assurance

**Dokumen Blueprint Teknis & Tata Kelola Kualitas/Keamanan**  
**Pemilik Dokumen:** CTO & Head of Quality/Security  
**Ruang Lingkup:** Seluruh Engagement Konsultansi Efisiensi Bisnis & Operasi Dinamis (*Business Efficiency & Dynamic Operations Consultancy*)  
**Versi:** 1.0 (Baseline Operasional)

---

## Landasan Arsitektur & Visi Founder

> *"Orang atau badan yang menginginkan perusahaan yang berjalan lebih efisien dan lebih dinamis menggunakan produk dan layanan kita mustinya bersifat consultant."*

Dari perspektif CTO dan Head of Quality/Security, visi tersebut diterjemahkan menjadi prinsip arsitektur *non-negotiable*: **Consultancy-First, Zero Vendor Lock-In, dan Client Sovereignty by Design**.

1. **Teknologi adalah *Enabler* Konsultansi, Bukan Sangkar (*No Lock-In*):** Kita tidak menjual platform *black-box* yang memaksa klien terus membayar hanya agar bisnisnya tetap berjalan. Produk otomasi, AI, dan dashboard yang kita bangun adalah instrumen konsultansi yang sepenuhnya dapat dimiliki, diaudit, dan dioperasikan oleh tim klien setelah serah terima.
2. **Efisiensi Terukur, Bukan Sekadar Otomasi:** Setiap komponen teknologi hanya boleh dipasang setelah alur kerja diaudit. Mengotomasi proses yang buruk hanya mempercepat kekacauan; konsultan wajib menyederhanakan proses terlebih dahulu (*process simplification*), baru mengotomasi.
3. **Arsitektur untuk Operasi yang Dinamis:** Bisnis klien terus berubah (regulasi baru, produk baru, lonjakan order). Oleh karena itu, arsitektur dirancang modular (*event-driven*, terpisah antara aturan bisnis, orkestrasi workflow, dan lapisan model AI) sehingga klien dapat mengubah parameter atau SOP secara cepat tanpa menulis ulang sistem dari nol.
4. **Keamanan & Kepatuhan Sejak Hari Pertama (*Security & UU PDP by Design*):** Konsultan memegang amanah akses ke proses inti perusahaan klien. Isolasi data antar-klien, akses *least-privilege*, dan kepatuhan **UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP)** tertanam di setiap fase *delivery*.

---

## 1. Client Delivery Tech Stack & Tooling Blueprint

Seluruh *tooling* dipilih berdasarkan empat kriteria teknis: **Standar Terbuka (*Open Standards*)**, **Dapat Di-self-host di Infrastruktur Klien**, **Konfigurasi Deklaratif berbasis Git (*Infrastructure & Workflow-as-Code*)**, dan **Portabilitas Penuh (*Zero Proprietary Runtime*)**.

### 1.1 Matriks Tech Stack Delivery (Anti-Vendor Lock-In)

| Lapisan Kapabilitas | Tooling Standar Utama | Opsi Alternatif (Enterprise / On-Prem) | Format Artefak Portabel | Jaminan Anti-Lock-In |
| :--- | :--- | :--- | :--- | :--- |
| **Workflow Audit & Process Mining** | Python (`pandas`, `duckdb`), Ekspor Event Log CSV/SQL, BPMN 2.0 / Mermaid.js | Celonis / Apromore (hanya jika klien sudah punya lisensi) | `.bpmn`, `.mmd`, `.sql`, Jupyter/Python scripts | Klien memegang skrip analitik & peta proses terbuka, tidak bergantung tool konsultansi. |
| **Workflow Orchestration** | **n8n (Self-Hosted via Docker)** + Redis Queue Mode | Temporal / Prefect / Airflow (untuk workload data berat) | Declarative JSON Workflow + `docker-compose.yml` | n8n dapat dijalankan di VPS/cloud klien sendiri; seluruh alur berupa JSON standar yang terdokumentasi. |
| **AI & Document Intelligence** | **Model-Agnostic LLM Gateway** (OpenAI-compatible router / LiteLLM) + JSON Schema Validator | Self-hosted **Ollama / vLLM** (model lokal untuk data rahasia/spesifik) | Prompt templates (`.md`/`.yaml`), JSON Schema, Eval dataset (`.jsonl`) | Pergantian provider AI (OpenAI, Anthropic, Gemini, atau LLM lokal) cukup ubah konfigurasi endpoint, tanpa bongkar workflow. |
| **Operational Data Layer** | **PostgreSQL** (Client-owned instance) | ClickHouse / DuckDB (untuk log analitik volume tinggi) | SQL DDL Migrations, Views (`metrics/*.sql`) | Database standar industri; bebas diekspor atau disambungkan ke ERP/BI apa pun. |
| **Live KPI Dashboards & Alerting** | **Metabase (OSS Self-Hosted)** untuk KPI Bisnis; **Grafana + Loki/Prometheus** untuk Health Teknis | Apache Superset / Looker Studio / Power BI (jika stack klien Microsoft) | SQL Queries di Git + Exported Dashboard Config | Tidak ada metrik terkunci di *proprietary BI formula*; semua logika KPI tertulis dalam SQL murni. |
| **Secrets & Configuration** | **Infisical / HashiCorp Vault** atau n8n Encrypted Credentials Store milik klien | AWS/GCP Secret Manager (jika native cloud klien) | `.env.example` (tanpa nilai rahasia) | Kunci enkripsi (`N8N_ENCRYPTION_KEY`) dan vault dipegang 100% oleh admin IT klien. |
| **SOP & Knowledge Handover** | **Docs-as-Code** (Git Repo: Markdown + Mermaid + BPMN) + Ekspor PDF/DOCX | Notion / Confluence / GitBook milik klien | `.md`, `.pdf`, `.docx`, `.bpmn` | Dokumentasi berada di repositori klien, dapat diedit dengan editor teks standar apa pun. |

---

### 1.2 Cara Konsultan Mengaudit Alur Kerja Klien (*Workflow Audit & Discovery*)

Konsultan tidak mengandalkan wawancara subjektif semata, melainkan menggabungkan observasi lapangan dengan **bukti empiris dari data log sistem klien**:

1. **Ekstraksi Event Log (*Read-Only Telemetry*):**
   - Menarik sampel historis (30–90 hari terakhir) dari sistem eksisting klien (ERP, POS, CRM, Helpdesk, atau Google Sheets/Excel) dengan skema minimal 4 kolom (*Process Mining Baseline*):
     `case_id` (ID order/tiket/invoice), `activity` (nama tahap), `timestamp` (waktu mulai/selesai), `actor_role` (peran pelaksana, bukan nama personal bila bisa dianonimkan).
2. **Analisis Kuantitatif Bottleneck:**
   - Menggunakan skrip Python + DuckDB lokal di lingkungan terisolasi untuk menghitung:
     - **Cycle Time vs. Touch Time:** Berapa lama proses mengendap di antrean (*waiting time*) dibanding waktu pengerjaan aktual.
     - **Rework & Exception Rate:** Persentase transaksi yang bolak-balik karena salah input atau data tidak lengkap.
     - **Manual Copy-Paste Tax:** Jumlah titik pemindahan data manual antar-aplikasi (mis. dari WhatsApp ke Excel lalu ke sistem akuntansi).
3. **Pemetaan Proses Terbuka (*As-Is -> To-Be Blueprint*):**
   - Setiap alur kerja dipetakan dalam **BPMN 2.0** dan **Mermaid.js** di repositori proyek klien, disertai *Cost-of-Delay & ROI Scorecard* untuk menentukan urutan prioritas eksekusi (*Quick Wins* vs. *Core Redesign*).

---

### 1.3 Cara Membangun & Men-deploy Otomasi n8n + AI Agent

Agar otomasi tahan banting di operasional nyata (bukan sekadar demo rapi):

1. **Standar Topologi Deployment n8n (Client-Owned Infrastructure):**
   - Dijalankan via `docker-compose` terstandarisasi di server/VPS/Cloud milik klien (atau *private VPC*).
   - Untuk beban menengah-tinggi: memisahkan **n8n Main UI/Webhook**, **n8n Worker(s)**, **Redis** (queue broker), dan **PostgreSQL** (state & execution metadata)—menghindari SQLite bawaan di produksi agar tidak terjadi *database lock* saat eksekusi paralel.
2. **Pola Desain Workflow Wajib (*Production-Grade Patterns*):**
   - **Modular Sub-Workflows:** Memisahkan workflow penerima trigger (*Ingestion*), workflow logika bisnis (*Core Processor*), dan workflow notifikasi/output. Memudahkan revisi SOP tanpa menyentuh integrasi inti.
   - **Idempotency Key:** Setiap webhook/trigger wajib menyertakan atau menghitung kunci unik transaksi (mis. `hash(source_system + invoice_id + event_type)`). Sebelum menulis ke database/ERP, sistem mengecek apakah kunci tersebut sudah diproses sukses—mencegah duplikasi invoice, dobel kirim barang, atau dobel chat pelanggan.
   - **Retry & Dead-Letter Queue (DLQ):** Setiap panggilan API eksternal wajib memiliki *timeout* eksplisit dan *exponential backoff retry*. Kegagalan permanen setelah batas percobaan dialihkan ke **Global Error Workflow** yang menyimpan payload gagal ke tabel `failed_executions` (DLQ) untuk di-*replay* aman setelah perbaikan, serta mengirim alert tanpa membocorkan data sensitif.
3. **Integrasi AI dengan Guardrail Deterministik:**
   - **Pemisahan Tugas:** AI/LLM hanya digunakan untuk tugas kognitif tak terstruktur (ekstraksi teks PDF/foto struk, klasifikasi keluhan pelanggan, *drafting* balasan, ringkasan rapat). AI **tidak boleh** menghitung nominal akuntansi akhir, melakukan query SQL mentah secara bebas, atau mengeksekusi transfer/penghapusan data secara otonom.
   - **Strict Structured Output & Confidence Routing:** Output LLM wajib divalidasi dengan JSON Schema deterministik. Jika validasi gagal atau *confidence score* di bawah ambang batas (mis. foto faktur buram), workflow otomatis mengarahkan item tersebut ke antrean **Human-in-the-Loop (HITL)** di dashboard/chat tim klien.
   - **Model-Agnostic Gateway:** Seluruh panggilan AI diarahkan melalui satu lapisan abstraksi gateway sehingga klien bebas memilih vendor cloud dengan kontrak *Zero-Data-Retention* atau beralih ke model *self-hosted* lokal tanpa mengubah logika workflow n8n.

---

### 1.4 Cara Membangun Live KPI Dashboards

Dashboard tidak boleh hanya menampilkan "jumlah eksekusi workflow", melainkan **dampak efisiensi operasional dan kondisi real-time bisnis**:

1. **Two-Tier Observability:**
   - **Tier Bisnis (Metabase di atas PostgreSQL Klien):**
     - *Operational Throughput & SLA:* Lead-to-Cash duration, Order-to-Dispatch time, Ticket First-Response & Resolution SLA (% tepat waktu).
     - *Quality & Rework:* Tingkat error input, rasio transaksi yang butuh intervensi manual (HITL rate), antrean backlog saat ini.
     - *Efficiency ROI:* Jam kerja manual yang dihemat (*estimated hours saved*), biaya per transaksi, dan perbandingan sebelum vs. sesudah implementasi.
   - **Tier Teknis (Grafana + Health Check Endpoint):**
     - Workflow success/failure rate, durasi eksekusi P95, kedalaman antrean Redis/DLQ, konsumsi token & biaya API LLM harian, serta status konektivitas webhook eksternal.
2. **Single Source of Truth:**
   - Setiap widget di Metabase merujuk pada SQL View terversi di Git (`sql/views/kpi_*.sql`). Tidak ada kalkulasi tersembunyi di level UI sehingga angka di dashboard selalu cocok 100% dengan rekonsiliasi data sumber.
3. **Proactive Exception Alerting:**
   - Dashboard dilengkapi aturan alert otomatis (mis. *jika backlog order tertahan > 2 jam* atau *jika failure rate workflow > 2% dalam 15 menit*, kirim notifikasi ke PIC operasional klien via Slack/Teams/WhatsApp Business/Email).

---

### 1.5 Cara Menyerahkan SOP & Sistem Tanpa Vendor Lock-In (*Client Sovereignty Kit*)

Pada akhir proyek, klien menerima paket kepemilikan utuh (*Client Sovereignty Kit*) yang berisi:

1. **Client Git Repository (Full Ownership):**
   - `/infra/`: `docker-compose.yml`, skrip deploy, konfigurasi reverse proxy/TLS, skrip backup otomatis PostgreSQL & n8n.
   - `/workflows/`: Seluruh file `.json` n8n versi final + diagram alur Mermaid.
   - `/sql/`: Skema tabel, migrasi DDL, dan definisi view SQL untuk seluruh metrik KPI.
   - `/ai-configs/`: System prompt terstruktur, JSON schema validator, dan dataset evaluasi uji.
   - `/docs/`: SOP Operasional & Runbook Teknis dalam format Markdown + ekspor PDF/DOCX.
2. **Playbook SOP Dua Lapisan:**
   - **Lapisan Operator Bisnis (Non-Teknis):** Panduan visual langkah demi langkah menggunakan sistem, cara menangani antrean persetujuan HITL, serta **Prosedur Manual Fallback** (apa yang harus dilakukan staf jika jaringan/API pihak ketiga down agar operasi perusahaan tidak berhenti).
   - **Lapisan IT Admin / Maintainer:** Cara memantau log, mem-replay item di DLQ, merotasi API key, menambah/memperbarui aturan bisnis dasar, dan prosedur *Disaster Recovery* (restore backup).
3. **Zero Kill-Switch Policy:** Tidak ada lisensi terikat ke server konsultansi kita, tidak ada panggilan API lisensi keluar (*phone-home*), dan seluruh kredensial produksi dirotasi oleh admin klien saat penutupan proyek.

---

## 2. Engagement Technical Architecture

Seluruh proyek konsultansi berjalan melalui **5 Fase Terstruktur** dengan *Environment Isolation* dan **Quality/Security Gate (G1–G5)** yang wajib lulus sebelum melangkah ke fase berikutnya.

```mermaid
flowchart LR
    P1["Phase 1: Intake & Diagnostic"] --> G1{"Gate G1: NDA/DPA & Scope Lock"}
    G1 --> P2["Phase 2: Process Mining & Audit"]
    P2 --> G2{"Gate G2: To-Be Blueprint & Risk Sign-off"}
    G2 --> P3["Phase 3: Sandbox Prototyping"]
    P3 --> G3{"Gate G3: QA, Security & AI Eval Pass"}
    G3 --> P4["Phase 4: Production Rollout & Shadow Run"]
    P4 --> G4{"Gate G4: UAT & Parity Sign-off"}
    G4 --> P5["Phase 5: Monitoring & Handover"]
    P5 --> G5{"Gate G5: Revocation, Purge & BAST"}
```

### Rincian Teknis per Fase Delivery

| Fase | Tujuan Utama | Environment & Kontrol Akses | Aktivitas Teknis Kunci | Output / Artefak Wajib | Gate Criteria (Syarat Lulus) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Intake & Diagnostic** | Memahami konteks bisnis, lanskap sistem, dan risiko data sebelum menyentuh sistem produksi. | **Zero Production Access.** Hanya dokumentasi, wawancara terstruktur, dan pembuatan *Isolated Client Repo*. | • Penandatanganan NDA & DPA.<br>• Pemetaan sistem eksisting (*System Landscape*).<br>• Klasifikasi data klien (Umum vs. Spesifik UU PDP).<br>• Penetapan KPI baseline & target efisiensi. | • `01_SYSTEM_LANDSCAPE.md`<br>• `02_DATA_CLASSIFICATION_PDP.md`<br>• Baseline KPI Agreement | **Gate G1:** NDA/DPA aktif, workspace terisolasi dibuat, daftar sistem & pemilik proses disetujui. |
| **2. Process Mining & Audit** | Membongkar bottleneck nyata dengan data historis dan merancang arsitektur *To-Be*. | **Read-Only Isolated Analytics.** Ekstraksi sampel historis teranonimisasi/masked; akun konsultan hanya hak `READ`. | • Ekstraksi event log sampel.<br>• Time-motion & bottleneck analysis.<br>• Eliminasi langkah proses redundan.<br>• Desain arsitektur *To-Be* (n8n, AI, DB, KPI) & threat model awal. | • Audit Report & Bottleneck Scorecard<br>• BPMN As-Is vs. To-Be<br>• Target Technical Blueprint & ROI Model | **Gate G2:** Executive Sponsor menyetujui Blueprint *To-Be*, prioritas otomasi, dan mitigasi risiko PDP. |
| **3. Sandbox Prototyping** | Membangun dan menguji otomasi, AI guardrail, dan KPI di ruang aman tanpa risiko menyentuh pelanggan/keuangan nyata. | **Isolated Sandbox/Staging.** Container terpisah, database mock/sintetis, endpoint sandbox API (dilarang mengarah ke API produksi!). | • Setup n8n & PostgreSQL sandbox.<br>• Implementasi workflow modular, idempotency, retry & DLQ.<br>• Integrasi AI gateway + Golden Eval test.<br>• Uji unit, edge case, & security scan. | • Working Prototype di Sandbox<br>• Test Report & AI Eval Scorecard<br>• Draft SOP & Metabase Dashboard | **Gate G3:** 0 bug Critical/High, 0 hardcoded secret, AI eval lolos ambang SLA, demo sandbox disetujui Process Owner. |
| **4. Production Rollout** | Memindahkan sistem ke infrastruktur produksi milik klien secara aman dan terkendali. | **Client-Owned Production.** Admin klien mengisi secrets ke Vault produksi; rilis bertahap (*Shadow -> Canary -> Full*). | • Provisioning infra produksi milik klien via IaC.<br>• **Shadow Mode (3–14 hari):** sistem memproses event nyata secara *non-destructive* untuk membandingkan hasil dengan proses manual.<br>• **Canary Cutover:** aktivasi bertahap per unit/divisi dengan rencana *rollback < 15 menit*. | • Production Infra Live<br>• Shadow-Mode Reconciliation Report<br>• Signed UAT Report | **Gate G4:** Hasil Shadow Mode cocok 100% dengan rekonsiliasi proses owner, alert monitoring aktif, UAT ditandatangani. |
| **5. Monitoring & Handover** | Menstabilkan operasi nyata, melatih tim klien, dan menyerahkan kedaulatan sistem sepenuhnya. | **Hypercare -> Deprovisioning.** Pemantauan intensif 14–30 hari, diikuti pencabutan akses konsultan & rotasi kunci. | • Hypercare tuning (threshold alert, edge case lapangan).<br>• Pelatihan & *Operator Dry-Run* menggunakan SOP final.<br>• Pencabutan akses temporer konsultan.<br>• Pemusnahan data klien di workspace sementara konsultansi. | • **Client Sovereignty Kit** lengkap<br>• *Certificate of Data Destruction*<br>• **BAST (Berita Acara Serah Terima)** | **Gate G5:** Uji restore backup sukses, Operator Dry-Run lulus, akses non-retainer dicabut 100%, BAST ditandatangani. |

---

## 3. Data Privacy, Confidentiality & Security Framework

Sebagai konsultan efisiensi operasi, kita sering berhadapan dengan data paling sensitif klien: data pelanggan, margin harga, faktur keuangan, kontrak vendor, hingga data karyawan. Kegagalan menjaga kerahasiaan data klien berarti menghancurkan kepercayaan (*trust*) yang menjadi inti bisnis konsultansi.

### 3.1 NDA, DPA & Isolasi Data Multi-Klien (*Zero Cross-Client Contamination*)

1. **Pemisahan Kontrak Hukum & Teknis:**
   - **NDA (Non-Disclosure Agreement)** wajib ditandatangani sebelum fase *Intake* untuk melindungi rahasia dagang, skema harga, SOP internal, dan data strategis klien.
   - **DPA (Data Processing Agreement)** wajib menyertai kontrak engagement apabila konsultan atau sistem sementara memproses Data Pribadi milik klien, mengatur batasan tujuan, larangan sub-prosesor tanpa izin, serta kewajiban penghapusan data pasca-proyek.
2. **Isolasi Infrastruktur *Single-Tenant per Client*:**
   - **Dilarang Keras Multi-Tenancy Campuran:** Dinamis Consultancy tidak pernah menjalankan workflow Klien A dan Klien B di satu instance n8n yang sama, satu database PostgreSQL yang sama, atau satu *vector database* (RAG) yang sama.
   - Setiap engagement memiliki repositori Git privat tersendiri, jaringan/container terisolasi, dan penyimpanan berkas proyek terenkripsi yang terpisah per ID klien.
3. **Kebijakan Ketat Penggunaan AI & Larangan Pelatihan Lintas Klien:**
   - Dokumen, prompt, log transaksi, maupun insight operasional Klien A **dilarang mutlak** digunakan untuk melatih model (*model training*), *fine-tuning*, atau memperkaya konteks/memori AI untuk Klien B.
   - Jika memakai LLM API komersial eksternal, wajib menggunakan tier API Enterprise/Berbayar dengan kebijakan kontrak **Zero-Data-Retention (ZDR) / No-Training** aktif. Untuk data rahasia dagang ekstrem atau Data Spesifik UU PDP, sistem diarahkan memakai **LLM Self-Hosted** di infrastruktur klien atau melewati **PII Masking Gateway** terlebih dahulu.

---

### 3.2 Credential Handling & Siklus Hidup Akses (*Access Lifecycle*)

1. **Zero Hardcoded Secrets:**
   - API key, password database, token OAuth, bearer token WhatsApp/ERP, maupun private key **dilarang keras** ditulis dalam JSON workflow n8n, skrip Python, konfigurasi dashboard, file `.md`, commit Git, atau dikirim lewat grup chat (WhatsApp/Slack).
   - Repositori dilengkapi *pre-commit / CI secret scanning* (mis. `gitleaks`) untuk memblokir commit yang mengandung pola kredensial.
2. **Kepemilikan Vault oleh Klien:**
   - Saat *Production Rollout*, admin IT klien sendiri yang memasukkan kredensial produksi ke *Secret Manager* (Vault/Infisical) atau *Encrypted Credentials Store* n8n di server klien.
   - `N8N_ENCRYPTION_KEY` dipegang eksklusif oleh klien dan dicadangkan secara terpisah dari backup database.
3. **Akses Konsultan Bersifat Sementara & Teridentifikasi (*Named JIT Access*):**
   - Konsultan dilarang menggunakan akun `admin` generik milik klien secara bersama-sama. Klien membuatkan akun terpisah per konsultan yang bertugas dengan **MFA (Multi-Factor Authentication)** wajib dan batas waktu aktif (*time-bound*).
   - Pada **Gate G5 (Handover)**, seluruh akun VPN, SSH key, dan akses aplikasi milik konsultan dicabut secara formal (*Access Revocation Checklist*), diikuti rotasi password/API key yang sempat digunakan selama masa setup. (Jika klien memilih kontrak *Managed Retainer* pasca-proyek, akses baru diatur ulang melalui mekanisme *Break-Glass / Audited Change Request* terpisah).

---

### 3.3 Least-Privilege API Access & Boundary Hardening

Setiap integrasi antar-sistem menerapkan prinsip *fail-closed* dan hak akses paling minimal:

1. **Default Read-Only pada Audit:** Selama Fase 1–2, seluruh kredensial koneksi ke ERP/CRM/DB klien hanya boleh memiliki izin baca (`SELECT` / `GET`) pada tabel atau endpoint yang disetujui dalam lingkup proyek—tidak pernah `WRITE`, `DELETE`, atau `SUPERUSER`.
2. **Scoped Service Accounts di Produksi:** Setiap workflow n8n menggunakan akun layanan spesifik per fungsi. Contoh: workflow sinkronisasi tagihan hanya boleh melakukan `POST /draft-invoices`, tidak memiliki izin `DELETE /invoices` atau `POST /disbursements`.
3. **Human-in-the-Loop (HITL) untuk Aksi Kritis & Irreversible:**
   - Aksi yang berdampak finansial besar, penghapusan massal, perubahan otorisasi pengguna, atau pengiriman siaran ke ribuan pelanggan eksternal **tidak boleh dieksekusi otomatis penuh oleh AI/workflow**.
   - Sistem berhenti di *Approval Gate* dan mewajibkan konfirmasi eksplisit dari pemilik proses yang berwenang (dengan catatan identitas penyetuju & timestamp di audit log).
4. **Validasi Batas & Pertahanan Input Tak Terpercaya (*Untrusted Input Boundary*):**
   - Seluruh payload webhook eksternal, lampiran email vendor, hasil OCR, maupun teks keluaran LLM diperlakukan sebagai **data tidak terpercaya (*untrusted input*)**.
   - Sebelum mengeksekusi aksi apa pun (*database write*, pemanggilan API, penulisan file), kode validator deterministik memeriksa: tipe data, format allowlist, ukuran maksimum payload, serta mencegah *SQL Injection*, *Path Traversal*, dan *SSRF* (memblokir URL dinamis yang mengarah ke IP privat/internal metadata cloud `169.254.x.x` atau `localhost`).
   - Pertahanan *Prompt Injection*: instruksi sistem dipisahkan secara tegas dari dokumen input pengguna, dan AI tidak pernah diberi akses langsung ke shell/command execution.

---

### 3.4 Audit Logging, Redaksi & Forensik

1. **Jejak Audit Tidak Dapat Diubah (*Immutable Audit Trail*):**
   - Setiap eksekusi transaksi penting mencatat log terstruktur (JSON): `timestamp_wib`, `correlation_id`, `workflow_id`, `actor_or_trigger_source`, `action_type`, `target_resource_id`, `status` (`SUCCESS`/`FAILED`/`AWAITING_HITL`), dan `execution_duration_ms`.
   - Log dikirim secara *append-only* ke penyimpanan log terpusat milik klien (mis. Loki / syslog / tabel audit terpisah) dengan retensi minimal sesuai kebutuhan audit internal klien (default: 90 hari hot storage, 12 bulan archive).
2. **Redaction Before Logging (*Masking Sebelum Dicatat*):**
   - Data sensitif seperti `Authorization header`, `API key`, `password`, `NIK`, nomor kartu/rekening penuh, dan token sesi **wajib disensor/dihapus sebelum masuk ke logger, tracer, pesan exception, maupun notifikasi error ke Slack/Telegram/Email**.
   - Pengujian otomatis memverifikasi menggunakan *sentinel secret* bahwa tidak ada rahasia yang bocor ke file log saat terjadi error paksa.

---

### 3.5 Kepatuhan Hukum Pelindungan Data Pribadi Indonesia (UU No. 27 Tahun 2022 — UU PDP)

> *Catatan Tata Kelola: Bagian ini merupakan arsitektur kepatuhan teknis & operasional untuk meminimalkan risiko hukum dan bisnis klien. Penyesuaian klausul kontrak spesifik tetap disarankan melalui tinjauan penasihat hukum masing-masing pihak.*

Kegagalan kepatuhan terhadap **UU PDP** membawa risiko bisnis nyata bagi klien, termasuk potensi sanksi administratif berupa **denda administratif paling tinggi 2% dari pendapatan tahunan** serta penghentian sementara kegiatan pemrosesan data pribadi. Oleh karena itu, arsitektur delivery Dinamis Consultancy memetakan kepatuhan UU PDP ke kontrol teknis konkret:

| Aspek & Prinsip UU PDP | Implikasi bagi Klien & Konsultan | Kontrol Teknis & Operasional Wajib di Dinamis Consultancy |
| :--- | :--- | :--- |
| **Peran Pengendali vs. Prosesor Data Pribadi** | Klien bertindak sebagai **Pengendali Data** yang menentukan tujuan pemrosesan. Bila konsultan mengakses/memproses data pribadi selama proyek, konsultan bertindak sebagai **Prosesor Data** yang wajib tunduk pada instruksi tertulis Pengendali. | 1. Penandatanganan **DPA** sebelum akses data.<br>2. Desain *Client-Hosted* sebagai default: bila semua proses berjalan di server milik klien tanpa data mengalir keluar ke server kita, eksposur risiko prosesor pihak ketiga ditekan seminimal mungkin. |
| **Klasifikasi Data Umum vs. Data Spesifik (Pasal 4 UU PDP)** | Data Spesifik (data kesehatan, biometrik, genetika, catatan kejahatan, data anak, **data keuangan pribadi**, dll.) menuntut tingkat pengamanan lebih tinggi dibanding Data Umum (nama, email, no. HP). | 1. Inventarisasi & pelabelan kolom PII sejak **Fase 1**.<br>2. Jika workflow menyentuh Data Spesifik (mis. rekening/slip gaji/rekam medis): wajib enkripsi TLS 1.2+ *in-transit* & enkripsi disk/kolom *at-rest*, akses berbasis peran (RBAC) ketat, serta larangan keras mengirim raw field tersebut ke LLM API publik. |
| **Prinsip Minimisasi Data & Pembatasan Tujuan** | Pengumpulan dan pemrosesan data pribadi harus terbatas, relevan, dan sesuai tujuan awal yang sah. | 1. **Sandbox Anonymization:** Lingkungan pengembangan & testing *dilarang* menggunakan database produksi mentah. Gunakan data sintetis atau hashing/masking PII.<br>2. Hanya menarik kolom yang benar-benar diperlukan oleh workflow dan KPI. |
| **Pemrosesan AI & Transfer Data Lintas Batas (Pasal 56 UU PDP)** | Mengirim payload yang mengandung data pribadi pelanggan/karyawan Indonesia ke server AI/SaaS di luar negeri (AS/Eropa) termasuk transfer data lintas batas yang harus memenuhi syarat sah UU PDP. | Strategi mitigasi berjenjang:<br>• **Lapisan 1 (PII Redaction Gateway):** Menghapus/mengganti PII (nama, NIK, HP, alamat) dengan token anonim (`[CUST_01]`) sebelum teks dikirim ke LLM, lalu me-*rehydrate* di server lokal klien.<br>• **Lapisan 2 (Data Residency):** Memprioritaskan region server Indonesia (Jakarta) untuk DB & n8n, atau model AI *self-hosted* on-prem.<br>• **Lapisan 3 (Legal & ZDR):** Bila data pribadi tetap lintas batas, pastikan kontrak ZDR aktif dan dasar transfer sah diverifikasi tim legal klien. |
| **Kewajiban Notifikasi Insiden Kegagalan Pelindungan Data (Pasal 46 UU PDP — 3x24 Jam)** | Jika terjadi kebocoran atau akses tidak sah atas data pribadi, Pengendali Data wajib menyampaikan pemberitahuan tertulis paling lambat **3 x 24 jam** kepada subjek data dan lembaga berwenang. | 1. Sistem pemantauan anomali & integritas akses 24/7 selama masa aktif.<br>2. **Incident Response SLA Internal < 12–24 jam:** Konsultan/sistem alerting langsung mengirimkan laporan forensik awal (waktu kejadian, cakupan record terdampak, langkah isolasi) ke klien agar klien memiliki waktu cukup memenuhi tenggat **3 x 24 jam** UU PDP. |
| **Hak Subjek Data & Kewajiban Penghapusan/Pemusnahan** | Subjek data berhak meminta perbaikan, penarikan persetujuan, dan penghapusan datanya; konsultan juga wajib memusnahkan salinan data setelah proyek selesai. | 1. Skema PostgreSQL dirancang memiliki `subject_id` yang terindeks agar mekanisme *Right to Erasure / Anonymization* mudah dieksekusi.<br>2. Prosedur pemusnahan data aman (*secure purge*) di lingkungan kerja sementara konsultansi pada Gate G5 dengan penerbitan **Certificate of Data Destruction**. |

---

## 4. Quality Assurance & Client Acceptance Criteria

Tidak ada deliverable konsultansi maupun modul otomasi yang boleh masuk ke operasional klien tanpa melewati verifikasi teknis, pengujian bisnis bersama pemilik proses, dan kriteria penerimaan tertulis (*Sign-Off*).

### 4.1 Metodologi Pengujian Berlapis (*5-Layer QA Gate*)

Setiap perubahan workflow, skema database, prompt AI, dan SOP melewati lima lapisan pengujian berikut:

1. **Layer 1 — Static Design, Peer Review & Security Gate (*Four-Eyes Principle*):**
   - Peninjauan kode/JSON workflow oleh engineer independen (bukan pembuatnya).
   - Verifikasi: peta proses BPMN cocok dengan implementasi n8n; tidak ada hardcoded secret; setiap node HTTP memiliki *timeout*; setiap workflow kritis terhubung ke *Error Workflow (DLQ)*; log tidak mencatat payload sensitif secara mentah.
2. **Layer 2 — Unit, Contract & Edge-Case Testing:**
   - Validasi skema input/output (JSON Schema contract tests).
   - Uji skenario *edge case* khas bisnis Indonesia: field kosong/null, variasi format nomor telepon (`0812...` vs `+62812...`), format angka/mata uang (`Rp 1.500.000,00` vs `1500000`), karakter unicode/emoji pada nama pelanggan.
   - **Idempotency Test:** Mengirimkan payload webhook yang identik sebanyak 2–3 kali berturut-turut secara bersamaan (*race condition simulation*) dan membuktikan sistem hanya memproses **satu** transaksi yang sah.
   - **Failure & Resilience Test:** Memutus sementara koneksi API eksternal atau memicu HTTP 429/500 untuk memastikan mekanisme *retry backoff* dan masuknya item gagal ke DLQ berjalan bersih.
3. **Layer 3 — AI / LLM Evaluation Harness (Khusus Modul AI):**
   - Menjalankan *Golden Eval Dataset* (minimal 30–50 skenario representatif teranonimisasi, termasuk data kotor/buram dan skenario percobaan *prompt injection*).
   - Mengukur: tingkat akurasi ekstraksi/klasifikasi terhadap *ground truth*, 100% kepatuhan format JSON, berjalannya rute eskalasi manusia (*HITL fallback*) saat skor keyakinan rendah, serta kepatuhan batas latensi dan estimasi biaya token per transaksi.
4. **Layer 4 — End-to-End Integration & Shadow-Mode Reconciliation:**
   - Pengujian alur utuh dari hulu ke hilir di Sandbox (mis. Input Form/Chat -> n8n -> AI -> ERP/Database -> Dashboard Metabase -> Notifikasi).
   - **Dashboard Parity Check:** Membandingkan angka KPI di layar Metabase/Grafana dengan query SQL mentah di database sumber—harus **100% identik** (*zero discrepancy*).
   - **Shadow Run di Produksi (Fase 4):** Menjalankan sistem paralel dengan proses kerja eksisting sebelum *cutover* untuk membuktikan keakuratan hasil pada kondisi data nyata di lapangan.
5. **Layer 5 — Operational Dry-Run & Disaster Recovery Drill:**
   - **SOP Blind Dry-Run:** Staf operasional klien diminta mempraktikkan alur kerja normal dan skenario *manual fallback* **hanya dengan membaca dokumen SOP yang kita serahkan**, tanpa panduan lisan dari konsultan. Setiap titik kebingungan wajib diperbaiki pada SOP sebelum BAST.
   - **Backup & Restore Drill:** Menguji pemulihan (*restore*) database PostgreSQL dan impor ulang JSON workflow n8n ke container bersih untuk memverifikasi *Recovery Time Objective (RTO)* terpenuhi.

---

### 4.2 Matriks Kriteria Penerimaan Klien (*Client Acceptance Criteria*)

Klien dan Konsultan menggunakan matriks objektif berikut sebagai syarat wajib penandatanganan Go-Live dan BAST:

| Kategori Deliverable | Kriteria Penerimaan Terukur (*Acceptance Criteria*) | Bukti Verifikasi (*Evidence*) | Pihak Penyetuju (*Sign-Off*) |
| :--- | :--- | :--- | :--- |
| **1. Laporan Audit & Blueprint *To-Be*** | • 100% proses dalam ruang lingkup terpetakan.<br>• Angka baseline (waktu siklus/error/biaya) divalidasi oleh pemilik proses.<br>• Rancangan *To-Be* mencakup penyederhanaan proses (bukan sekadar menempel teknologi) & mitigasi risiko UU PDP. | Dokumen Audit PDF/MD + Rekaman/Notulen Validasi Data Baseline | Executive Sponsor & Process Owner Klien |
| **2. Otomasi n8n & Integrasi Sistem** | • **0 defect Severity-1 (Critical) dan Severity-2 (High)** yang masih terbuka.<br>• 100% skenario UAT finansial/kritis lulus (*100% pass*); minimal 95% untuk skenario non-kritis dengan rencana perbaikan disepakati.<br>• Uji *idempotency*, *DLQ*, *retry*, dan *secret scan* lulus 100%.<br>• Shadow Run mencapai konsistensi hasil yang disepakati bersama Process Owner. | UAT Execution Log + Shadow Mode Reconciliation Sheet + Security Checklist | Process Owner & IT Lead Klien |
| **3. Modul AI & Ekstraksi Dokumen** | • Akurasi pada *Golden Eval Set* memenuhi SLA kontrak (umumnya ≥ 95% pada field kritis, atau otomatis tereskalasi ke HITL).<br>• 100% output melewati validator skema deterministik.<br>• Verifikasi PII masking / Zero-Data-Retention API teruji.<br>• Sistem tetap aman (*graceful fallback* ke antrean manual) jika layanan AI down. | AI Eval Report + Log Uji Prompt Injection & Fallback | Head of Quality/Security & Process Owner Klien |
| **4. Live KPI Dashboards** | • **100% akurasi data** (rekonsiliasi angka dashboard vs. database sumber = 0 selisih).<br>• Latensi refresh dashboard & notifikasi alert sesuai SLA.<br>• Role-Based Access Control (RBAC) teruji (staf hanya melihat data divisi yang berhak).<br>• Seluruh query SQL terdokumentasi di Git klien. | Reconciliation Test Log + Screenshot/Export RBAC Matrix | Operational Manager / Direktur Terkait |
| **5. SOP, Training & Client Sovereignty Kit** | • 100% artefak kode, workflow JSON, SQL, Docker Compose, dan SOP tersimpan di repositori/server milik klien.<br>• **SOP Blind Dry-Run** lulus dijalankan staf klien.<br>• Uji restore backup berhasil.<br>• Seluruh akses temporer konsultan dicabut & kredensial produksi dirotasi. | Git Repo Handover Link + Berita Acara Pemusnahan Data + Access Revocation Log + **BAST** | Executive Sponsor & IT Admin Klien |

---

### 4.3 Klasifikasi Keparahan Bug (*Defect Severity*) & Aturan Go/No-Go

Selama masa UAT dan *Hypercare*, seluruh temuan diklasifikasikan untuk menentukan apakah proyek layak diluncurkan (*Go-Live*):

* **Severity 1 — Critical / Blocker (*Stop Go-Live / No-Go*):**
  - Kebocoran data antar-tenant/pelanggan, kredensial terekspos, data finansial salah hitung atau terduplikasi, aksi destruktif berjalan tanpa izin HITL, atau sistem mati total tanpa prosedur *fallback*.
  - *Kebijakan:* **Dilarang Go-Live / Dilarang BAST.** Harus diperbaiki, diuji regresi penuh, dan diverifikasi ulang oleh CTO/Head of Quality.
* **Severity 2 — High (*Conditional Hold*):**
  - Alur utama gagal pada skenario operasional umum, kegagalan API tidak masuk ke DLQ/tidak memicu alert, atau angka KPI utama di dashboard meleset dari sumber.
  - *Kebijakan:* Wajib diselesaikan sebelum penandatanganan BAST, kecuali klien menandatangani persetujuan tertulis disertai *workaround* operasional sementara dan tanggal target perbaikan mengikat.
* **Severity 3 — Medium:**
  - *Edge case* jarang terjadi namun *workaround* manual jelas terdokumentasi, atau isu kecil pada format laporan.
  - *Kebijakan:* Dapat Go-Live; masuk ke daftar perbaikan selama jendela *Hypercare*.
* **Severity 4 — Low:**
  - Perbaikan kosmetik UI dashboard atau penyempurnaan redaksional SOP yang tidak mengubah arti prosedur.
  - *Kebijakan:* Diperbaiki secara bertahap atau diserahkan sebagai rekomendasi pemeliharaan klien.

---

### 4.4 Checklist Teknis Penutupan & BAST (*Pre-Sign-Off Gate*)

Sebelum dokumen **Berita Acara Serah Terima (BAST)** ditandatangani di akhir Fase 5, CTO/Delivery Lead dan IT Admin Klien wajib mencentang seluruh butir berikut:

- [ ] **Kepemilikan Penuh:** Seluruh repositori Git, workflow JSON, skema SQL, dan Docker Compose berjalan di infrastruktur milik klien tanpa dependensi ke server Dinamis Consultancy.
- [ ] **Verifikasi Keamanan & Kredensial:** Tidak ada secret tersimpan di repositori; `N8N_ENCRYPTION_KEY` dan backup vault berada di tangan IT Admin klien; seluruh kredensial yang pernah terlihat konsultan selama fase setup telah dirotasi.
- [ ] **Pencabutan Akses (*Deprovisioning*):** Seluruh akun VPN, SSH key, dan user konsultan di sistem klien telah dinonaktifkan (kecuali ada perjanjian *Retainer/Managed Support* terpisah dengan akun & SLA baru).
- [ ] **Pemusnahan Data Sementara (*UU PDP Compliance*):** Seluruh sampel data, log pengujian, dan salinan dokumen klien di perangkat/workspace sementara konsultan telah dihapus permanen (*Certificate of Data Destruction* diterbitkan).
- [ ] **Uji Kemandirian Operasional:** Tim klien berhasil menjalankan operasional normal, menangani satu simulasi *HITL/DLQ replay*, dan menyelesaikan *SOP Dry-Run* serta uji restore backup.
- [ ] **Kesepakatan Pasca-Proyek:** Jadwal tinjauan efisiensi berkala (*Quarterly Efficiency Review* — opsional) dicatat; klien tetap bebas 100% menjalankan atau memodifikasi sistem secara mandiri kapan saja.
