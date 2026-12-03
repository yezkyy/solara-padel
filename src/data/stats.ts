/**
 * Data Statistik Demonstrasi Solara Padel
 * CATATAN PENTING:
 * Angka dan statistik di bawah ini disajikan sebagai data demonstrasi
 * untuk tujuan presentasi antarmuka landing page fiktif Solara Padel,
 * bukan sebagai klaim data operasional riil.
 */

export interface StatItem {
  id: string;
  value: string;
  numericValue: number;
  suffix?: string;
  label: string;
  sublabel: string;
}

export const statsData: StatItem[] = [
  {
    id: "courts",
    value: "4",
    numericValue: 4,
    label: "Lapangan Padel",
    sublabel: "Standar regulasi internasional FIP",
  },
  {
    id: "programs",
    value: "12",
    numericValue: 12,
    label: "Program Latihan",
    sublabel: "Mulai dari pemula hingga kelas kompetitif",
  },
  {
    id: "community",
    value: "250+",
    numericValue: 250,
    suffix: "+",
    label: "Anggota Komunitas",
    sublabel: "Pemain aktif dalam jejaring klub Solara",
  },
  {
    id: "coaches",
    value: "8",
    numericValue: 8,
    label: "Pelatih & Instruktur",
    sublabel: "Berlisensi dengan kurikulum terstruktur",
  },
];
