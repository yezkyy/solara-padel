export interface ProgramItem {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  duration: string;
  participants: string;
  features: string[];
  image: string;
}

export const programsData: ProgramItem[] = [
  {
    id: "pemula",
    number: "01",
    title: "Padel Pemula",
    category: "Fundamental & Adaptasi",
    description:
      "Pengenalan dasar teknik grip, koordinasi pukulan dasar, kontrol posisi, serta adaptasi membaca pantulan bola dari dinding kaca secara natural.",
    duration: "60 Menit / Sesi",
    participants: "Maksimal 4 Pemain",
    features: ["Pengenalan racket feel & grip", "Dasar footwork & split-step", "Teknik pengembalian bola kaca", "Sesi mini-match terkontrol"],
    image: "/images/programs/beginner-training.jpg",
  },
  {
    id: "kompetitif",
    number: "02",
    title: "Latihan Kompetitif",
    category: "Intensitas & Taktik",
    description:
      "Dirancang bagi pemain yang ingin bersaing di level turnamen. Menekankan transisi cepat, smash bandeja/vibora, serta sinergi komunikasi tim ganda.",
    duration: "90 Menit / Sesi",
    participants: "Pemain Intermediate ke Atas",
    features: ["Drill intensitas tinggi & stamina", "Variasi pukulan Bandeja & Vibora", "Strategi penyerangan zona net", "Simulasi match pressure"],
    image: "/images/hero/solara-hero-desktop.jpg",
  },
  {
    id: "privat",
    number: "03",
    title: "Kelas Privat 1-on-1",
    category: "Personal & Fleksibel",
    description:
      "Bimbingan intensif yang dipersonalisasi sesuai gaya bermain dan biomekanik Anda bersama pelatih berlisensi untuk percepatan kemampuan teknis.",
    duration: "60 Menit / Sesi",
    participants: "1 Pemain (Eksklusif)",
    features: ["Analisis video teknik bermain", "Koreksi mekanik pukulan detail", "Rencana kurikulum mingguan", "Jadwal latihan fleksibel"],
    image: "/images/brand/padel-racket-detail.jpg",
  },
  {
    id: "komunitas",
    number: "04",
    title: "Padel Komunitas",
    category: "Sosial & Match Play",
    description:
      "Sesi ramah mingguan bagi semua tingkatan pemain untuk bertanding santai, memperluas jejaring pertemanan, dan menikmati atmosfer klub Solara.",
    duration: "120 Menit / Pertemuan",
    participants: "Terbuka untuk Umum",
    features: ["Rotasi pasangan bermain dinamis", "Suasana santai & inklusif", "Refreshment & merchandise corner", "Akses turnamen internal klub"],
    image: "/images/community/padel-community.jpg",
  },
];
