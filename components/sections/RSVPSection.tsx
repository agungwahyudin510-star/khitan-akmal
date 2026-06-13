"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Check, Users } from "lucide-react";
import { useRSVP } from "@/hooks/useRSVP";
import type { RSVPFormData } from "@/types";

interface Props { slug: string; }

const attendanceOptions = [
  { value: "hadir" as const, label: "Hadir" },
  { value: "tidak_hadir" as const, label: "Tidak Hadir" },
  { value: "mungkin" as const, label: "Mungkin" },
];

export default function RSVPSection({ slug }: Props) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { submit, status } = useRSVP(slug);
  const [form, setForm] = useState<RSVPFormData>({
    name: "", attendance: "hadir", guestCount: 1, message: "",
  });

  if (status === "success") {
    return (
      <section className="px-6 py-20 text-center parang-bg">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="max-w-sm mx-auto">
          <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
            style={{ background: "var(--gold-pale)", border: "1px solid var(--gold)" }}>
            <Check size={28} style={{ color: "var(--gold)" }} />
          </div>
          <h3 className="font-display text-2xl font-bold mb-2" style={{ color: "var(--brown)" }}>Terima kasih!</h3>
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>Konfirmasi kehadiran kamu sudah kami terima.</p>
        </motion.div>
      </section>
    );
  }

  const inputStyle = {
    width: "100%",
    background: "var(--cream)",
    border: "1px solid var(--cream-deeper)",
    borderRadius: 12,
    padding: "12px 16px",
    color: "var(--text-main)",
    fontSize: 14,
    outline: "none",
  };

  return (
    <section ref={ref} className="px-6 py-20 parang-bg">
      <div className="max-w-sm mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <p className="label-tag mb-2">Konfirmasi</p>
          <h2 className="font-display text-3xl font-bold" style={{ color: "var(--brown)" }}>Kehadiran</h2>
          <div className="gold-line mt-3" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="space-y-4"
        >
          {/* Nama */}
          <div>
            <p className="label-tag mb-2">Nama</p>
            <input type="text" value={form.name} placeholder="Nama kamu"
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              style={inputStyle} />
          </div>

          {/* Kehadiran */}
          <div>
            <p className="label-tag mb-2">Kehadiran</p>
            <div className="grid grid-cols-3 gap-2">
              {attendanceOptions.map((opt) => (
                <button key={opt.value}
                  onClick={() => setForm({ ...form, attendance: opt.value })}
                  style={{
                    padding: "10px 0",
                    borderRadius: 12,
                    fontSize: 13,
                    fontWeight: 600,
                    border: form.attendance === opt.value ? "1px solid var(--gold)" : "1px solid var(--cream-deeper)",
                    background: form.attendance === opt.value ? "var(--gold)" : "var(--cream)",
                    color: form.attendance === opt.value ? "#fffdf5" : "var(--text-muted)",
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}>
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Jumlah tamu */}
          {form.attendance === "hadir" && (
            <div>
              <p className="label-tag mb-2">Jumlah Tamu</p>
              <div className="flex items-center gap-3 rounded-xl px-4 py-3"
                style={{ background: "var(--cream)", border: "1px solid var(--cream-deeper)" }}>
                <Users size={14} style={{ color: "var(--gold)" }} />
                <input type="number" min={1} max={10} value={form.guestCount}
                  onChange={(e) => setForm({ ...form, guestCount: Number(e.target.value) })}
                  style={{ background: "transparent", color: "var(--text-main)", fontSize: 14, width: "100%", outline: "none", border: "none" }} />
              </div>
            </div>
          )}

          {/* Pesan */}
          <div>
            <p className="label-tag mb-2">Doa &amp; Ucapan <span style={{ textTransform: "none", letterSpacing: 0, color: "var(--text-muted)", fontWeight: 400 }}>(opsional)</span></p>
            <textarea value={form.message} placeholder="Tulis doa atau ucapan..." rows={3}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              style={{ ...inputStyle, resize: "none" }} />
          </div>

          <button onClick={() => submit(form)}
            disabled={status === "loading" || !form.name.trim()}
            className="btn-gold w-full"
            style={{ opacity: (!form.name.trim() || status === "loading") ? 0.5 : 1 }}>
            {status === "loading" ? "Mengirim..." : "Kirim Konfirmasi"}
          </button>
        </motion.div>
      </div>
    </section>
  );
}