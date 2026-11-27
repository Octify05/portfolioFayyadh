import { en } from "./en";
import type { Content, Experience } from "./types";

/* Facts live in en.ts. Only the words are translated here. */
type Words = Pick<Experience, "role" | "category" | "period" | "summary" | "description"> &
  Partial<Pick<Experience, "responsibilities" | "achievements" | "results" | "related">>;

const experienceWords: Words[] = [
  {
    role: "Founder & Pengembangan Produk/Bisnis",
    category: "Kewirausahaan · Teknologi · AI",
    period: "Berjalan",
    summary: "Inisiatif startup dan produk yang mengembangkan solusi berbasis teknologi.",
    description:
      "Memimpin arah bisnis dan produk Pharmasis, inisiatif startup AI yang berfokus mengembangkan solusi berbasis teknologi.",
    responsibilities: [
      "Mengidentifikasi peluang bisnis",
      "Menjajaki kemitraan dan jaringan",
      "Menyusun alur bisnis",
      "Ikut menentukan arah produk",
      "Merencanakan fitur produk",
      "Ikut dalam pengembangan produk AI",
      "Membangun dan merawat situs",
    ],
    related: {
      name: "OMA (Obat Aman)",
      description:
        "Inisiatif produk dalam konteks Pharmasis, menjajaki pengenalan label obat dan informasi obat yang mudah diakses lewat OCR, sumber terverifikasi, dan penjelasan buatan AI. Masih dikembangkan, belum dirilis.",
    },
  },
  {
    role: "PIC Partnership",
    category: "Kemitraan · Pengembangan Bisnis · Acara",
    period: "2026",
    summary: "Hubungan eksternal, sponsor, dan media partner.",
    description:
      "Bertanggung jawab atas hubungan eksternal, perolehan sponsor, kemitraan media, dan komunikasi dengan organisasi luar.",
    responsibilities: [
      "Mengelola hubungan eksternal",
      "Mencari sponsor",
      "Mencari media partner",
      "Komunikasi dengan mitra",
      "Koordinasi kemitraan",
    ],
    achievements: [
      "Dukungan sponsor senilai lebih dari IDR 300 juta dalam bentuk lisensi dan diskon, yaitu dukungan non-tunai",
      "Sponsor tunai IDR 15 juta dari Kyoree",
    ],
    results: [
      { value: "IDR 300M+", label: "Non-tunai: lisensi dan diskon" },
      { value: "IDR 15M", label: "Tunai dari Kyoree" },
    ],
  },
  {
    role: "Project Manager",
    category: "Kepemimpinan · Networking Industri",
    period: "2026",
    summary: "Kunjungan industri dan networking di Indosat Experience Center.",
    description: "Mengelola kunjungan industri dan kegiatan networking di Indosat Experience Center.",
  },
  {
    role: "Member of Entrepreneur Division",
    category: "Pengalaman Organisasi",
    period: "",
    summary: "Divisi Entrepreneur, PUFA Computer Science.",
    description: "Anggota Divisi Entrepreneur di President University Faculty Association of Computer Science.",
  },
  {
    role: "Vice Chairperson I",
    category: "Pengalaman Kepemimpinan",
    period: "",
    summary: "PUFA Artificial Intelligence & Smart Manufacturing, sebelumnya PUFA Computer Science.",
    description:
      "Melanjutkan keterlibatan di President University Faculty Association setelah berganti nama dari PUFA Computer Science menjadi PUFA Artificial Intelligence & Smart Manufacturing.",
  },
  {
    role: "PIC Tim Media Sosial",
    category: "Magang · Media Sosial",
    period: "Masih magang",
    summary: "Konten sosial dan promosi, sebagai peserta magang yang masih aktif.",
    description: "Magang di Setsail Bizaccel sebagai penanggung jawab tim media sosial.",
    responsibilities: ["Membuat konten media sosial", "Konten Instagram dan TikTok", "Promosi acara dan program magang"],
  },
  {
    role: "2nd Runner Up",
    category: "Penghargaan · Kepemimpinan",
    period: "2026",
    summary: "Pengakuan dalam program Mr & Ms President University.",
    description:
      "Pengakuan dalam program Mr & Ms President University, lewat partisipasi, komunikasi, kepemimpinan, dan representasi universitas.",
  },
  {
    role: "Tim Live Streaming & Multimedia",
    category: "Produksi Kreatif · Multimedia",
    period: "2026",
    summary: "Produksi live streaming dan multimedia di MNC Tower.",
    description:
      "Ikut dalam tim produksi live streaming dan multimedia untuk peresmian di MNC Tower. Bapak dan Ibu Hary Tanoesoedibjo hadir, dan siarannya diteruskan ke MNC TV.",
  },
  {
    role: "Tim Manajemen",
    category: "Manajemen Kreatif",
    period: "2026",
    summary: "Tim manajemen di lingkungan manajemen kreatif.",
    description: "Bagian dari tim manajemen di lingkungan manajemen kreatif.",
  },
  {
    role: "Operator Kamera Live",
    category: "Produksi Live",
    period: "2026",
    summary: "Operasi kamera live.",
    description: "Ikut menjalankan kamera live selama acara.",
  },
  {
    role: "Operator Kamera Live",
    category: "Produksi Live",
    period: "2026",
    summary: "Operasi kamera live.",
    description: "Ikut menjalankan kamera live selama acara.",
  },
];

export const id: Content = {
  locale: "id",
  meta: {
    title: "M. Fayyadh Abdurrahman | Young Founder & Entrepreneur",
    description:
      "Technology meets Business. Mahasiswa Informatika President University dan founder Pharmasis: pengembangan bisnis, kemitraan, perencanaan produk, dan produksi acara.",
  },
  ui: {
    skip: "Langsung ke konten",
    menu: "Menu",
    close: "Tutup",
    openMenu: "Buka menu",
    navLabel: "Utama",
    otherLanguage: { label: "EN", name: "EN, read in English" },
    pause: "Jeda teks berjalan",
    play: "Jalankan teks berjalan",
    previous: "Foto sebelumnya",
    next: "Foto berikutnya",
    openImage: "Buka foto",
    photoOf: "Foto dari",
    back: "Kembali ke karya pilihan",
    nextCase: "Studi kasus berikutnya",
    role: "Peran",
    status: "Status",
    documentation: "Dokumentasi",
    scroll: "Gulir",
    details: "Lihat detail",
    responsibilities: "Tanggung jawab",
    achievements: "Pencapaian",
    results: "Hasil",
    related: "Inisiatif terkait",
    caseStudy: "Baca studi kasus",
    pages: "Halaman",
    elsewhere: "Ikuti",
  },
  nav: [
    { id: "home", label: "Beranda" },
    { id: "about", label: "Tentang" },
    { id: "focus", label: "Fokus" },
    { id: "experience", label: "Pengalaman" },
    { id: "work", label: "Karya" },
    { id: "partnerships", label: "Kemitraan" },
    { id: "contact", label: "Kontak" },
  ],
  connect: "Mari Terhubung",
  hero: {
    identity: "Young Founder & Entrepreneur",
    education: "Informatika, President University",
    headline: "Membangun di titik temu teknologi dan bisnis.",
    description:
      "Saya membangun inisiatif berbasis teknologi, mengembangkan peluang bisnis, dan menciptakan koneksi yang bermakna.",
    work: "Lihat Karya Saya",
    portraitAlt: "Potret M. Fayyadh Abdurrahman",
  },
  marquee: {
    label: "Fokus utama",
    items: ["Teknologi", "Bisnis", "Kewirausahaan", "Pengembangan Produk", "Kemitraan", "Kepemimpinan"],
  },
  about: {
    heading: "Ingin tahu soal *teknologi.* Digerakkan oleh *peluang.*",
    body: [
      "Saya mahasiswa Informatika di President University dengan minat besar pada teknologi dan kewirausahaan. Saya senang menggali bagaimana teknologi bisa menyelesaikan masalah nyata sambil memahami peluang bisnis di baliknya.",
      "Lewat inisiatif startup, tanggung jawab organisasi, manajemen acara, dan produksi kreatif, saya terus mengasah kemampuan menghubungkan orang, ide, dan eksekusi.",
    ],
    facts: [
      { label: "Studi", value: "Informatika, President University" },
      { label: "Membangun", value: "Pharmasis, inisiatif startup AI" },
      { label: "Mengerjakan", value: "Kemitraan, perencanaan produk, koordinasi proyek" },
    ],
    photoAlt: "M. Fayyadh Abdurrahman",
  },
  focus: {
    heading: "Tempat teknologi *bertemu* bisnis",
    technology: {
      title: "Teknologi",
      text: "Apa yang bisa dibangun, dan masalah nyata mana yang diselesaikannya.",
      items: ["Kecerdasan buatan", "Fitur produk", "Situs web", "OCR dan informasi terverifikasi", "Multimedia live"],
    },
    business: {
      title: "Bisnis",
      text: "Untuk siapa, siapa yang bergabung, dan di mana peluangnya.",
      items: ["Kewirausahaan", "Pengembangan bisnis", "Kemitraan strategis", "Perolehan sponsor", "Networking"],
    },
    meet: "Saya mengerjakan dua sisi sekaligus: arah produk dan alur bisnis di sekitarnya, supaya ide menjadi dampak.",
  },
  experience: {
    heading: "Pengalaman",
    intro: "Peran di startup, kemitraan, kepemimpinan, dan produksi.",
    hint: "Arahkan atau ketuk kartu untuk pratinjau. Pilih sekali lagi untuk detail lengkap.",
    items: en.experience.items.map((item, index) => ({ ...item, ...experienceWords[index] })),
  },
  work: {
    heading: "Ide, inisiatif, dan hal yang ikut saya *bangun.*",
    projects: [
      { key: "pharmasis", name: "Pharmasis", category: "AI · Kesehatan · Startup", role: "Founder & Pengembangan Produk/Bisnis", status: "Dalam pengembangan", path: "/work/pharmasis", linkLabel: "Baca studi kasus Pharmasis", description: "Inisiatif startup teknologi kesehatan dan farmasi berfokus AI. Saya mengerjakan pengembangan bisnis, kemitraan strategis, arah produk, perencanaan fitur, dan situsnya." },
      { key: "oma", name: "OMA - Obat Aman", category: "AI · OCR · RAG · Kesehatan", status: "Dalam pengembangan", path: "/work/pharmasis#oma", linkLabel: "Lihat hubungan OMA dengan Pharmasis", description: "Inisiatif produk dalam konteks Pharmasis. Menjajaki pengenalan label obat dan informasi obat yang mudah diakses lewat OCR, sumber terverifikasi, dan penjelasan berbantuan AI." },
      { key: "compsphere", name: "Compsphere 2026", category: "Pengembangan Bisnis · Kemitraan", role: "PIC Partnership", status: "Selesai", path: "/work/compsphere", linkLabel: "Baca studi kasus Compsphere", description: "Menangani komunikasi kemitraan eksternal, perolehan sponsor, dan hubungan media partner." },
      { key: "compconnect", name: "CompConnect", category: "Manajemen Proyek · Networking", role: "Project Manager", status: "Selesai", path: "/work/compconnect", linkLabel: "Baca studi kasus CompConnect", description: "Mengelola kunjungan industri dan networking di Indosat Experience Center." },
    ],
  },
  partnerships: {
    heading: "Mengubah percakapan menjadi *peluang.*",
    description: "Pada Compsphere 2026, saya menangani kemitraan eksternal, perolehan sponsor, dan komunikasi media partner.",
    results: [
      { value: "IDR 300M+", label: "Total dukungan lisensi dan diskon yang dilaporkan", type: "Dukungan non-tunai" },
      { value: "IDR 15M", label: "Sponsor tunai dari Kyoree", type: "Sponsor tunai" },
    ],
    note: "Dukungan non-tunai dan dana tunai dihitung terpisah.",
    wallHeading: "Mitra Compsphere 2026",
    partners: en.partnerships.partners,
    cta: "Baca studi kasus kemitraan",
  },
  recognition: {
    heading: "Penghargaan & *kepemimpinan*",
    title: "2nd Runner Up",
    event: "Mr & Ms President University",
    year: "2026",
    description: "Pengakuan atas partisipasi, komunikasi, kepemimpinan, dan representasi universitas.",
    photoAlt: "M. Fayyadh Abdurrahman di Mr & Ms President University 2026",
    leadershipHeading: "Peran memimpin",
    leadership: [
      { role: "Founder", where: "Pharmasis" },
      { role: "Project Manager", where: "CompConnect" },
      { role: "PIC Partnership", where: "Compsphere 2026" },
      { role: "PIC Tim Media Sosial", where: "Setsail Bizaccel" },
    ],
  },
  production: {
    heading: "Produksi kreatif & *live*",
    description: "Produksi acara live, operasi kamera, dan eksekusi multimedia.",
    items: [
      { name: "Bahtera Indonesia Church Inauguration", role: "Tim Live Streaming & Multimedia", folder: "bahtera-inauguration" },
      { name: "Jubilaris Unilever 2026", role: "Operator Kamera Live", folder: "unilever" },
      { name: "Jubilaris Magnum 2026", role: "Operator Kamera Live", folder: "magnum" },
      { name: "Euforia Creative Management", role: "Tim Manajemen", folder: "euforia" },
    ],
  },
  contact: {
    heading: "Mari bangun sesuatu yang *bermakna.*",
    description: "Terbuka untuk percakapan bermakna, kolaborasi strategis, inisiatif teknologi, dan peluang bisnis.",
    linkedin: "Terhubung di LinkedIn",
    instagram: "Ikuti di Instagram",
    copy: "Salin alamat email",
    copied: "Alamat email tersalin",
    copyFailed: "Gagal menyalin. Pilih alamatnya lalu salin.",
  },
  cases: [
    {
      slug: "pharmasis",
      title: "Pharmasis",
      category: "AI · Kesehatan · Startup",
      role: "Founder & Pengembangan Produk/Bisnis",
      status: "Dalam pengembangan",
      summary: "Inisiatif startup teknologi kesehatan dan farmasi berfokus AI.",
      sections: [
        { id: "overview", heading: "Gambaran", body: ["Pharmasis adalah inisiatif startup yang menerapkan AI pada teknologi kesehatan dan farmasi. Saya memimpin arah bisnis dan produknya."] },
        { id: "problem", heading: "Masalah dan peluang", body: [] },
        { id: "business", heading: "Arah bisnis", body: ["Pekerjaan bisnisnya mencakup menjajaki kolaborasi, membangun jaringan, menyusun alur bisnis, dan mengembangkan kemitraan strategis."] },
        { id: "role", heading: "Peran saya", body: ["Sebagai Founder yang memegang pengembangan produk dan bisnis, saya mengerjakan pengembangan bisnis, kemitraan strategis, arah produk, perencanaan fitur, dan pengembangan situs."] },
        { id: "product", heading: "Arah produk", body: ["Saya mengidentifikasi dan merencanakan fitur produk serta menentukan arahnya."] },
        {
          id: "oma",
          heading: "Inisiatif terkait: OMA - Obat Aman",
          body: [
            "OMA adalah inisiatif produk dalam konteks proyek Pharmasis. Pharmasis adalah startupnya. OMA adalah satu ide produk yang dijajaki di dalamnya.",
            "OMA menjajaki pengenalan label obat dan informasi obat yang mudah diakses lewat OCR, sumber informasi terverifikasi, dan penjelasan berbantuan AI. Masih dikembangkan dan belum dirilis.",
          ],
        },
        { id: "development", heading: "Kontribusi pengembangan", body: ["Saya ikut dalam pengembangan AI serta membangun dan merawat situsnya."] },
        { id: "progress", heading: "Progres saat ini", body: ["Pharmasis masih berjalan dan dalam pengembangan."] },
      ],
    },
    {
      slug: "compsphere",
      title: "Compsphere 2026",
      category: "Pengembangan Bisnis · Kemitraan",
      role: "PIC Partnership",
      status: "Selesai",
      summary: "Komunikasi kemitraan eksternal, perolehan sponsor, dan hubungan media partner untuk Compsphere 2026.",
      sections: [
        { id: "overview", heading: "Gambaran acara", body: [] },
        { id: "strategy", heading: "Strategi kemitraan", body: [] },
        { id: "communication", heading: "Komunikasi eksternal", body: ["Saya bertanggung jawab atas hubungan eksternal dan komunikasi dengan organisasi luar, termasuk media partner."] },
        { id: "sponsors", heading: "Perolehan sponsor", body: ["Saya menangani perolehan sponsor. Kyoree memberikan sponsor tunai sebesar IDR 15M."] },
        {
          id: "results",
          heading: "Hasil kemitraan",
          body: [
            "Total dukungan lisensi dan diskon yang dilaporkan: IDR 300M+. Ini dukungan non-tunai, bukan uang.",
            "Sponsor tunai dari Kyoree: IDR 15M.",
          ],
        },
        { id: "contribution", heading: "Kontribusi saya", body: ["Peran saya PIC Partnership: komunikasi kemitraan eksternal, perolehan sponsor, dan hubungan media partner. Acaranya sendiri adalah kerja tim Compsphere secara keseluruhan."] },
      ],
    },
    {
      slug: "compconnect",
      title: "CompConnect",
      category: "Manajemen Proyek · Networking",
      role: "Project Manager",
      status: "Selesai",
      summary: "Kunjungan industri dan networking di Indosat Experience Center.",
      sections: [
        { id: "overview", heading: "Gambaran", body: ["CompConnect adalah kunjungan industri dan acara networking di Indosat Experience Center pada 2026."] },
        { id: "role", heading: "Peran saya", body: ["Saya menjadi Project Manager dan mengelola kunjungan serta sesi networking."] },
        { id: "results", heading: "Hasil", body: [] },
      ],
    },
  ],
};
