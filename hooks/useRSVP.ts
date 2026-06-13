import { useState } from "react";
import { supabase } from "@/lib/supabase";
import type { RSVPFormData } from "@/types";

type Status = "idle" | "loading" | "success" | "error";

export function useRSVP(invitationSlug: string) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  const submit = async (data: RSVPFormData) => {
    setStatus("loading");
    setError(null);

   const { error: sbError } = await supabase
  .from("rsvp")
  .insert([{ ...data, invitationSlug }] as any);

    if (sbError) {
      setError(sbError.message);
      setStatus("error");
    } else {
      setStatus("success");
    }
  };

  return { submit, status, error };
}
