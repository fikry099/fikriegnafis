# PRD: Interactive 3D Workspace Portfolio (Fikri Egnafis)

## 1. Gambaran Umum Proyek
Website portofolio interaktif berbasis web 3D (*Point-and-Click Isometric Room*) yang memungkinkan pengunjung mengeksplorasi ruang kerja *developer* secara bebas (memutar, *zoom*, dan mengklik objek 3D). Tidak hanya *scrollytelling* pasif, setiap objek utama berfungsi sebagai pintu masuk ke informasi portofolio.

- **Target Pengguna:** Recruiter, klien, dosen/reviewer kompetisi, dan sesama developer.
- **Konsep Arsitektur:** 100% Frontend SPA Statis (tanpa backend/database terpisah). Semua data portofolio disimpan di file lokal `src/data/portfolio.ts`.
- **Target Hosting:** Static build (`dist/`) di VPS (Nginx) atau Vercel/Cloudflare Pages.

## 2. Tech Stack & Dependencies
- **Core:** React + Vite + TypeScript
- **Styling UI:** Tailwind CSS + `lucide-react`
- **3D Engine:** `three`, `@react-three/fiber` (R3F), `@react-three/drei`
- **Animasi & Transisi Kamera:** `gsap`
- **State Management:** `zustand`
- **Post-Processing (Opsional):** `@react-three/postprocessing` (efek Bloom tipis)
- **Form Kontak (Opsional):** EmailJS / Formspree / Web3Forms

## 3. Estetika Visual & Pencahayaan (Art Direction)
- **Gaya:** Low-poly stylized, sudut ruangan *isometric* (potongan 2 dinding berbentuk huruf L + lantai).
- **Suasana (Vibe):** *Cozy night setup* (sore menjelang malam) agar objek interaktif yang menyala langsung menonjol.
- **Palet Warna:**
  - Dinding & lantai: Netral gelap / *slate* hangat (agar tidak mencolok dan hemat mata).
  - Aksen cahaya: Hangat (kuning/amber) dari lampu meja, sejuk (cyan/biru lembut) dari layar monitor & LED strip belakang meja.
- **Setup Pencahayaan (Lighting):**
  - `ambientLight`: Intensitas rendah (`0.25 - 0.35`) berwarna agak dingin.
  - `directionalLight`: Cahaya utama lembut dari sudut atas untuk membentuk kedalaman bayangan.
  - `pointLight`: Diletakkan tepat di bawah kap lampu meja (warna hangat `#ffb347`) dan satu lampu redup di sekitar layar monitor (`#60a5fa`).
  - *Best Practice:* Hindari *real-time shadow* berlebihan agar performa di laptop standar/mobile tetap 60 FPS.

## 4. Pemetaan Objek Interaktif & Konten
Setiap objek di bawah ini wajib memiliki `name` yang jelas, *cursor pointer* saat di-hover, efek *highlight/outline* tipis, serta koordinat fokus kamera tersendiri.

| ID / State | Objek 3D | Posisi di Ruangan | Aksi Saat Diklik (Konten) |
| :--- | :--- | :--- | :--- |
| `overview` | Seluruh Ruangan | Sudut kamera *isometric* atas | Menampilkan ruangan penuh, `OrbitControls` aktif. |
| `monitor` | Dual Monitor / Ultrawide | Tengah meja kerja | **Proyek & Studi Kasus:** AUTOBAS (`basbengkel.my.id`), Gerabah.AI, POS Pesona, Aplikasi Logistik Bencana (Juara 4 APHacton APTIKOMFEST 2026). |
| `corkboard` | Papan Mading / Pegboard | Dinding kiri | **Sertifikat & Pencapaian:** Galeri/modal resolusi tinggi (APHacton 2026, CODE 6.0 AMCC, Dicoding, GemasTIK). |
| `phone` | Smartphone di Stand | Atas meja (sebelah kanan) | **About Me & Kontak:** Profil singkat (Mahasiswa Sistem Informasi UNJAYA), link GitHub (`fikry099`), LinkedIn, Email, Download CV. |
| `server` | Rak Mini / Server PC | Samping meja / pojok | **Tech Stack & Skills:** Pengelompokan Web/Backend (Laravel, PHP, Node.js, Prisma, MySQL, PostgreSQL, React, Vite), DevOps (Linux VPS, Nginx, PM2), UI/UX & Data (Figma, FigJam, Python, ML/Random Forest). |
| `map` | Poster / Peta Dinding | Dinding belakang | **Perjalanan / Timeline:** Riwayat kuliah, organisasi, dan kompetisi (berbasis di Yogyakarta). |

### Objek Pemanis (Non-Interaktif)
- Cangkir kopi (dengan animasi partikel uap tipis opsional)
- Lampu meja dengan warna hangat
- Tanaman hias *low-poly* kecil di sudut rak
- Kursi kerja yang sedikit miring
- Detail personal branding: logo/teks kecil **"codelight"** atau **"cl"** di casing PC/dinding.

## 5. UX, Navigasi & Interaksi
1. **OrbitControls (Saat `overview`):**
   - Pengunjung bisa memutar, menggeser, dan *zoom* ruangan secara bebas.
   - Batasi sudut: `maxPolarAngle={Math.PI / 2}` (tidak tembus lantai) dan atur `minDistance` / `maxDistance`.
2. **Focus Mode (Saat objek diklik):**
   - `OrbitControls` dinonaktifkan sementara.
   - Gunakan `gsap.to` untuk menggerakkan `camera.position` dan `controls.target` menuju koordinat preset objek secara mulus.
   - Tampilkan UI konten (menggunakan `<Html transform>` yang menempel di layar 3D atau panel overlay *glassmorphism* di layar).
3. **Quick Navigation Bar (Wajib):**
   - Baris menu minimalis di bagian bawah layar: `Proyek` | `Sertifikat` | `Skills` | `About` | `Timeline` | `Reset View`.
   - Memudahkan pengunjung/recruiter yang ingin langsung melompat ke informasi tanpa mencari objek 3D.
4. **Tombol Kembali / Escape:**
   - Tombol `Kembali` di layar dan *listener* keyboard `Escape` untuk mengembalikan `activeTarget` ke `overview`.
5. **Loading Screen:**
   - Gunakan `<Suspense>` + `useProgress` untuk menampilkan persentase *loading* yang rapi sebelum ruangan 3D muncul.

## 6. Strategi Aset 3D
- **Fase 1 (Prototype / Procedural):** Bangun seluruh ruangan, meja, monitor, papan mading, HP, dan rak server menggunakan geometri dasar Three.js (`boxGeometry`, `planeGeometry`, `cylinderGeometry`) langsung di kode React agar interaksi & transisi kamera bisa langsung diuji.
- **Fase 2 (Enhancement / Hybrid):** Ganti atau tambahkan objek pemanis (kursi, cangkir kopi, tanaman) menggunakan file `.glb` ringan (kompresi Draco, total ukuran < 5 MB) yang diambil dari Poly.pizza/Sketchfab atau di-generate lewat AI 3D generator (Meshy/Tripo3D).
- **Integrasi `.glb`:** Gunakan `npx gltfjsx public/models/<nama-file>.glb --types` untuk mengonversi model menjadi komponen React.

## 7. Struktur Folder yang Disarankan
```text
src/
├── components/
│   ├── canvas/
│   │   ├── RoomScene.tsx       # Lighting, OrbitControls, CameraController
│   │   ├── InteractiveProps.tsx# Monitor, Corkboard, Phone, Server, Map
│   │   └── DecorativeProps.tsx # Meja, kursi, lampu, tanaman, kopi
│   └── ui/
│       ├── BottomNav.tsx       # Quick Navigation Bar
│       ├── LoadingScreen.tsx   # Overlay persentase loading
│       └── DetailModal.tsx     # Modal zoom sertifikat / panel konten
├── data/
│   └── portfolio.ts            # Data proyek, sertifikat, skills, about
├── store/
│   └── useSceneStore.ts        # Zustand store (activeTarget, hoveredItem)
├── types/
│   └── portfolio.ts
└── App.tsx