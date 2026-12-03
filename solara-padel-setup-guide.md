# Solara Padel --- Setup & Development Guide

**Project type:** Static marketing website\
**Framework:** Next.js App Router + TypeScript\
**Development environment:** Antigravity + Gemini 3.8\
**Language:** Bahasa Indonesia\
**Brand colors:** Maroon `#6E1F35`, white `#FFFFFF`

------------------------------------------------------------------------

## 1. Ringkasan proyek

Solara Padel adalah brand klub olahraga padel fiktif. Website dibuat
sebagai landing page premium yang terinspirasi dari struktur editorial,
motion, dan interaksi website Baseline Tennis Club & Academy dari
GetLayers.ai, tetapi seluruh identitas, copywriting, aset, dan kontennya
disesuaikan untuk Solara Padel.

### Tujuan

-   Menampilkan identitas klub padel yang premium, modern, dan sporty.
-   Menampilkan program latihan, fasilitas, statistik demonstrasi, dan
    testimoni fiktif.
-   Menyediakan interaksi frontend seperti navigasi, carousel, modal
    reservasi simulasi, dan animasi scroll.
-   Menjadi proyek frontend statis yang dapat dikembangkan tanpa
    backend.

### Batasan

-   Tidak ada database, autentikasi, API backend, payment gateway, atau
    penyimpanan booking.
-   Semua statistik, pelatih, testimoni, dan kontak adalah data
    demonstrasi.
-   Form reservasi hanya menampilkan konfirmasi simulasi dan tidak boleh
    mengklaim booking sungguhan telah tersimpan.
-   Jangan menggunakan foto tenis sebagai pengganti foto padel pada
    hasil final jika aset padel yang sesuai tersedia.

------------------------------------------------------------------------

## 2. Stack dan package

Gunakan versi stabil yang kompatibel pada saat proyek dibuat. Jangan
memaksa versi package tertentu tanpa memeriksa kompatibilitas Next.js
dan React yang digunakan.

### Package inti

  Package                   Kegunaan
  ------------------------- --------------------------------------
  `next`                    Framework aplikasi
  `react` dan `react-dom`   UI React
  `typescript`              Type safety
  `tailwindcss`             Styling responsif
  `lucide-react`            Ikon UI
  `lenis`                   Smooth scrolling
  `framer-motion`           Animasi UI kompleks, jika dibutuhkan

### Package opsional

  -----------------------------------------------------------------------
  Package                             Kapan digunakan
  ----------------------------------- -----------------------------------
  `react-hook-form`                   Form yang memiliki banyak field
                                      atau state validasi

  `zod`                               Validasi schema untuk form

  `@hookform/resolvers`               Integrasi Zod dengan React Hook
                                      Form

  `clsx`                              Menggabungkan conditional class

  `tailwind-merge`                    Menghindari konflik class Tailwind
  -----------------------------------------------------------------------

**Catatan:** CSS transitions dan Web Animations API cukup untuk banyak
interaksi sederhana. Jangan memasang package opsional jika tidak
diperlukan. Jangan memasang GSAP hanya untuk meniru animasi yang dapat
dibuat lebih sederhana dengan CSS atau Framer Motion.

------------------------------------------------------------------------

## 3. Persiapan lingkungan

Pastikan Node.js versi LTS yang kompatibel dengan versi Next.js yang
dipilih sudah terpasang. Periksa terlebih dahulu:

``` bash
node -v
npm -v
```

Gunakan npm sebagai package manager untuk menjaga setup tetap sederhana.
Jangan mencampur npm, pnpm, dan yarn dalam satu proyek.

### Membuat proyek baru

Jika belum memiliki folder proyek:

``` bash
npx create-next-app@latest solara-padel
```

Saat wizard bertanya, pilih konfigurasi yang mendukung:

-   TypeScript: Yes
-   ESLint: Yes
-   Tailwind CSS: Yes
-   `src/` directory: Yes
-   App Router: Yes
-   Import alias: `@/*`

Jika proyek sudah tersedia, jangan jalankan `create-next-app` lagi.
Periksa `package.json`, konfigurasi, dan struktur folder yang ada
sebelum melakukan perubahan.

Masuk ke folder:

``` bash
cd solara-padel
```

### Instalasi package

``` bash
npm install lucide-react lenis framer-motion
```

Jika memang membutuhkan form kompleks:

``` bash
npm install react-hook-form zod @hookform/resolvers
```

Opsional untuk pengelolaan class:

``` bash
npm install clsx tailwind-merge
```

Jangan menginstal ulang package yang sudah ada. Periksa dependency
sebelum menambahkan package.

------------------------------------------------------------------------

## 4. Menjalankan proyek

Jalankan development server:

``` bash
npm run dev
```

Buka alamat lokal yang ditampilkan terminal, biasanya:

``` text
http://localhost:3000
```

Perintah pemeriksaan umum:

``` bash
npm run lint
npx tsc --noEmit
npm run build
```

Nama script dapat berbeda bergantung pada versi Next.js dan konfigurasi
proyek. Periksa `package.json` sebelum menjalankan perintah. Jika script
`lint` tidak tersedia, gunakan perintah lint yang memang dikonfigurasi
dalam proyek.

Sebelum menyelesaikan pekerjaan, pastikan build produksi berhasil.

------------------------------------------------------------------------

## 5. Struktur folder yang direkomendasikan

Gunakan struktur modular. Sesuaikan jika proyek yang sudah ada memiliki
struktur yang baik.

``` text
solara-padel/
├── public/
│   ├── images/
│   │   ├── hero/
│   │   ├── courts/
│   │   ├── coaches/
│   │   ├── programs/
│   │   ├── testimonials/
│   │   └── brand/
│   ├── icons/
│   └── logo/
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── not-found.tsx
│   ├── components/
│   │   ├── layout/
│   │   │   ├── SiteHeader.tsx
│   │   │   ├── SiteFooter.tsx
│   │   │   └── FullscreenMenu.tsx
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx
│   │   │   ├── CoachesSection.tsx
│   │   │   ├── ProgramsSection.tsx
│   │   │   ├── FacilitiesSection.tsx
│   │   │   ├── StatsSection.tsx
│   │   │   └── TestimonialsSection.tsx
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── Eyebrow.tsx
│   │   │   ├── SectionHeading.tsx
│   │   │   ├── CarouselControls.tsx
│   │   │   └── Reveal.tsx
│   │   └── modals/
│   │       └── BookingModal.tsx
│   ├── data/
│   │   ├── programs.ts
│   │   ├── coaches.ts
│   │   ├── facilities.ts
│   │   ├── testimonials.ts
│   │   └── stats.ts
│   ├── hooks/
│   │   └── useReducedMotion.ts
│   └── lib/
│       ├── utils.ts
│       └── scroll.ts
├── .env.example
├── next.config.ts
├── package.json
└── README.md
```

Jangan membuat file kosong hanya untuk memenuhi struktur. Buat komponen
saat dibutuhkan oleh implementasi. Untuk proyek satu halaman, setiap
section sebaiknya tetap dipisah agar mudah diuji dan direvisi.

------------------------------------------------------------------------

## 6. Sistem desain

### Warna

Tetapkan CSS variables di `src/app/globals.css`:

``` css
:root {
  --background: #ffffff;
  --foreground: #252124;
  --brand: #6e1f35;
  --brand-deep: #481323;
  --surface: #f7f3f4;
  --muted: #777078;
  --border: #e8e1e4;
  --on-brand: #ffffff;

  --radius-card: 1.5rem;
  --radius-card-lg: 2rem;
  --radius-pill: 999px;
}
```

Pedoman penggunaan:

-   Maroon: CTA utama, aksen brand, footer, statistik, dan elemen
    penting.
-   Putih: latar utama dan kartu.
-   Off-white: pemisah section dan kartu alternatif.
-   Charcoal: teks utama.
-   Muted: teks pendukung.
-   Border: garis pemisah tipis.

Jangan menggunakan gradient sebagai identitas utama. Overlay gelap pada
foto boleh dipakai untuk menjaga kontras teks.

### Tipografi

Gunakan Onest atau sans-serif modern yang konsisten. Gunakan ukuran
heading responsif, line-height rapat pada headline besar, dan body text
yang mudah dibaca.

Jangan menerapkan ukuran heading yang terlalu besar di mobile sampai
menyebabkan horizontal overflow.

### Bentuk dan spacing

-   Sudut kartu: sekitar `1.5rem`.
-   Sudut section besar: sekitar `2rem`.
-   Tombol utama: pill atau rounded rectangle sesuai konteks.
-   Gunakan ruang kosong yang cukup.
-   Terapkan inset halaman konsisten pada desktop dan mobile.
-   Hindari terlalu banyak efek blur, shadow, dan dekorasi.

------------------------------------------------------------------------

## 7. Struktur halaman dan konten

Semua konten halaman menggunakan Bahasa Indonesia.

### Header

-   Logo ikon Solara Padel.
-   Navigasi: Program, Fasilitas, Tentang Kami.
-   CTA: "Reservasi Lapangan".
-   Menu fullscreen untuk mobile dan menu hamburger.

### Hero

Headline: **"Kuasai Setiap Pukulan."**

Deskripsi: "Temukan pengalaman bermain padel yang lebih seru di Solara
Padel---tempat untuk berlatih, berkompetisi, dan bertemu komunitas
baru."

CTA: - "Jelajahi Lapangan" - "Kenali Solara"

Gunakan foto padel yang kuat sebagai visual utama.

### Program

-   Padel Pemula
-   Latihan Kompetitif
-   Kelas Privat
-   Padel Komunitas

### Fasilitas

-   Lapangan Utama
-   Lapangan Komunitas

Gunakan deskripsi dan gambar yang benar-benar menggambarkan lapangan
padel.

### Statistik

Angka demonstrasi harus disimpan di `src/data/stats.ts` dan mudah
diganti. Beri komentar bahwa angka bukan data operasional nyata.

### Testimoni

Nama dan kutipan harus fiktif. Jangan menggunakan rating atau klaim
seolah-olah ulasan tersebut berasal dari pelanggan sungguhan.

### Modal reservasi

Field yang disarankan:

-   Nama lengkap
-   Email atau WhatsApp
-   Pilihan lapangan
-   Tanggal
-   Jam bermain
-   Catatan opsional

Validasi di browser. Setelah submit, tampilkan pesan bahwa ini simulasi
dan data tidak dikirim atau disimpan.

------------------------------------------------------------------------

## 8. Motion dan interaksi

### Smooth scrolling dengan Lenis

Buat satu integrasi Lenis di sisi client. Jangan menginisialisasi Lenis
berkali-kali pada komponen berbeda.

Ketentuan:

-   Gunakan satu requestAnimationFrame loop.
-   Bersihkan loop dan instance saat komponen dilepas.
-   Anchor navigation harus menuju section yang benar.
-   Hormati `prefers-reduced-motion`.
-   Matikan atau hentikan Lenis saat modal yang membutuhkan scroll lock
    terbuka.
-   Pastikan menu dan modal dapat dibuka serta ditutup tanpa membuat
    halaman terkunci.

Periksa dokumentasi versi Lenis yang terpasang sebelum implementasi,
karena API dan pola integrasi dapat berubah.

### Animasi yang diutamakan

-   Intro loader singkat.
-   Hero headline reveal per kata.
-   Reveal judul section.
-   Fade-and-rise ketika elemen memasuki viewport.
-   Parallax hero yang ringan.
-   Carousel pelatih dengan kontrol manual.
-   Hover lift dan panah yang bergerak sedikit.
-   Transisi menu fullscreen dan modal.

Gunakan CSS untuk transisi sederhana dan Framer Motion bila membutuhkan
orchestration atau animasi berbasis state yang lebih kompleks. Hindari
menggabungkan banyak engine animasi tanpa alasan.

### Aksesibilitas

-   Gunakan tombol asli untuk aksi.
-   Tambahkan `aria-label` untuk tombol ikon.
-   Gunakan `aria-expanded` pada menu.
-   Jaga fokus keyboard.
-   Modal harus memiliki `role="dialog"` dan `aria-modal="true"`.
-   Nonaktifkan animasi non-esensial saat reduced motion aktif.
-   Pastikan teks memiliki kontras yang memadai.

------------------------------------------------------------------------

## 9. Strategi gambar dengan Antigravity Gemini 3.8

Gunakan Gemini di Antigravity untuk menghasilkan gambar khusus Solara
Padel jika fitur image generation tersedia pada sesi tersebut. Hasil
gambar perlu diperiksa sebelum digunakan; jangan menganggap model selalu
menghasilkan logo, anatomi, atau detail lapangan yang benar.

### Gaya visual yang konsisten

Gunakan arahan dasar ini untuk seluruh gambar:

> Premium editorial sports photography for a fictional Indonesian padel
> club named Solara Padel. Deep burgundy brand accents, crisp white
> details, realistic padel court with glass walls and metal mesh, green
> artificial turf, professional sports photography, natural lighting,
> refined composition, contemporary premium club atmosphere, no text, no
> watermark, no logos, no gradients, no 3D render.

Jangan menambahkan semua elemen sekaligus pada setiap gambar.
Pertahankan palet dan gaya fotografi, lalu ubah subjek dan komposisi
sesuai kebutuhan gambar.

### A. Hero desktop

Prompt:

> Create a photorealistic premium editorial sports photograph for a
> high-end padel club website hero. A real padel court with green
> artificial turf, transparent glass walls, metal mesh fencing and a
> regulation net. Two adult padel players in a dynamic rally, one player
> preparing a controlled forehand. Deep burgundy accents in subtle
> sportswear details, white court lines, natural late-afternoon light,
> cinematic but realistic exposure, architectural depth, generous darker
> negative space on the left for large white website headline text, wide
> landscape composition 16:9. No text, no logos, no watermark, no tennis
> court, no tennis racket with strings.

### B. Hero mobile

Prompt:

> Photorealistic vertical editorial photograph of a premium padel club
> court. One adult padel player holding a perforated padel racket, green
> artificial turf, glass court enclosure and white net clearly visible.
> Burgundy accent in sportswear, natural daylight, sophisticated sports
> campaign photography, subject positioned in the right half with
> uncluttered space in the upper left for website text. Vertical 4:5
> composition. No text, no logos, no watermark, no tennis equipment.

### C. Fasilitas lapangan

Prompt:

> Photorealistic architectural photography of a premium modern padel
> court facility in Indonesia. Green artificial turf, regulation net,
> glass walls, black metal mesh enclosure, clean white court markings,
> burgundy accent details in the surrounding club architecture,
> carefully maintained facility, natural light, balanced perspective, no
> players blocking the court, premium editorial look, wide landscape
> composition. No text, no logos, no watermark.

### D. Pelatih

Prompt:

> Photorealistic sports editorial portrait of a fictional adult padel
> coach standing beside a real padel court, holding a perforated padel
> racket with a solid hitting surface, confident but approachable
> expression, premium athletic clothing with subtle burgundy details,
> glass walls and green turf softly visible in the background, natural
> skin texture, realistic hands and equipment, vertical portrait 3:4. No
> text, no logos, no watermark.

Buat setiap pelatih sebagai gambar terpisah dengan variasi penampilan,
pakaian, pose, dan framing. Jangan mengklaim mereka adalah individu
nyata.

### E. Detail raket dan bola

Prompt:

> Premium macro sports product photograph of a padel racket with a solid
> perforated face and a yellow padel ball, placed beside a clean white
> court line on green artificial turf. Deep burgundy accent in the
> racket design, realistic materials, crisp details, natural directional
> light, refined commercial sports photography, minimal composition, no
> tennis racket strings, no text, no logos, no watermark.

### F. Komunitas

Prompt:

> Photorealistic candid editorial photograph of four adult friends
> enjoying a recreational padel match at a modern padel club. Real
> glass-enclosed padel court, green turf, perforated padel rackets,
> natural smiles and authentic athletic movement, subtle burgundy and
> white sportswear accents, warm natural light, inclusive premium
> community atmosphere, landscape 4:3 composition. No text, no logos, no
> watermark.

### G. Kartu program latihan

Prompt:

> Photorealistic close action photograph of an adult padel player
> practicing footwork and racket control with a coach on a proper
> glass-enclosed padel court. Green artificial turf, solid perforated
> padel racket, white net, burgundy clothing accent, realistic sporting
> technique, editorial sports photography, vertical 3:4 composition. No
> text, no logos, no watermark.

### Aturan pemakaian aset

1.  Generate gambar sesuai fungsi section; jangan memakai satu gambar
    yang sama untuk semua kartu.
2.  Gunakan landscape untuk hero desktop, portrait untuk kartu pelatih,
    dan foto arsitektur untuk fasilitas.
3.  Minta gambar tanpa teks agar tipografi website tetap dibuat dengan
    HTML/CSS.
4.  Periksa apakah gambar benar-benar memperlihatkan lapangan dan raket
    padel, bukan tenis.
5.  Simpan hasil final ke folder `public/images/` dengan nama
    deskriptif, misalnya:
    -   `hero/solara-hero-desktop.webp`
    -   `hero/solara-hero-mobile.webp`
    -   `courts/court-main.webp`
    -   `courts/court-community.webp`
    -   `coaches/coach-01.webp`
    -   `programs/beginner-training.webp`
    -   `community/padel-community.webp`
6.  Gunakan WebP atau AVIF jika hasil konversinya menjaga kualitas
    visual.
7.  Optimalkan dimensi dan ukuran file sebelum memasukkan banyak gambar
    ke proyek.
8.  Jangan membuat teks, logo, atau informasi reservasi menjadi bagian
    dari gambar.

**Catatan:** ketersediaan fitur generate gambar bergantung pada tools
dan model yang aktif di Antigravity. Jika fitur tidak tersedia, buat
aset melalui tool image generation yang tersedia lalu masukkan hasilnya
ke folder proyek.

------------------------------------------------------------------------

## 10. Prompt awal untuk Antigravity

Salin prompt ini setelah folder proyek dibuka di Antigravity:

> Baca seluruh README.md proyek Solara Padel sebelum melakukan
> perubahan. Audit struktur folder, package.json, versi Next.js, React,
> TypeScript, Tailwind CSS, dan konfigurasi yang tersedia. Jangan
> menginisialisasi ulang proyek jika sudah ada.
>
> Implementasikan website Solara Padel sesuai spesifikasi dalam README.
> Gunakan Next.js App Router, TypeScript, Tailwind CSS, Bahasa
> Indonesia, dan palet maroon-putih. Pertahankan struktur komponen yang
> modular dan jangan menambahkan backend atau database.
>
> Sebelum memasang package, periksa dependency yang sudah tersedia.
> Instal hanya dependency yang diperlukan dan kompatibel dengan versi
> proyek. Gunakan Lenis untuk smooth scrolling, Lucide React untuk ikon,
> serta CSS atau Framer Motion untuk animasi sesuai kebutuhan.
>
> Periksa folder public/images. Identifikasi aset yang tersedia dan aset
> yang belum tersedia. Jika fitur image generation tersedia, generate
> aset padel sesuai prompt pada README secara bertahap. Jangan mengganti
> gambar padel dengan gambar tenis. Simpan aset final dengan nama yang
> konsisten.
>
> Implementasikan seluruh section, responsive navigation, carousel,
> animasi reveal, modal reservasi simulasi, dan footer. Pastikan semua
> navigasi dan tombol memiliki perilaku yang benar. Form hanya simulasi
> frontend dan tidak boleh mengirim data ke server.
>
> Setelah implementasi, jalankan lint, TypeScript check, dan production
> build menggunakan script yang tersedia. Perbaiki error, hydration
> mismatch, responsive overflow, serta masalah aksesibilitas yang
> ditemukan. Jangan berhenti pada mockup atau hanya membuat rencana;
> lakukan implementasi dan verifikasi aktual.

------------------------------------------------------------------------

## 11. Checklist penerimaan

### Setup

-   [ ] Next.js berjalan secara lokal.
-   [ ] Package yang diperlukan terpasang dan kompatibel.
-   [ ] Tidak ada dependency duplikat atau tidak terpakai.
-   [ ] Struktur komponen mudah dipelihara.

### Desain

-   [ ] Maroon dan putih konsisten.
-   [ ] Seluruh konten menggunakan Bahasa Indonesia.
-   [ ] Foto yang digunakan relevan dengan olahraga padel.
-   [ ] Logo Solara digunakan sesuai aset yang tersedia.
-   [ ] Layout desktop, tablet, dan mobile rapi.

### Interaksi

-   [ ] Menu fullscreen dapat dibuka dan ditutup.
-   [ ] Semua anchor navigasi valid.
-   [ ] Carousel dapat dikontrol manual.
-   [ ] Autoplay tidak mengganggu aksesibilitas.
-   [ ] Modal dapat ditutup melalui tombol dan Escape.
-   [ ] Form reservasi menampilkan hasil simulasi dengan jelas.
-   [ ] Smooth scroll tidak merusak scroll lock.

### Kualitas

-   [ ] Tidak ada error console yang diketahui.
-   [ ] Tidak ada horizontal overflow yang tidak disengaja.
-   [ ] Gambar di luar viewport menggunakan lazy loading bila sesuai.
-   [ ] Reduced motion didukung.
-   [ ] Lint dan TypeScript check lolos.
-   [ ] Production build berhasil.

------------------------------------------------------------------------

## 12. Prinsip pengembangan

1.  Implementasikan secara bertahap, tetapi verifikasi setiap tahap.
2.  Jangan membuat seluruh website sebagai satu komponen besar.
3.  Jangan menambahkan fitur backend pada proyek statis.
4.  Jangan membuat klaim statistik, testimoni, atau data klub
    seolah-olah nyata.
5.  Jangan menambahkan package hanya karena populer.
6.  Utamakan desain yang konsisten, aksesibel, cepat, dan responsif.
7.  Jika ada konflik antara README dan kondisi proyek, periksa konteks
    teknis terlebih dahulu, pilih solusi yang kompatibel, lalu
    dokumentasikan perubahan.

**Target akhir:** landing page Solara Padel yang premium, responsif,
menggunakan Bahasa Indonesia, memiliki animasi dan interaksi frontend
yang berfungsi, serta mudah dikembangkan lebih lanjut.
