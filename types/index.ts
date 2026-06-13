// ============================================================
// Core domain types
// ============================================================

export interface Child {
  name: string;
  nickname: string;
  birthDate: string;
  birthOrder: string; // "Putra pertama", "Putra kedua", dst
  photo?: string;
}

export interface Parent {
  fatherName: string;
  motherName: string;
  fatherTitle?: string;
  motherTitle?: string;
}

export interface EventDetail {
  id: string;
  title: string; // "Akad Khitan" | "Resepsi"
  date: string;
  time: string;
  venue: string;
  address: string;
  mapsUrl: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface GiftInfo {
  bankName: string;
  accountNumber: string;
  accountHolder: string;
  qrisImage?: string;
}

export interface RSVPFormData {
  name: string;
  attendance: "hadir" | "tidak_hadir" | "mungkin";
  guestCount: number;
  message?: string;
}

export interface GuestMessage {
  id: string;
  name: string;
  message: string;
  attendance: RSVPFormData["attendance"];
  createdAt: string;
}

// ============================================================
// Supabase table row types
// ============================================================

export interface InvitationRow {
  id: string;
  slug: string;
  guestName: string;
  isVip: boolean;
  createdAt: string;
}

export interface RSVPRow extends RSVPFormData {
  id: string;
  invitationSlug: string;
  createdAt: string;
}
