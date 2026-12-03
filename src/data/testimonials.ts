/**
 * Data Testimoni Fiktif Solara Padel
 * CATATAN PENTING:
 * Testimoni dan profil di bawah ini merupakan cerita fiktif untuk keperluan demonstrasi
 * landing page dan tidak merepresentasikan ulasan pelanggan nyata.
 */

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  level: string;
  quote: string;
  favoriteProgram: string;
}

export const testimonialsData: TestimonialItem[] = [
  {
    id: "dimas-satria",
    name: "Dimas Satria",
    role: "Pemain Rekreasional",
    level: "Member 6 Bulan",
    quote:
      "Bermain di Solara mengubah cara pandang saya terhadap olahraga raket. Lapangan panoramiknya sangat mulus, dan komunitas di sini sangat terbuka bagi pemain yang baru belajar beradaptasi dengan dinding kaca.",
    favoriteProgram: "Padel Komunitas & Latihan Akhir Pekan",
  },
  {
    id: "amanda-kusuma",
    name: "Amanda Kusuma",
    role: "Pemain Intermediate",
    level: "Member 1 Tahun",
    quote:
      "Program pembinaan dari Coach Raka dan Maya membantu konsistensi pukulan voli saya berkembang pesat dalam hitungan minggu. Fasilitas lounge dan suasananya benar-benar premium dan nyaman.",
    favoriteProgram: "Kelas Privat & Drill Net Play",
  },
  {
    id: "kevin-wijaya",
    name: "Kevin Wijaya",
    role: "Peserta Turnamen Internal",
    level: "Member 8 Bulan",
    quote:
      "Kualitas pencahayaan dan pantulan bola di Lapangan Utama tidak kalah dengan klub internasional. Solara bukan sekadar tempat menyewa lapangan, melainkan rumah bagi komunitas padel yang solid.",
    favoriteProgram: "Latihan Kompetitif & Simulasi Match",
  },
];
