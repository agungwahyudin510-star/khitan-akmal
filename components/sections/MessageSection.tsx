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

  useEffect(() => {
    supabase
      .from("rsvp")
      .select("*")
      .not("message", "is", null)
      .order("createdAt", { ascending: false })
      .limit(20)
      .then(({ data }) => {
        if (data) setMessages(data as GuestMessage[]);
      });
  }, []);

  if (messages.length === 0) return null;

  return (
    <section ref={ref} className="bg-zinc-950 px-6 py-20">
      <div className="max-w-sm mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <p className="text-amber-400 text-xs tracking-[0.3em] uppercase mb-2">
            Ucapan
          </p>
          <h2 className="font-display text-3xl font-bold text-white">
            Doa &amp; Pesan
          </h2>
        </motion.div>

        <div className="space-y-3">
          {messages.map((msg, i) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * i, duration: 0.4 }}
              className="bg-zinc-900 rounded-2xl p-4 border border-zinc-800"
            >
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-amber-400/10 border border-amber-400/30 flex items-center justify-center shrink-0">
                  <MessageCircle size={13} className="text-amber-400" />
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">{msg.name}</p>
                  <p className="text-zinc-400 text-sm mt-1 leading-relaxed">
                    {msg.message}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}