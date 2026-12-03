export interface CoachItem {
  id: string;
  name: string;
  role: string;
  specialty: string;
  bio: string;
  experience: string;
  certifications: string;
  image: string;
}

export const coachesData: CoachItem[] = [
  {
    id: "raka-pratama",
    name: "Raka Pratama",
    role: "Head Coach & Taktikal",
    specialty: "Game Strategy & Glass Wall Defense",
    bio: "Mantan atlet nasional dengan pengalaman lebih dari 8 tahun dalam melatih taktik padel modern dan pembentukan fondasi pukulan bagi pemain segala level.",
    experience: "8+ Tahun Pengalaman Melatih",
    certifications: "FIP (International Padel Federation) Certified Coach",
    image: "/images/coaches/coach-raka.jpg",
  },
  {
    id: "maya-anindita",
    name: "Maya Anindita",
    role: "Lead Performance Coach",
    specialty: "Agility, Net Play & Women/Junior Programs",
    bio: "Berfokus pada kelincahan footwork di lapangan kaca, konsistensi pukulan voli, dan program pembinaan pemain muda berbakat dengan pendekatan suportif.",
    experience: "6 Tahun Pengalaman Pembinaan",
    certifications: "Certified Padel Instructor & Sports Science Specialist",
    image: "/images/coaches/coach-maya.jpg",
  },
  {
    id: "lucas-mendez",
    name: "Lucas Mendez",
    role: "Master Technical Director",
    specialty: "High-Performance Smash & Tournament Preparation",
    bio: "Membawa metodologi kepelatihan Spanyol ke Solara Padel. Spesialis dalam biomekanik pukulan Vibora, Bandeja, dan manajemen mental di pertandingan kompetitif.",
    experience: "11 Tahun Pengalaman Internasional",
    certifications: "Spanish Padel Federation Level 2 Coach",
    image: "/images/coaches/coach-lucas.jpg",
  },
];
