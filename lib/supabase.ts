import { createClient } from "@supabase/supabase-js";
import type { RSVPRow, InvitationRow } from "@/types";

// Database schema type untuk Supabase
export type Database = {
  public: {
    Tables: {
      invitations: {
        Row: InvitationRow;
        Insert: Omit<InvitationRow, "id" | "createdAt">;
        Update: Partial<InvitationRow>;
      };
      rsvp: {
        Row: RSVPRow;
        Insert: Omit<RSVPRow, "id" | "createdAt">;
        Update: Partial<RSVPRow>;
      };
    };
  };
};

// Client-side Supabase (anon key)
export const supabase = createClient<Database>(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// Server-side Supabase (service role — hanya di Server Components/API)
export const supabaseAdmin = () =>
  createClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );
