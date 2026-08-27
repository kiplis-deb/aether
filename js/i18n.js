/* ========================================
   Aether — Internationalization (i18n)
   Supports: English (en), Indonesian (id)
   ======================================== */

const translations = {
    en: {
        // Navbar
        nav_home: "Home",
        nav_instruments: "Instruments",
        nav_specifications: "Specifications",
        nav_intelligence: "Intelligence",
        nav_workspace: "Workspace",
        nav_login: "Sign In",
        nav_get_started: "Get Started",
        nav_tagline: "Autonomous AI Intelligence",

        // Slogan Actions
        slogan_cta_free: "Get Started Free",
        slogan_cta_explore: "Explore Instruments",
        slogan_cta_launch: "Launch Command Center",

        // Instruments Section
        sec_instruments_label: "Instruments",
        sec_instruments_title: "Engineered Capabilities.",
        tool_writer_title: "AI Writer Engine",
        tool_writer_desc: "Synthesize technical docs, architectural reviews, and proposals with precision tone controls.",
        tool_writer_action: "› Launch Writer",
        tool_ide_title: "IDE Helper & Debugger",
        tool_ide_desc: "Refactor codebases, inspect memory allocations, and generate test matrices in 20+ languages.",
        tool_ide_action: "› Launch IDE",
        tool_summarizer_title: "Document Summarizer",
        tool_summarizer_desc: "Extract key insights, action matrices, and telemetry data points from unstructured documents.",
        tool_summarizer_action: "› Launch Summarizer",
        tool_translator_title: "Neural Translator",
        tool_translator_desc: "Context-aware neural translation preserving technical terminology, markdown, and code blocks.",
        tool_translator_action: "› Launch Translator",

        // Technical Specifications
        sec_specs_label: "Specifications",
        sec_specs_title: "Performance Metrics.",
        spec_sla_label: "Uptime SLA",
        spec_sla_desc: "Fault-tolerant distributed infrastructure designed for mission-critical workflows.",
        spec_latency_label: "Mean Latency",
        spec_latency_desc: "Sub-50ms response times streamed directly to your edge client nodes.",
        spec_invocations_label: "Daily Invocations",
        spec_invocations_desc: "Processing billions of contextual tokens per day with enterprise security.",
        spec_aesthetic_label: "Precision Aesthetic",
        spec_aesthetic_desc: "Squared geometry with shadow-free surface polarity and typographic restraint.",

        // Benchmark & Matrix Table
        table_benchmark_title: "SYSTEM BENCHMARK & CAPABILITY MATRIX",
        table_th_dimension: "Specification Dimension",
        table_th_nexus: "Aether Engine",
        table_th_legacy: "Standard Web AI",
        table_th_status: "Status",
        table_row1_title: "Inference Speed",
        table_row1_sub: "Edge streaming latency",
        table_row2_title: "Context Processing",
        table_row2_sub: "Window token capacity",
        table_row3_title: "Cybersecurity Suite",
        table_row3_sub: "Dedicated security tools",
        table_row4_title: "Neural Translator",
        table_row4_sub: "Multilingual syntax engine",
        table_row5_title: "Data Privacy & Isolation",
        table_row5_sub: "Zero telemetry storage",
        table_status_optimal: "Optimal",
        table_status_verified: "Verified",

        // Call To Action
        cta_title: "Ready to Elevate Your Daily Workflow?",
        cta_desc: "Join thousands of developers and professionals experiencing high-throughput AI instruments.",
        cta_btn_primary: "Get Started Free",
        cta_btn_secondary: "Open Workspace",

        // Footer
        footer_lang_en: "English",
        footer_lang_id: "Bahasa Indonesia",
        footer_col_quick: "Quick Links",
        footer_col_instruments: "AI Instruments",
        footer_col_about: "Aether.com",
        footer_col_visit: "Visit Us On",
        footer_link_home: "Home",
        footer_link_workspace: "Workspace",
        footer_link_auth: "Authentication",
        footer_link_specs: "System Specifications",
        footer_link_writer: "AI Writer",
        footer_link_ide: "IDE Helper",
        footer_link_summarizer: "Document Summarizer",
        footer_link_translator: "Neural Translator",
        footer_link_about: "About Aether",
        footer_link_privacy: "Privacy & Policy",
        footer_link_terms: "Terms of Service",
        footer_link_security: "Security Whitepaper",
        footer_legal: "Legal Notice",
        footer_privacy_policy: "Privacy Policy",
        footer_cookies: "Cookie Settings",
        footer_copyright: "© 2026 Aether Systems, Inc. All rights reserved.",

        // Auth Page
        auth_tagline: "Autonomous AI Intelligence",
        auth_welcome_back: "Welcome to Aether",
        auth_welcome_sub: "Sign in to access your autonomous AI workspace",
        auth_demo_fill: "Quick Demo Fill",
        auth_back_home: "Back to Home",
        auth_signin: "Sign In",
        auth_signup: "Sign Up",
        auth_email: "Email address",
        auth_password: "Password",
        auth_name: "Full name",
        auth_confirm: "Confirm password",
        auth_remember: "Remember me",
        auth_forgot: "Forgot password?",
        auth_or: "or continue with",
        auth_secured: "Secured with end-to-end encryption",
        auth_create: "Create Account",
        auth_password_min: "Password (min 6 chars)",

        // Dashboard
        dash_greeting_morning: "Good morning",
        dash_greeting_afternoon: "Good afternoon",
        dash_greeting_evening: "Good evening",
        dash_search: "Search tools...",
        dash_ai_tools: "AI Tools",
        dash_cyber_tools: "Cybersecurity",
        dash_history_label: "History",
        dash_recent: "Recent",
        dash_saved: "Saved",
        dash_settings: "Settings",
        dash_signout: "Sign Out",
        dash_dark_mode: "Dark Mode",
        dash_dark_mode_desc: "Switch between light and dark theme",
        dash_model: "AI Model",
        dash_model_desc: "Select the Gemini model to use",
        dash_language: "Language",
        dash_language_desc: "Switch between English and Indonesian",
        dash_style: "Response Style",
        dash_style_desc: "How detailed should AI responses be",
        dash_style_concise: "Concise",
        dash_style_balanced: "Balanced",
        dash_style_detailed: "Detailed",
        dash_clear_all: "Clear All",
        dash_no_history: "No history yet. Start using tools!",
        dash_no_saved: "No saved items yet. Bookmark outputs to save them!",
        dash_generate: "Generate",
        dash_summarize: "Summarize",
        dash_translate: "Translate",
        dash_plan: "Plan",
        dash_compose: "Compose",
        dash_fix: "Fix Grammar",
        dash_copy: "Copy",
        dash_save: "Save",
        dash_redo: "Redo",
        dash_chat_welcome_title: "Hi, I'm Aether",
        dash_chat_welcome_desc: "I'm a versatile AI assistant. Ask me anything — code, writing, research, math, planning, or just a casual chat."
    },

    id: {
        // Navbar
        nav_home: "Beranda",
        nav_instruments: "Instrumen",
        nav_specifications: "Spesifikasi",
        nav_intelligence: "Kecerdasan",
        nav_workspace: "Ruang Kerja",
        nav_login: "Masuk",
        nav_get_started: "Mulai Sekarang",
        nav_tagline: "Kecerdasan AI Otonom",

        // Slogan Actions
        slogan_cta_free: "Mulai Gratis",
        slogan_cta_explore: "Jelajahi Instrumen",
        slogan_cta_launch: "Buka Pusat Komando",

        // Instruments Section
        sec_instruments_label: "Instrumen",
        sec_instruments_title: "Kemampuan Terancang.",
        tool_writer_title: "Mesin Penulis AI",
        tool_writer_desc: "Sintesis dokumen teknis, ulasan arsitektur, dan proposal dengan kontrol nada presisi.",
        tool_writer_action: "› Buka Penulis",
        tool_ide_title: "Pembantu IDE & Debugger",
        tool_ide_desc: "Refaktor basis kode, periksa alokasi memori, dan buat matriks pengujian dalam 20+ bahasa.",
        tool_ide_action: "› Buka IDE",
        tool_summarizer_title: "Peringkas Dokumen",
        tool_summarizer_desc: "Ekstrak wawasan utama, matriks tindakan, dan poin data telemetri dari dokumen tak terstruktur.",
        tool_summarizer_action: "› Buka Peringkas",
        tool_translator_title: "Penerjemah Neural",
        tool_translator_desc: "Penerjemahan neural sadar-konteks dengan menjaga terminologi teknis, markdown, dan blok kode.",
        tool_translator_action: "› Buka Penerjemah",

        // Technical Specifications
        sec_specs_label: "Spesifikasi",
        sec_specs_title: "Metrik Performa.",
        spec_sla_label: "SLA Waktu Aktif",
        spec_sla_desc: "Infrastruktur terdistribusi tahan kesalahan dirancang untuk alur kerja penting.",
        spec_latency_label: "Latensi Rata-rata",
        spec_latency_desc: "Waktu respons sub-50ms disalurkan langsung ke node klien edge Anda.",
        spec_invocations_label: "Pemanggilan Harian",
        spec_invocations_desc: "Memproses miliaran token kontekstual per hari dengan keamanan tingkat enterprise.",
        spec_aesthetic_label: "Estetika Presisi",
        spec_aesthetic_desc: "Geometri terstruktur dengan permukaan bebas bayangan dan tipografi disiplin.",

        // Benchmark & Matrix Table
        table_benchmark_title: "MATRIKS TOLOK UKUR & KEMAMPUAN SISTEM",
        table_th_dimension: "Dimensi Spesifikasi",
        table_th_nexus: "Mesin Aether",
        table_th_legacy: "AI Web Standar",
        table_th_status: "Status",
        table_row1_title: "Kecepatan Inferensi",
        table_row1_sub: "Latensi streaming edge",
        table_row2_title: "Pemrosesan Konteks",
        table_row2_sub: "Kapasitas token jendela",
        table_row3_title: "Rangkaian Keamanan Siber",
        table_row3_sub: "Alat keamanan terdedikasi",
        table_row4_title: "Penerjemah Neural",
        table_row4_sub: "Mesin sintaks multibahasa",
        table_row5_title: "Privasi & Isolasi Data",
        table_row5_sub: "Penyimpanan telemetri nol",
        table_status_optimal: "Optimal",
        table_status_verified: "Terverifikasi",

        // Call To Action
        cta_title: "Siap Tingkatkan Alur Kerja Harian Anda?",
        cta_desc: "Bergabunglah dengan ribuan developer dan profesional yang merasakan instrumen AI berkecepatan tinggi.",
        cta_btn_primary: "Mulai Gratis",
        cta_btn_secondary: "Buka Ruang Kerja",

        // Footer
        footer_lang_en: "English",
        footer_lang_id: "Bahasa Indonesia",
        footer_col_quick: "Tautan Cepat",
        footer_col_instruments: "Instrumen AI",
        footer_col_about: "Aether.com",
        footer_col_visit: "Kunjungi Kami Di",
        footer_link_home: "Beranda",
        footer_link_workspace: "Ruang Kerja",
        footer_link_auth: "Autentikasi",
        footer_link_specs: "Spesifikasi Sistem",
        footer_link_writer: "Penulis AI",
        footer_link_ide: "Pembantu IDE",
        footer_link_summarizer: "Peringkas Dokumen",
        footer_link_translator: "Penerjemah Neural",
        footer_link_about: "Tentang Aether",
        footer_link_privacy: "Privasi & Kebijakan",
        footer_link_terms: "Ketentuan Layanan",
        footer_link_security: "Dokumen Keamanan",
        footer_legal: "Pemberitahuan Hukum",
        footer_privacy_policy: "Kebijakan Privasi",
        footer_cookies: "Pengaturan Cookie",
        footer_copyright: "© 2026 Aether Systems, Inc. Hak cipta dilindungi.",

        // Auth Page
        auth_tagline: "Kecerdasan AI Otonom",
        auth_welcome_back: "Selamat Datang di Aether",
        auth_welcome_sub: "Masuk untuk mengakses ruang kerja AI otonom Anda",
        auth_demo_fill: "Isi Demo Cepat",
        auth_back_home: "Kembali ke Beranda",
        auth_signin: "Masuk",
        auth_signup: "Daftar",
        auth_email: "Alamat email",
        auth_password: "Kata sandi",
        auth_name: "Nama lengkap",
        auth_confirm: "Konfirmasi kata sandi",
        auth_remember: "Ingat saya",
        auth_forgot: "Lupa kata sandi?",
        auth_or: "atau lanjutkan dengan",
        auth_secured: "Diamankan dengan enkripsi end-to-end",
        auth_create: "Buat Akun",
        auth_password_min: "Kata sandi (min 6 karakter)",

        // Dashboard
        dash_greeting_morning: "Selamat pagi",
        dash_greeting_afternoon: "Selamat siang",
        dash_greeting_evening: "Selamat malam",
        dash_search: "Cari alat...",
        dash_ai_tools: "Alat AI",
        dash_cyber_tools: "Keamanan Siber",
        dash_history_label: "Riwayat",
        dash_recent: "Terbaru",
        dash_saved: "Tersimpan",
        dash_settings: "Pengaturan",
        dash_signout: "Keluar",
        dash_dark_mode: "Mode Gelap",
        dash_dark_mode_desc: "Beralih antara tema terang dan gelap",
        dash_model: "Model AI",
        dash_model_desc: "Pilih model Gemini yang digunakan",
        dash_language: "Bahasa",
        dash_language_desc: "Beralih antara Inggris dan Indonesia",
        dash_style: "Gaya Respons",
        dash_style_desc: "Seberapa detail respons AI",
        dash_style_concise: "Ringkas",
        dash_style_balanced: "Seimbang",
        dash_style_detailed: "Detail",
        dash_clear_all: "Hapus Semua",
        dash_no_history: "Belum ada riwayat. Mulai gunakan alat!",
        dash_no_saved: "Belum ada item tersimpan. Tandai output untuk menyimpannya!",
        dash_generate: "Buat",
        dash_summarize: "Ringkas",
        dash_translate: "Terjemahkan",
        dash_plan: "Rencanakan",
        dash_compose: "Tulis",
        dash_fix: "Perbaiki",
        dash_copy: "Salin",
        dash_save: "Simpan",
        dash_redo: "Ulang",
        dash_chat_welcome_title: "Halo, saya Aether",
        dash_chat_welcome_desc: "Saya asisten AI serbaguna. Tanyakan apa saja — kode, penulisan, riset, matematika, perencanaan, atau sekadar obrolan santai."
    }
};

// Curated Dynamic Slogans with bilingual support
const dynamicSlogansMatrix = [
    {
        en: {
            eyebrow: '<span class="eyebrow-accent">//</span> THE NEXT GENERATION OF PRODUCTIVITY',
            slogan: 'SHEER ARTIFICIAL INTELLIGENCE.',
            lead: 'Engineered for speed. Crafted with architectural discipline. Experience uncompromising AI synthesis, code refactoring, and data intelligence in one distilled workspace.',
            statement: 'UNCOMPROMISING PRECISION \u2022 38MS ZERO-LATENCY STREAMING \u2022 SHEER PERFORMANCE \u2022 20+ LANGUAGES'
        },
        id: {
            eyebrow: '<span class="eyebrow-accent">//</span> GENERASI BERIKUTNYA DARI PRODUKTIVITAS',
            slogan: 'KECERDASAN BUATAN MURNI.',
            lead: 'Dirancang untuk kecepatan. Dibuat dengan disiplin arsitektur. Rasakan sintesis AI tanpa kompromi, refaktor kode, dan kecerdasan data dalam satu ruang kerja ringkas.',
            statement: 'PRESISI TANPA KOMPROMI \u2022 STREAMING LATENSI NOL 38MS \u2022 PERFORMA MURNI \u2022 20+ BAHASA'
        }
    },
    {
        en: {
            eyebrow: '<span class="eyebrow-accent">//</span> ARCHITECTURAL PRECISION & PERFORMANCE',
            slogan: 'THE ULTIMATE INTELLIGENCE MACHINE.',
            lead: 'Raw neural compute meets distilled luxury design. Accelerate technical writing, full-stack debugging, and multidimensional data translation with sub-50ms latency.',
            statement: 'DISTILLED ARCHITECTURE \u2022 ZERO-COMPROMISE SPEED \u2022 MULTIMODAL INTELLIGENCE \u2022 ENTERPRISE SLA'
        },
        id: {
            eyebrow: '<span class="eyebrow-accent">//</span> PRESISI & PERFORMA ARSITEKTURAL',
            slogan: 'MESIN KECERDASAN MUTAKHIR.',
            lead: 'Komputasi neural mentah berpadu desain mewah minimalis. Akselerasi penulisan teknis, debugging full-stack, dan penerjemahan data multidimensi dengan latensi sub-50ms.',
            statement: 'ARSITEKTUR RINGKAS \u2022 KECEPATAN TANPA KOMPROMI \u2022 KECERDASAN MULTIMODAL \u2022 SLA ENTERPRISE'
        }
    },
    {
        en: {
            eyebrow: '<span class="eyebrow-accent">//</span> DESIGNED FOR SPEED // BUILT FOR MASTERY',
            slogan: 'UNCOMPROMISING SPEED. ABSOLUTE CLARITY.',
            lead: 'An austere command center engineered for developers, architects, and thinkers who demand pure execution without cognitive noise.',
            statement: 'HIGH-DENSITY TOOLS \u2022 AUSTERE MONOCHROME \u2022 ZERO DROPPED FRAMES \u2022 REAL-TIME EDGE COMPUTING'
        },
        id: {
            eyebrow: '<span class="eyebrow-accent">//</span> DIRANCANG UNTUK KECEPATAN // DIBANGUN UNTUK PENGUASAAN',
            slogan: 'KECEPATAN TANPA KOMPROMI. KEJELASAN MUTLAK.',
            lead: 'Pusat komando terpadu yang dirancang bagi developer, arsitek, dan pemikir yang menuntut eksekusi murni tanpa gangguan kognitif.',
            statement: 'ALAT DENSITAS TINGGI \u2022 MONOKROM AUSTER \u2022 NOL FRAME HILANG \u2022 EDGE COMPUTING REAL-TIME'
        }
    },
    {
        en: {
            eyebrow: '<span class="eyebrow-accent">//</span> THE ART OF PURE INTELLIGENCE',
            slogan: 'DESIGNED FOR THOUGHT. CRAFTED FOR SPEED.',
            lead: 'Every interaction is calibrated for high throughput. Synthesize complex documents, audit architectures, and translate dialects seamlessly.',
            statement: '300-WEIGHT TYPOGRAPHY \u2022 0PX GEOMETRY \u2022 ERGONOMIC CONTROLS \u2022 INSTANT SYNTHESIS'
        },
        id: {
            eyebrow: '<span class="eyebrow-accent">//</span> SENI KECERDASAN MURNI',
            slogan: 'DIRANCANG UNTUK BERPIKIR. DIBUAT UNTUK KECEPATAN.',
            lead: 'Setiap interaksi dikalibrasi untuk throughput tinggi. Sintesis dokumen kompleks, audit arsitektur sistem, dan terjemahkan dialek dengan mulus.',
            statement: 'TIPOGRAFI BOBOT 300 \u2022 GEOMETRI 0PX \u2022 KONTROL ERGONOMIS \u2022 SINTESIS INSTAN'
        }
    },
    {
        en: {
            eyebrow: '<span class="eyebrow-accent">//</span> AUTONOMOUS AI AT SCALE',
            slogan: 'FORWARD THINKING. POWERFUL BY NATURE.',
            lead: 'Harness next-generation generative intelligence structured inside a minimalist, distraction-free environment built for modern teams.',
            statement: '99.99% UPTIME SLA \u2022 14.8M DAILY INVOCATIONS \u2022 DISTRIBUTED EDGE NODES \u2022 SUB-50MS LATENCY'
        },
        id: {
            eyebrow: '<span class="eyebrow-accent">//</span> AI OTONOM PADA SKALA BESAR',
            slogan: 'BERPIKIR KE DEPAN. TANGGUH SECARA ALAMI.',
            lead: 'Manfaatkan kecerdasan generatif generasi berikutnya dalam lingkungan minimalis bebas gangguan yang dibuat untuk tim modern.',
            statement: 'SLA WAKTU AKTIF 99.99% \u2022 14.8JT PANGGILAN HARIAN \u2022 NODE EDGE TERDISTRIBUSI \u2022 LATENSI SUB-50MS'
        }
    },
    {
        en: {
            eyebrow: '<span class="eyebrow-accent">//</span> HIGH-THROUGHPUT COMMAND CENTER',
            slogan: 'SPEED. PRECISION. SHEER DOMINANCE.',
            lead: 'Transform complicated workflows into lightning-fast execution with our dedicated suite of high-density AI and cybersecurity instruments.',
            statement: 'PRECISION CRAFTSMANSHIP \u2022 CARBON MONOCHROME \u2022 SECURE AI SUITE \u2022 NEXT-GEN REASONING'
        },
        id: {
            eyebrow: '<span class="eyebrow-accent">//</span> PUSAT KOMANDO THROUGHPUT TINGGI',
            slogan: 'KECEPATAN. PRESISI. KEUNGGULAN MUTLAK.',
            lead: 'Ubah alur kerja rumit menjadi eksekusi secepat kilat dengan rangkaian instrumen AI dan keamanan siber berdensitas tinggi kami.',
            statement: 'KERAJINAN PRESISI \u2022 MONOKROM KARBON \u2022 RANGKAIAN AI AMAN \u2022 PENALARAN GENERASI BERIKUTNYA'
        }
    },
    {
        en: {
            eyebrow: '<span class="eyebrow-accent">//</span> NEXT-GEN COGNITIVE WORKSPACE',
            slogan: 'PURE PERFORMANCE. ZERO DISTRACTION.',
            lead: 'Streamline code generation, deep multi-source research, and document distillation in an interface where the intelligence takes center stage.',
            statement: 'ZERO DROP SHADOWS \u2022 FOG SURFACE POLARITY \u2022 CARBON FRAMEWORK \u2022 INSTANT SYNTHESIS'
        },
        id: {
            eyebrow: '<span class="eyebrow-accent">//</span> RUANG KERJA KOGNITIF GENERASI BERIKUTNYA',
            slogan: 'PERFORMA MURNI. NOL GANGGUAN.',
            lead: 'Sederhanakan pembuatan kode, riset multi-sumber mendalam, dan distilasi dokumen dalam antarmuka tempat kecerdasan menjadi pusat perhatian.',
            statement: 'BEBAS BAYANGAN \u2022 POLARITAS PERMUKAAN FOG \u2022 FRAMEWORK KARBON \u2022 SINTESIS INSTAN'
        }
    },
    {
        en: {
            eyebrow: '<span class="eyebrow-accent">//</span> MINIMALIST LUXURY COMPUTING',
            slogan: 'THE TYPOGRAPHIC FRAME FOR INTELLIGENCE.',
            lead: 'Architectural typography meets heavy-duty neural processing. Built for professionals who value austere design and extreme responsiveness.',
            statement: 'AUTOMOTIVE LUXURY DESIGN \u2022 SUB-50MS STREAMING \u2022 ZERO LATENCY \u2022 20+ LANGUAGES'
        },
        id: {
            eyebrow: '<span class="eyebrow-accent">//</span> KOMPUTASI MEWAH MINIMALIS',
            slogan: 'BINGKAI TIPOGRAFI UNTUK KECERDASAN.',
            lead: 'Tipografi arsitektural berpadu pemrosesan neural tugas berat. Dibangun untuk profesional yang menghargai desain bersih dan responsivitas ekstrem.',
            statement: 'DESAIN MEWAH OTOMOTIF \u2022 STREAMING SUB-50MS \u2022 LATENSI NOL \u2022 20+ BAHASA'
        }
    }
];

// Get current language
function getLang() {
    return localStorage.getItem('nexus_lang') || 'en';
}

// Get translation string
function t(key) {
    const lang = getLang();
    return translations[lang]?.[key] || translations['en']?.[key] || key;
}

// Update current active slogan on home.html
function updateHomeSlogan(lang) {
    const eyebrowEl = document.getElementById('sloganEyebrow');
    const headingEl = document.getElementById('sloganHeading');
    const leadEl = document.getElementById('sloganLead');
    const statementEl = document.getElementById('statementText');

    if (!headingEl) return;

    let idx = parseInt(sessionStorage.getItem('nexus_slogan_idx') || '0', 10);
    if (isNaN(idx) || idx < 0 || idx >= dynamicSlogansMatrix.length) {
        idx = 0;
    }

    const item = dynamicSlogansMatrix[idx][lang] || dynamicSlogansMatrix[idx]['en'];
    if (eyebrowEl) eyebrowEl.innerHTML = item.eyebrow;
    if (headingEl) headingEl.textContent = item.slogan;
    if (leadEl) leadEl.textContent = item.lead;
    if (statementEl) statementEl.textContent = item.statement;
}

// Apply translations to all elements with data-i18n
function applyTranslations() {
    const lang = getLang();
    
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        const text = t(key);
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
            el.placeholder = text;
        } else {
            el.textContent = text;
        }
    });

    // Update lang attribute on html
    document.documentElement.lang = lang;

    // Update language toggle buttons (.lang-btn)
    document.querySelectorAll('.lang-btn').forEach(btn => {
        const btnLang = btn.getAttribute('data-lang');
        btn.classList.toggle('active', btnLang === lang);
    });

    // Update footer language switcher links
    document.querySelectorAll('.bmw-footer-lang-link').forEach(link => {
        const onclickAttr = link.getAttribute('onclick') || '';
        link.classList.toggle('active', onclickAttr.includes(`'${lang}'`));
    });

    // Update dynamic home slogan if present
    updateHomeSlogan(lang);
}

// Switch language between English and Indonesian
function setLanguage(lang) {
    // Only support en and id; for other clicks default to en or id
    if (lang !== 'en' && lang !== 'id') {
        lang = 'en';
    }
    localStorage.setItem('nexus_lang', lang);
    applyTranslations();

    // Fire custom event for reactive page elements
    window.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang } }));
}

// Apply theme state to DOM and controls
function applyTheme(theme) {
    const isDark = theme === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');

    // Update all theme toggle icons
    document.querySelectorAll('.theme-toggle-icon').forEach(icon => {
        icon.className = `bx ${isDark ? 'bx-sun' : 'bx-moon'} theme-toggle-icon`;
    });

    const toggle = document.getElementById('darkModeToggle');
    if (toggle) toggle.checked = isDark;

    const btn = document.getElementById('themeToggle');
    if (btn && btn.querySelector('i')) {
        btn.querySelector('i').className = `bx ${isDark ? 'bx-sun' : 'bx-moon'}`;
    }

    // Dispatch global event for animated canvas and reactive listeners
    window.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme: isDark ? 'dark' : 'light', isDark } }));
}

// Init theme: default is dark theme
function initTheme() {
    const saved = localStorage.getItem('nexus_theme');
    const activeTheme = saved ? saved : 'dark';
    applyTheme(activeTheme);

    if (window.matchMedia) {
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
            const currentSaved = localStorage.getItem('nexus_theme');
            if (!currentSaved) {
                applyTheme('dark');
            }
        });
    }
}

// Toggle theme globally
function toggleThemeGlobal() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const nextTheme = isDark ? 'light' : 'dark';
    localStorage.setItem('nexus_theme', nextTheme);
    applyTheme(nextTheme);
}

// Initialize on page load
initTheme();
document.addEventListener('DOMContentLoaded', () => {
    applyTranslations();
    initTheme();
});

