import type { Child, Parent, EventDetail, GiftInfo, GalleryImage } from "@/types";

// ============================================================
// EDIT BAGIAN INI UNTUK MENYESUAIKAN KONTEN UNDANGAN
// ============================================================

export const CHILD: Child = {
  name: "akmal el-hakimi",
  nickname: "akmal",
  birthDate: "09 september 2018",
  birthOrder: "Putra pertama",
  photo: "/images/akmal.jpg",
};

export const PARENTS: Parent = {
  fatherName: "muhammad nurzen",
  motherName: "acih winingsih",
};

export const EVENTS: EventDetail[] = [
  
  {
    id: "resepsi",
    title: "Walimatul Khitan",
    date: "Sabtu, 1 agustus 2025",
    time: "08.00 – selesai WIB",
    venue: "lapangan bola tunas muda",
    address: "Jl.tanjung mekar(belakang terminal tanjung pura), Karawang",
    mapsUrl: "https://www.google.com/maps/place/Lapangan+Bola+Tunas+Muda+Tanjung+Pura/@-6.2725546,107.2680855,17z/data=!4m6!3m5!1s0x2e6983f90435a561:0x7f1d943908d3c090!8m2!3d-6.2725546!4d107.2706604!16s%2Fg%2F11fp37jpyd?entry=ttu&g_ep=EgoyMDI2MDYxMC4wIKXMDSoASAFQAw%3D%3D",
  },
];

export const GIFT_INFO: GiftInfo = {
  bankName: "Bank mandiri",
  accountNumber: "011601036478531",
  accountHolder: "acih winingsih",
  qrisImage: "/images/qris.png",
};

export const GALLERY: GalleryImage[] = [
  { src: "/images/keluarga.jpg", alt: "Foto keluarga" },
  { src: "/images/akmal.jpg", alt: "Foto anak" },
  { src: "/images/gallery-3.jpg", alt: "Foto bersama" },
];

// ============================================================
// Config umum
// ============================================================

export const SITE_CONFIG = {
  title: "Walimatul Khitan",
  metaDescription: `Undangan Walimatul Khitan ${CHILD.name}`,
  openGraphImage: "/images/og.jpg",
  themeColor: "#1a472a", // deep emerald
  music: "/music/background.mp3",
};

export const QUOTE = {
  arabic: "وَإِذَا مَرِضْتُ فَهُوَ يَشْفِينِ",
  latin: "Wa idzaa maridtu fahuwa yasyfiini",
  translation:
    "Dan apabila aku sakit, Dialah yang menyembuhkanku.",
  source: "QS. Asy-Syu'ara: 80",
};
