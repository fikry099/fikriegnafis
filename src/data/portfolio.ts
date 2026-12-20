import type { PortfolioData } from '../types/portfolio'

export const portfolio: PortfolioData = {
  projects: [
    {
      id: 'autobas',
      name: 'AUTOBAS',
      role: 'Lead / Full-Stack Developer',
      year: 2026,
      status: 'Live · Real Client',
      logo: '/images/projects/pos-bas.png',
      summary:
        'Sistem manajemen bengkel berbasis Progressive Web App (PWA) untuk Bengkel Bekti Auto Solution yang dilengkapi notifikasi WhatsApp real-time bagi pelanggan.',
      highlights: [
        'Digitalisasi alur servis, antrean, dan pencatatan transaksi bengkel secara real-time.',
        'Integrasi notifikasi otomatis ke WhatsApp pelanggan saat status pengerjaan diperbarui.',
        'Diuji langsung di lapangan (UAT) dan aktif digunakan pada domain basbengkel.my.id.',
      ],
      techStack: ['Laravel', 'React', 'MySQL', 'PWA', 'WhatsApp API'],
      demoUrl: 'https://basbengkel.my.id',
      repoUrl: null,
    },
    {
      id: 'pos-wan',
      name: 'POS WAN',
      role: null,
      year: null,
      status: 'Live · Used by UMKM',
      logo: '/images/projects/pos-wan.png',
      summary:
        'Sistem Point of Sale (kasir) khusus UMKM konter pulsa yang disesuaikan penuh dengan alur kerja pemilik usaha, dilengkapi fitur chatbot, dan sudah digunakan secara nyata.',
      highlights: [
        'Kustomisasi alur transaksi dan manajemen stok sesuai kebutuhan spesifik konter pulsa.',
        'Dilengkapi integrasi chatbot untuk membantu interaksi dan operasional harian.',
        'Sudah diimplementasikan dan aktif digunakan secara nyata oleh pengguna.',
      ],
      techStack: ['Laravel (Full-Stack)', 'MySQL', 'Chatbot'],
      demoUrl: null,
      repoUrl: null,
    },
    {
      id: 'rescue-log',
      name: 'Rescue Log',
      role: null,
      year: 2026,
      status: 'Juara 4 APHacton APTIKOMFEST 2026',
      logo: '/images/projects/rescue-log.png',
      summary:
        'Platform tanggap darurat dan distribusi logistik bencana berbasis data real-time BMKG dengan prediksi kebutuhan pengungsi menggunakan Machine Learning.',
      highlights: [
        'Integrasi API BMKG untuk menangkap kejadian bencana secara real-time serta mengaktifkan pos komando dan posko kecil.',
        'Model Machine Learning untuk memprediksi jenis dan jumlah bantuan berdasarkan kondisi bencana dan jumlah pengungsi.',
        'Sistem tracking penyaluran logistik transparan untuk memantau status bantuan dan mencegah penyelewengan.',
      ],
      techStack: ['API BMKG', 'Machine Learning', 'Web App'],
      demoUrl: null,
      repoUrl: null,
    },
    {
      id: 'coop-flow',
      name: 'Coop-Flow',
      role: null,
      year: null,
      status: 'Full-Stack · ML & GIS',
      logo: '/images/projects/coop-flow.png',
      summary:
        'Sistem manajemen distribusi pupuk untuk KDMP yang memadukan pemetaan spasial (GIS) dan Machine Learning guna mengoptimalkan alokasi pupuk petani.',
      highlights: [
        'Mengatasi masalah distribusi pupuk agar lebih tepat sasaran dan transparan.',
        'Model Machine Learning untuk memprediksi kebutuhan pupuk petani berdasarkan luas dan kondisi lahan.',
        'Visualisasi geografis berbasis GIS untuk pemetaan lahan dan jalur distribusi.',
      ],
      techStack: ['Laravel', 'React', 'Machine Learning', 'GIS'],
      demoUrl: null,
      repoUrl: null,
    },
    {
      id: 'gerabah-ai',
      name: 'Gerabah.AI',
      role: null,
      year: null,
      status: 'AI · Techcomfest',
      logo: '/images/projects/gerabah-ai.png',
      summary:
        'Platform berbasis AI yang membantu pelanggan memvisualisasikan desain bentuk gerabah kustom langsung dari prompt teks menggunakan LLM Gemini.',
      highlights: [
        'Memanfaatkan integrasi Google Gemini LLM untuk menerjemahkan deskripsi pelanggan menjadi konsep visual gerabah.',
        'Arsitektur full-stack modern dengan kombinasi Laravel dan React.',
        'Mempermudah komunikasi ide desain antara pembeli dan pengrajin gerabah.',
      ],
      techStack: ['Laravel', 'React', 'Google Gemini LLM'],
      demoUrl: 'https://gerabahai.marruf.tech',
      repoUrl: null,
    },
    {
      id: 'pos-pesona',
      name: 'POS Pesona',
      role: null,
      year: null,
      status: 'UMKM · ML Forecasting',
      logo: '/images/projects/pos-pesona.png',
      summary:
        'Sistem Point of Sale (kasir) yang dikustomisasi untuk warung makan ayam geprek, dilengkapi prediksi stok harian berbasis Machine Learning.',
      highlights: [
        'Alur kasir dan pencatatan pesanan yang disesuaikan dengan kebutuhan operasional warung makan.',
        'Fitur Machine Learning untuk memprediksi kebutuhan stok hari berikutnya guna meminimalisir bahan terbuang (food waste).',
        'Di-deploy pada Linux VPS menggunakan Node.js, Prisma ORM, MySQL, dan PM2.',
      ],
      techStack: ['Node.js', 'Prisma', 'MySQL', 'PM2', 'Machine Learning'],
      demoUrl: null,
      repoUrl: null,
    },
    {
      id: 'dibyo-lurik',
      name: 'Dibyo Lurik',
      role: null,
      year: null,
      status: 'Internal System · Custom Canvas',
      logo: '/images/projects/dibyo-lurik.png',
      summary:
        'Sistem internal untuk rumah produksi kain lurik yang dilengkapi fitur interaktif combine dan custom motif langsung pada tampilan pengguna menggunakan HTML5 Canvas.',
      highlights: [
        'Digitalisasi kebutuhan dan operasional internal rumah produksi kain lurik.',
        'Fitur combine dan custom motif kain secara interaktif di browser berbasis HTML5 Canvas.',
        'Dibangun dengan arsitektur full-stack menggunakan kombinasi Laravel dan React.',
      ],
      techStack: ['Laravel', 'React', 'HTML5 Canvas'],
      demoUrl: null,
      repoUrl: null,
    },
  ],
  certificates: [
    {
      id: 'jogja-ai-innovation-sprint-2026',
      name: 'Jogja AI Innovation Sprint 2026',
      issuer: 'Ai Connect · Telkom AI Center of Excellence · Danantara Indonesia',
      date: 'Desember 2026',
      category: 'Juara 1',
      description:
        'Meraih Juara 1 dalam membangun solusi AI untuk memangkas waktu administrasi UMKM Jogja di Garuda Spark Innovation Hub Jogja.',
      image: '/images/certificates/juara1-jogja-ai-2026.png',
    },
    {
      id: 'indoceiss-web-design-2026',
      name: 'Web Design — Rakernas IndoCEISS 2026',
      issuer: 'IndoCEISS · Kompetisi Nasional',
      date: 'Juli 2026',
      category: 'Juara 1',
      description:
        'Meraih Juara 1 kompetisi nasional Web Design dengan tim "Awas Ada Randi" (UNJAYA) bertema "Digital Innovation and Creative Intelligence for Sustainable Future".',
      image: '/images/certificates/juara1-indoceiss-2026.png',
    },
    {
      id: 'code-6-software-development-2026',
      name: 'Juara 3 Software Development — CODE 6.0',
      issuer: 'Universitas Amikom Yogyakarta',
      date: 'Agustus 2026',
      category: 'Juara 3',
      certificateNumber: '4062/S-KMHS/AMIKOM/IX/2026',
      description:
        'Meraih Juara 3 cabang lomba Software Development pada ajang Competition of Developer (CODE 6.0) yang diselenggarakan di Universitas Amikom Yogyakarta.',
      image: '/images/certificates/juara3-code6-2026.png',
    },
    {
      id: 'aphacton-2026',
      name: 'APHacton (APTIKOM Hackathon) 2026',
      issuer: 'APTIKOM · APTIKOMFEST 2026',
      date: 'Oktober 2026',
      category: 'Finalis Nasional',
      description:
        'Lolos sebagai Finalis dalam cabang lomba hackathon nasional APHacton pada rangkaian APTIKOMFEST 2026.',
      image: '/images/certificates/finalis-aphacton-2026.png',
    },
    {
      id: 'revou-intro-software-engineering-2025',
      name: 'Intro to Software Engineering',
      issuer: 'RevoU Coding Camp',
      date: 'Desember 2025',
      category: 'Pelatihan',
      description:
        'Menyelesaikan kursus daring bersertifikat selama 1 minggu mengenai dasar-dasar rekayasa perangkat lunak.',
      image: '/images/certificates/revou-intro-se-2025.png',
    },
    {
      id: 'ai-talks-ux-ai-2025',
      name: 'AI Talks: UX in the Age of AI',
      issuer: 'Devcode & GetHired',
      date: 'Oktober 2025',
      category: 'Workshop',
      description:
        'Mempelajari pemanfaatan kecerdasan buatan (AI) untuk meningkatkan pengalaman pengguna (UI/UX).',
      image: '/images/certificates/devcode-ai-ux-2025.png',
    },
  ],
  skillGroups: [
    {
      id: 'frontend',
      name: 'Frontend',
      icon: 'frontend',
      skills: [
        'React',
        'Vite',
        'TypeScript',
        'Tailwind CSS',
        'HTML5 Canvas',
        'PWA',
      ],
    },
    {
      id: 'backend-database',
      name: 'Backend & Database',
      icon: 'backend',
      skills: [
        'Laravel',
        'PHP',
        'Node.js',
        'Prisma',
        'MySQL',
        'PostgreSQL',
      ],
    },
    {
      id: 'ai-data-gis',
      name: 'AI, Data & GIS',
      icon: 'ai',
      skills: [
        'Python',
        'Google Gemini LLM',
        'Machine Learning',
        'Random Forest',
        'GIS',
      ],
    },
    {
      id: 'api-integration',
      name: 'API & Integrasi',
      icon: 'api',
      skills: ['WhatsApp API', 'REST API', 'API BMKG', 'Chatbot'],
    },
    {
      id: 'devops-tools',
      name: 'DevOps & Tools',
      icon: 'tools',
      skills: ['Linux VPS', 'Nginx', 'PM2', 'Git', 'Figma', 'FigJam'],
    },
  ],
  profile: {
    name: 'Fikri Egnafis',
    role: 'Full-Stack Developer',
    organization: 'Mahasiswa Sistem Informasi UNJAYA',
    location: 'Yogyakarta, Indonesia',
    summary: [
      'Saya Fikri Egnafis, mahasiswa Sistem Informasi di Universitas Jenderal Achmad Yani Yogyakarta (UNJAYA) dengan ketertarikan kuat pada pengembangan perangkat lunak dan solusi digital end-to-end. Sejak semester awal, saya aktif membangun kompetensi praktis di bidang full-stack web development, arsitektur database, integrasi API, hingga deployment server secara mandiri.',
      'Didorong oleh rasa ingin tahu yang tinggi dan kebiasaan belajar langsung lewat praktik, saya terbiasa mengeksekusi kebutuhan nyata menjadi sistem yang rapi, fungsional, dan siap digunakan.',
    ],
    interests: [
      'Full-Stack Web',
      'System & API',
      'VPS Deployment',
      'UI/UX',
      'Data & ML',
    ],
    links: [
      {
        label: 'GitHub',
        kind: 'github',
        url: 'https://github.com/fikry099',
      },
      {
        label: 'LinkedIn',
        kind: 'linkedin',
        url: 'https://www.linkedin.com/in/fikriegnafis/',
      },
      {
        label: 'fikryyeg@gmail.com',
        kind: 'email',
        url: 'fikryyeg@gmail.com',
      },
      {
        label: '089692721400',
        kind: 'phone',
        url: '+6289692721400',
      },
      {
        label: 'Download CV',
        kind: 'cv',
        url: null,
      },
    ],
  },
  experiences: [
    {
      id: 'codelight-director',
      role: 'Direktur',
      organization: 'Codelight',
      period: '2026 – Sekarang',
      type: 'Kepemimpinan',
      summary:
        'Memimpin arah teknis, pengembangan produk, dan kolaborasi tim di lingkungan startup Codelight.',
      highlights: [
        'Mengarahkan visi, strategi, dan eksekusi pengembangan solusi digital bersama tim.',
        'Mengelola kolaborasi lintas peran mulai dari perancangan produk, teknis, hingga pengiriman solusi ke pengguna.',
        'Membangun budaya kerja yang adaptif dan berorientasi pada dampak nyata di lingkungan startup.',
      ],
    },
    {
      id: 'autobas',
      role: 'Lead / Full-Stack Developer',
      organization:
        'AUTOBAS (Kelompok UNITRA × Bengkel Bekti Auto Solution)',
      period: '2026',
      type: 'Proyek Klien',
      summary:
        'Memimpin pengembangan solusi digital untuk kebutuhan operasional Bengkel Bekti Auto Solution melalui proyek klien/PJBL.',
      highlights: [
        'Melakukan observasi lapangan dan wawancara kebutuhan langsung bersama pemilik bengkel di Sleman.',
        'Merancang dan mengembangkan sistem manajemen bengkel berbasis PWA dengan integrasi WhatsApp real-time.',
        'Menyusun dokumen UAT (User Acceptance Testing) dan melakukan deployment aplikasi ke basbengkel.my.id.',
      ],
    },
    {
      id: 'freelance-umkm',
      role: 'Freelance Full-Stack Developer',
      organization: 'Solusi Digital UMKM',
      period: '2026',
      type: 'Freelance',
      summary:
        'Merancang, mengustomisasi, dan men-deploy sistem informasi berbasis web yang disesuaikan langsung dengan kebutuhan operasional UMKM dan rumah produksi.',
      highlights: [
        'Mengembangkan dan mengimplementasikan sistem kasir (POS) khusus konter pulsa lengkap dengan fitur chatbot yang digunakan secara nyata oleh pengguna (POS WAN).',
        'Membangun aplikasi POS untuk warung makan ayam geprek dilengkapi prediksi stok harian berbasis Machine Learning guna meminimalisir food waste (POS Pesona).',
        'Merancang sistem internal rumah produksi kain lurik dengan fitur interaktif combine dan custom motif berbasis HTML5 Canvas (Dibyo Lurik).',
      ],
    },
    {
      id: 'jogja-ai-innovation-sprint-2026',
      role: 'AI & Full-Stack Developer',
      organization: 'Jogja AI Innovation Sprint 2026',
      period: 'Des 2026',
      type: 'Kompetisi',
      summary:
        'Berpartisipasi dalam sprint inovasi AI di Garuda Spark Innovation Hub Jogja untuk memecahkan masalah efisiensi administrasi UMKM.',
      highlights: [
        'Meraih Juara 1 dalam membangun solusi AI yang memangkas waktu administrasi UMKM di Yogyakarta.',
        'Berkolaborasi secara intensif dalam merancang prototipe hingga presentasi produk di hadapan juri dan kolaborator industri.',
      ],
    },
    {
      id: 'aphacton-aptikomfest-2026',
      role: 'Team Member',
      organization: 'APHacton APTIKOMFEST 2026 (Tim UNJAYA)',
      period: 'Okt 2026',
      type: 'Kompetisi',
      summary:
        'Berkolaborasi dalam hackathon nasional untuk merancang platform tanggap darurat dan distribusi logistik bencana (Rescue Log).',
      highlights: [
        'Mengintegrasikan data bencana real-time dari API BMKG serta model Machine Learning untuk estimasi kebutuhan pengungsi.',
        'Berhasil lolos sebagai Finalis Nasional pada ajang APTIKOMFEST 2026.',
      ],
    },
    {
      id: 'indoceiss-rakernas-2026',
      role: 'Web Designer & Developer',
      organization: 'Rakernas IndoCEISS 2026 (Tim "Awas Ada Randi")',
      period: 'Jul 2026',
      type: 'Kompetisi',
      summary:
        'Mewakili UNJAYA dalam kompetisi nasional bertema "Digital Innovation and Creative Intelligence for Sustainable Future".',
      highlights: [
        'Meraih Juara 1 kategori Web Design tingkat nasional.',
        'Mengoptimalkan desain antarmuka modern, responsif, dan pengalaman pengguna yang intuitif.',
      ],
    },
  ],
}
