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
    time: "10.00 – 14.00 WIB",
    venue: "lapangan bola tunas muda",
    address: "Jl.tanjung mekar(belakang terminal tanjung pura), Karawang",
    mapsUrl: "https://maps.google.com/?q=-6.3,107.31",
  },
];

export const GIFT_INFO: GiftInfo = {
  bankName: "Bank BCA",
  accountNumber: "1234567890",
  accountHolder: "lorem ipsum",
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
