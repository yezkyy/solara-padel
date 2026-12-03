# Solara Padel — Website Klub Padel Premium

Solara Padel adalah brand klub olahraga padel fiktif modern di Indonesia. Website ini dikembangkan sebagai landing page kelas atas dengan estetika editorial, tipografi tegas, rounded modern cards, dan visual fotografi padel realistis dengan dominasi palet warna maroon (`#6E1F35`), deep maroon (`#481323`), dan putih.

---

## 1. Deskripsi Proyek

Landing page ini menyediakan pengalaman interaktif menyeluruh untuk memperkenalkan Solara Padel kepada calon anggota:
- **Hero Section**: Headline impresif *"KUASAI SETIAP PUKULAN."* dengan efek reveal per-kata, parallax ringan, dan trust badges standar Federasi Padel Internasional (FIP).
- **Program Latihan**: Kurikulum berjenjang (Padel Pemula, Latihan Kompetitif, Kelas Privat 1-on-1, dan Padel Komunitas).
- **Fasilitas Lapangan**: Presentasi dua lapangan berstandar internasional: Lapangan Utama (*Center Court*) dan Lapangan Komunitas (*Club Court*).
- **Pelatih & Instruktur**: Carousel interaktif profil pelatih bersertifikasi internasional (Raka Pratama, Maya Anindita, Lucas Mendez) dengan kontrol manual, thumbnail, dan navigasi keyboard.
- **Statistik Ekosistem**: Ringkasan demonstrasi statistik klub dalam kontras warna deep maroon.
- **Halaman Reservasi Online Terdedikasi (`/reservasi`)**: Alur konfigurasi pemesanan lapangan terstruktur (pilihan lapangan, tanggal, durasi bermain, sesi waktu, layanan sewa raket, bola, pelatih pendamping) dengan kalkulator biaya dinamis real-time dan penerbitan tiket elektronik (E-Ticket) resmi dengan kode booking unik.
- **Menu Navigasi Fullscreen**: Menu overlay layar penuh dengan transisi halus dan scroll lock aman.

---

## 2. Stack Teknologi & Package

- **Framework**: [Next.js](https://nextjs.org/) 16.4.3 (App Router + Turbopack)
- **UI Engine**: [React](https://react.dev/) 19.3.0
- **Language**: [TypeScript](https://www.typescriptlang.org/) 5
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) v4
- **Smooth Scroll**: [Lenis](https://lenis.darkroom.engineering/) (singleton client instance dengan dukungan `prefers-reduced-motion`)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Utility**: `clsx`, `tailwind-merge`

---

## 3. Struktur Folder Proyek

```text
solara-padel/
├── public/
│   ├── images/
│   │   ├── hero/
│   │   │   ├── solara-hero-desktop.jpg    # 16:9 Landscape rally di lapangan padel kaca
│   │   │   └── solara-hero-mobile.jpg     # 9:16 Portrait pemain dengan raket solid
│   │   ├── courts/
│   │   │   ├── court-main.jpg             # Lapangan Utama Panoramic FIP broadcast grade
│   │   │   └── court-community.jpg        # Lapangan Komunitas Pergola courtside
│   │   ├── coaches/
│   │   │   ├── coach-raka.jpg             # Head Coach Raka Pratama
│   │   │   ├── coach-maya.jpg             # Lead Performance Coach Maya Anindita
│   │   │   └── coach-lucas.jpg            # Master Technical Director Lucas Mendez
│   │   ├── programs/
│   │   │   └── beginner-training.jpg      # Latihan footwork & kontrol bola dinding kaca
│   │   ├── community/
│   │   │   └── padel-community.jpg        # Suasana friendly match 4 pemain di lapangan biru
│   │   └── brand/
│   │       └── padel-racket-detail.jpg    # Macro raket padel solid & bola di atas turf
│   └── logo/
│       ├── solara-logo.png                # Burgundy Padel Swoosh Emblem
│       └── solara-icon.png                # Favicon / icon brand
├── src/
│   ├── app/
│   │   ├── globals.css                    # Design tokens (maroon, deep maroon, surface, font)
│   │   ├── layout.tsx                     # Root layout, Plus Jakarta Sans font, SEO meta
│   │   ├── page.tsx                       # Landing page utama terintegrasi
│   │   ├── reservasi/
│   │   │   └── page.tsx                   # Halaman pemesanan lapangan terdedikasi & E-Ticket
│   │   └── not-found.tsx                  # Halaman 404 bertema Solara Padel
│   ├── components/
│   │   ├── layout/
│   │   │   ├── SiteHeader.tsx             # Sticky header dengan efek glass & navigasi
│   │   │   ├── SiteFooter.tsx             # Footer lengkap, kontak, & social links
│   │   │   └── FullscreenMenu.tsx         # Fullscreen overlay navigation menu
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx            # Headline reveal, parallax, & CTA ganda
│   │   │   ├── ProgramsSection.tsx        # Accordion program latihan interaktif
│   │   │   ├── FacilitiesSection.tsx      # Presentasi fasilitas lapangan & badge specs
│   │   │   ├── CoachesSection.tsx         # Carousel profil pelatih & keyboard navigation
│   │   │   ├── StatsSection.tsx           # 4 data statistik demonstrasi (deep maroon)
│   │   │   └── TestimonialsSection.tsx    # Cerita anggota komunitas Solara
│   │   ├── ui/
│   │   │   ├── Button.tsx                 # Button component (primary, secondary, outline, white)
│   │   │   ├── Eyebrow.tsx                # Tag badge penanda kategori
│   │   │   ├── SectionHeading.tsx         # Typographic standard heading
│   │   │   ├── MotionReveal.tsx           # Reusable scroll & stagger motion component
│   │   │   ├── IntroLoader.tsx            # Loader awal dengan progress bar
│   │   │   └── SmoothScrollProvider.tsx   # Singleton Lenis provider
│   ├── data/
│   │   ├── programs.ts                    # Data 4 program latihan
│   │   ├── coaches.ts                     # Data 3 pelatih fiktif
│   │   ├── facilities.ts                  # Data spesifikasi 2 fasilitas lapangan
│   │   ├── stats.ts                       # Data demonstrasi statistik klub
│   │   └── testimonials.ts                # Data 3 kutipan fiktif komunitas
│   ├── hooks/
│   │   └── useReducedMotion.ts            # Hook adaptasi prefers-reduced-motion
│   └── lib/
│       ├── utils.ts                       # Helper class merger (cn)
│       └── scroll.ts                      # Controller global Lenis instance
├── package.json
├── solara-padel-setup-guide.md            # Panduan setup & dokumentasi acuan asli
└── README.md                              # Dokumentasi proyek aktif
```

---

## 4. Cara Instalasi & Menjalankan Proyek

### Prasyarat
- Node.js versi 18 ke atas (Direkomendasikan Node.js LTS, telah diuji pada v24.16.0)
- npm (v11 ke atas)

### Instalasi Dependensi
```bash
npm install
```

### Menjalankan Server Development
```bash
npm run dev
```
Akses website melalui peramban di:
```text
http://localhost:3000
```

### Pengujian Kualitas Kode (QA)
- **TypeScript Typecheck**:
  ```bash
  npx tsc --noEmit
  ```
- **Linting (ESLint)**:
  ```bash
  npm run lint
  ```
- **Production Build**:
  ```bash
  npm run build
  ```

---

## 5. Daftar Aset Visual Solara Padel

Semua gambar dihasilkan dengan spesifikasi olahraga padel realistis (dinding kaca tempered, pagar jaring besi, turf sintetis berdensitas tinggi, dan raket padel solid berlubang tanpa senar tenis):
1. `public/images/hero/solara-hero-desktop.jpg` — Rali intens 2 pemain di lapangan kaca dengan aksen seragam burgundy (Landscape 16:9).
2. `public/images/hero/solara-hero-mobile.jpg` — Pemain memegang raket padel solid berlubang di dekat net (Portrait 9:16).
3. `public/images/courts/court-main.jpg` — Lapangan Utama Center Court berstandar kejuaraan FIP dengan arsitektur modern (Landscape 16:9).
4. `public/images/courts/court-community.jpg` — Lapangan Komunitas dengan pergola peneduh dan area relaksasi courtside (Landscape 16:9).
5. `public/images/coaches/coach-raka.jpg` — Head Coach Raka Pratama di samping enclosure kaca (Portrait 3:4).
6. `public/images/coaches/coach-maya.jpg` — Lead Performance Coach Maya Anindita (Portrait 3:4).
7. `public/images/coaches/coach-lucas.jpg` — Master Technical Director Lucas Mendez (Portrait 3:4).
8. `public/images/programs/beginner-training.jpg` — Latihan teknik adaptasi pantulan dinding kaca (Portrait 3:4).
9. `public/images/community/padel-community.jpg` — Pertandingan ramah 4 orang dengan atmosfer klub inklusif (Landscape 4:3).
10. `public/images/brand/padel-racket-detail.jpg` — Detail makro raket karbon berlubang dan bola padel di atas turf hijau (Square 1:1).
11. `public/logo/solara-logo.png` — Logo ikon Solara Padel (Burgundy Padel Swoosh Emblem).

---

## 6. Penjelasan Alur Reservasi & Demonstrasi

Sesuai rancangan UX klub padel premium:
- **Halaman Reservasi (`/reservasi`)**:
  - Konfigurator interaktif multi-langkah: pemilihan fasilitas lapangan (Lapangan Utama / Lapangan Komunitas), pemilihan tanggal & durasi bermain (1, 2, atau 3 jam), pemilihan sesi waktu, serta opsi perlengkapan ekstra (raket karbon berlubang, bola turnamen baru, coaching pendamping).
  - Ringkasan biaya otomatis (*live calculation*) dengan rincian biaya sewa, add-ons, gratis fasilitas shower/loker, dan PPN.
  - Validasi formulir memeriksa kelengkapan nama, WhatsApp, dan email.
  - Setelah dikonfirmasi, sistem menerbitkan **E-Ticket resmi** dengan kode booking unik (misal `SLR-2026-6858`), panduan kedatangan, serta opsi salin kode dan cetak tiket.
- **Data Statistik & Testimoni**:
  - Angka statistik dan cerita pemain disimpan dalam modul TypeScript terpisah (`src/data/stats.ts` dan `src/data/testimonials.ts`) dan ditandai secara transparan sebagai data demonstrasi klub.
