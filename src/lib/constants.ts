export const SITE = {
  name: "Raja Baja Bengkel Fusan",
  shortName: "Raja Baja",
  tagline: "Spesialis Bengkel Las & Konstruksi Besi Profesional",
  description:
    "Melayani pagar, kanopi, railing, tralis, stainless, dan berbagai kebutuhan fabrikasi besi dengan pengerjaan rapi dan material berkualitas.",
  whatsapp: "6282252216541",
  whatsappDisplay: "+62 822-5221-6541",
  address: "Jalan Jerdan",
  hours: "Senin–Sabtu, 09.00–15.00 WIB",
  instagram: "nicholas_kenrick",
  mapsEmbedSrc:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.8152313953506!2d109.36061657496455!3d-0.07129619992799845!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e1d5a1d9e848ded%3A0x896930a18ab8500!2sRaja%20Baja%20Bengkel%20Las%20Fusan!5e0!3m2!1sen!2sid!4v1778586687201!5m2!1sen!2sid",
  defaultWaMessage:
    "Halo Raja Baja Bengkel Fusan, saya ingin konsultasi mengenai jasa las dan konstruksi besi.",
} as const;

export function waLink(message?: string): string {
  const msg = message ?? SITE.defaultWaMessage;
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
}

export const SERVICES = [
  {
    id: "pagar",
    name: "Pagar Besi",
    icon: "Shield",
    description:
      "Pagar besi custom berbagai model — minimalis modern, klasik, hingga motif ukir. Kokoh, tahan lama, finishing rapi.",
  },
  {
    id: "kanopi",
    name: "Kanopi",
    icon: "Home",
    description:
      "Kanopi baja ringan dan besi untuk carport, teras, dan balkon. Desain estetis dengan struktur kuat.",
  },
  {
    id: "railing",
    name: "Railing Tangga",
    icon: "Layers",
    description:
      "Railing tangga besi dan stainless steel. Kombinasi keamanan dan estetika untuk interior dan eksterior.",
  },
  {
    id: "tralis",
    name: "Tralis",
    icon: "Grid2x2",
    description:
      "Tralis jendela dan pintu besi berkualitas tinggi. Perlindungan maksimal tanpa mengorbankan tampilan.",
  },
  {
    id: "stainless",
    name: "Stainless Steel",
    icon: "Zap",
    description:
      "Fabrikasi stainless steel untuk railing, kitchen set, dan berbagai kebutuhan dekorasi rumah modern.",
  },
  {
    id: "las",
    name: "Las Listrik",
    icon: "Flame",
    description:
      "Jasa las listrik profesional untuk perbaikan, sambungan, dan penguatan konstruksi besi segala ukuran.",
  },
  {
    id: "fabrikasi",
    name: "Fabrikasi Custom",
    icon: "Settings",
    description:
      "Pembuatan komponen besi sesuai desain dan spesifikasi Anda. Presisi tinggi, sesuai kebutuhan proyek.",
  },
  {
    id: "renovasi",
    name: "Renovasi & Perbaikan",
    icon: "Wrench",
    description:
      "Perbaikan dan renovasi konstruksi besi yang sudah ada. Berkarat, bengkok, atau rusak — kami perbaiki.",
  },
] as const;

export const TESTIMONIALS = [
  {
    name: "Budi Santoso",
    role: "Pemilik Rumah, Pontianak",
    comment:
      "Pagar besi yang dipasang sangat rapi dan kuat. Pekerjaannya cepat dan hasilnya melebihi ekspektasi. Harga pun kompetitif!",
    rating: 5,
  },
  {
    name: "Sari Dewi",
    role: "Kontraktor, Kalimantan Barat",
    comment:
      "Sudah 3x order kanopi dan railing untuk proyek saya. Kualitas konsisten, tepat waktu, dan komunikasinya responsif.",
    rating: 5,
  },
  {
    name: "Hendra Wijaya",
    role: "Pengusaha, Singkawang",
    comment:
      "Tralis jendela rumah saya dikerjakan dengan sangat teliti. Material besinya terasa berat dan berkualitas. Puas banget!",
    rating: 5,
  },
  {
    name: "Fitri Andriani",
    role: "Arsitek, Pontianak",
    comment:
      "Bengkel yang sangat profesional. Bisa eksekusi desain custom yang rumit dengan hasil yang presisi. Rekomen banget untuk arsitek!",
    rating: 5,
  },
  {
    name: "Rizky Pratama",
    role: "Developer Properti",
    comment:
      "Sudah gunakan jasa Raja Baja untuk 2 kompleks perumahan. Hasilnya selalu memuaskan dan harga sesuai budget proyek kami.",
    rating: 5,
  },
  {
    name: "Lina Kusuma",
    role: "Pemilik Kafe, Pontianak",
    comment:
      "Railing tangga dan dekorasi besi kafe saya keren banget! Banyak pelanggan yang tanya vendor-nya. Terima kasih Raja Baja!",
    rating: 5,
  },
] as const;

export const WHY_CHOOSE_US = [
  {
    icon: "MessageCircle",
    title: "Respon Cepat",
    description:
      "Tim kami siap merespons konsultasi dan pertanyaan Anda dengan cepat. Tidak perlu menunggu lama.",
  },
  {
    icon: "MapPin",
    title: "Survey Lokasi Gratis",
    description:
      "Kami menyediakan layanan survey lokasi gratis untuk memastikan desain dan ukuran yang tepat.",
  },
  {
    icon: "PenTool",
    title: "Custom Desain",
    description:
      "Setiap proyek dikerjakan sesuai desain dan kebutuhan spesifik Anda. Tidak ada yang terlalu rumit bagi kami.",
  },
  {
    icon: "ShieldCheck",
    title: "Bergaransi",
    description:
      "Setiap pekerjaan dilindungi garansi kualitas. Kami bertanggung jawab penuh atas hasil pekerjaan.",
  },
  {
    icon: "Clock",
    title: "Tepat Waktu",
    description:
      "Kami menghargai waktu Anda. Setiap pekerjaan diselesaikan sesuai deadline yang disepakati.",
  },
  {
    icon: "Award",
    title: "Terpercaya & Profesional",
    description:
      "Didukung teknisi berpengalaman dengan rekam jejak ratusan proyek yang berhasil diselesaikan.",
  },
] as const;

export const STATS = [
  { value: "12+", label: "Tahun Pengalaman" },
  { value: "500+", label: "Proyek Selesai" },
  { value: "100%", label: "Bergaransi" },
  { value: "48 Jam", label: "Estimasi Respon" },
] as const;

export const PORTFOLIO_ITEMS = [
  {
    id: 1,
    title: "Pagar Minimalis Modern",
    category: "Pagar",
    gradient: "metal-gradient-1",
  },
  {
    id: 2,
    title: "Kanopi Baja Ringan",
    category: "Kanopi",
    gradient: "metal-gradient-2",
  },
  {
    id: 3,
    title: "Railing Stainless Tangga",
    category: "Railing",
    gradient: "metal-gradient-3",
  },
  {
    id: 4,
    title: "Tralis Jendela Custom",
    category: "Fabrikasi",
    gradient: "metal-gradient-4",
  },
  {
    id: 5,
    title: "Pagar Klasik Ornamental",
    category: "Pagar",
    gradient: "metal-gradient-2",
  },
  {
    id: 6,
    title: "Kanopi Carport Elegan",
    category: "Kanopi",
    gradient: "metal-gradient-1",
  },
  {
    id: 7,
    title: "Railing Balkon Stainless",
    category: "Railing",
    gradient: "metal-gradient-3",
  },
  {
    id: 8,
    title: "Fabrikasi Custom Kafe",
    category: "Fabrikasi",
    gradient: "metal-gradient-4",
  },
] as const;
