-- Tabel untuk daftar tamu yang diundang (generate slug unik per tamu)
create table invitations (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  "guestName" text not null,
  "isVip" boolean default false,
  "createdAt" timestamptz default now()
);

-- Tabel untuk RSVP & pesan dari tamu
create table rsvp (
  id uuid primary key default gen_random_uuid(),
  "invitationSlug" text not null references invitations(slug),
  name text not null,
  attendance text check (attendance in ('hadir', 'tidak_hadir', 'mungkin')) not null,
  "guestCount" int default 1,
  message text,
  "createdAt" timestamptz default now()
);

-- RLS: tamu bisa insert & read, tapi tidak bisa delete/update
alter table rsvp enable row level security;

create policy "Anyone can insert rsvp" on rsvp for insert with check (true);
create policy "Anyone can read rsvp" on rsvp for select using (true);

-- Index untuk performa
create index on rsvp ("invitationSlug");
create index on invitations (slug);
