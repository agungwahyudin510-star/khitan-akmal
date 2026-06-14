"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { supabase } from "@/lib/supabase";
import type { GuestMessage } from "@/types";

export default function MessageSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [messages, setMessages] = useState<GuestMessage[]>([]);

  const fetchMessages = async () => {
    const { data } = await supabase
      .from("rsvp")
      .select("*")
      .not("message", "is", null)
      .neq("message", "")
      .order("createdAt", { ascending: false })
      .limit(20);
    if (data) setMessages(data as GuestMessage[]);
  };

  useEffect(() => {
    fetchMessages();

    // Realtime: auto update kalau ada RSVP baru masuk
    const channel = supabase
      .channel("rsvp-messages")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "rsvp" }, () => {
        fetchMessages();
      })
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, []);

  return (
    <section ref={ref} className="px-6 py-20 parang-bg">
      <div className="max-w-sm mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <p className="label-tag mb-2">Ucapan</p>
          <h2 className="font-display text-3xl font-bold" style={{ color: "var(--brown)" }}>
            Doa &amp; Pesan
          </h2>
          <div className="gold-line mt-3" />
        </motion.div>

        {messages.length === 0 ? (
          <p className="text-center text-sm" style={{ color: "var(--text-muted)" }}>
            Belum ada ucapan. Jadilah yang pertama! 🤲
          </p>
        ) : (
          <div className="space-y-3">
            {messages.map((msg, i) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 15 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 * i, duration: 0.4 }}
                className="card-cream p-4"
              >
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                    style={{ background: "var(--gold-pale)", border: "1px solid var(--gold)" }}>
                    <MessageCircle size={13} style={{ color: "var(--gold)" }} />
                  </div>
                  <div>
                    <p className="font-semibold text-sm mb-1" style={{ color: "var(--brown)" }}>
                      {msg.name}
                    </p>
                    <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                      {msg.message}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}