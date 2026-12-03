export interface FacilityItem {
  id: string;
  name: string;
  tag: string;
  badge: string;
  description: string;
  features: string[];
  specs: {
    label: string;
    value: string;
  }[];
  image: string;
}

export const facilitiesData: FacilityItem[] = [
  {
    id: "lapangan-utama",
    name: "Lapangan Utama (Center Court)",
    tag: "Fasilitas Standar Turnamen",
    badge: "Indoor Panoramic",
    description:
      "Lapangan tertutup dengan kaca panoramik tanpa pilar tengah, pencahayaan LED standar siaran turnamen, dan rumput sintetis berdensitas tinggi untuk pantulan bola yang sangat presisi.",
    features: [
      "Kaca tempered panoramik 12mm anti-refleksi",
      "Sistem pencahayaan 1000 Lux LED tanpa bayangan",
      "Struktur atap tinggi dengan sirkulasi udara optimal",
      "Tribun penonton dan area briefing tim privat",
    ],
    specs: [
      { label: "Dimensi", value: "20m x 10m Standar FIP" },
      { label: "Permukaan", value: "Textured Monofilament Turf" },
      { label: "Kapasitas", value: "Ganda (4 Pemain)" },
      { label: "Pencahayaan", value: "Broadcast Grade LED" },
    ],
    image: "/images/courts/court-main.jpg",
  },
  {
    id: "lapangan-komunitas",
    name: "Lapangan Komunitas (Club Court)",
    tag: "Suasana Terbuka & Sosial",
    badge: "Semi-Outdoor Pergola",
    description:
      "Dirancang untuk pertandingan santai, sesi komunitas mingguan, dan latihan kelompok. Dilengkapi area santai courtside bernuansa asri dan lounge terbuka yang ramah.",
    features: [
      "Kandang enclosure kaca standar keselamatan tinggi",
      "Kanopi peneduh modern dengan tanaman tropis",
      "Bangku kayu santai courtside untuk relaksasi tim",
      "Akses langsung ke bar hidrasi dan pro-shop",
    ],
    specs: [
      { label: "Dimensi", value: "20m x 10m Regulasi Penuh" },
      { label: "Atmosfer", value: "Alami & Sejuk" },
      { label: "Kapasitas", value: "Ganda & Sesi Grup" },
      { label: "Fasilitas Samping", value: "Hydration Corner" },
    ],
    image: "/images/courts/court-community.jpg",
  },
];
