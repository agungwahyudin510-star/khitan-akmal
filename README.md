# Khitan Invite — Undangan Digital Premium

Stack: Next.js 15 App Router · TypeScript · Tailwind CSS · Framer Motion · Supabase

## Quick Start

```bash
cp .env.local.example .env.local
# isi nilai Supabase di .env.local
npm install
npm run dev
```

## Struktur Penting

| Path | Fungsi |
|---|---|
| `constants/data.ts` | **Edit konten undangan di sini** |
| `types/index.ts` | Semua TypeScript types |
| `lib/schema.sql` | Jalankan sekali di Supabase SQL editor |
| `app/invitation/[slug]/page.tsx` | Server component — fetch data tamu |
| `app/invitation/[slug]/InvitationClient.tsx` | Client orchestrator — semua sections |

## Alur Undangan

1. Generate slug unik per tamu → insert ke tabel `invitations`
2. Share link: `https://domain.com/invitation/{slug}`
3. Tamu buka link → lihat cover "Buka Undangan"
4. Tamu klik → semua sections muncul dengan animasi
5. Tamu isi RSVP → tersimpan di tabel `rsvp`
