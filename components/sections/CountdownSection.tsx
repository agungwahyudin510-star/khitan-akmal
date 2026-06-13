"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useCountdown } from "@/hooks/useCountdown";
import { EVENTS } from "@/constants/data";

const units = [
  { key: "days" as const, label: "Hari" },
  { key: "hours" as const, label: "Jam" },
  { key: "minutes" as const, label: "Menit" },
  { key: "seconds" as const, label: "Detik" },
];

export default function CountdownSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const countdown = useCountdown(EVENTS[0]?.date ?? "");

  return (
    <section ref={ref} className="px-6 py-20 text-center batik-bg">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="max-w-sm mx-auto"
      >
        <p className="label-tag mb-2">Menuju Hari Bahagia</p>
        <h2 className="font-display text-3xl font-bold mb-2" style={{ color: "var(--brown)" }}>
          Hitung Mundur
        </h2>
        <div className="gold-line mb-10" />

        <div className="grid grid-cols-4 gap-2">
          {units.map((unit, i) => (
            <motion.div
              key={unit.key}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * i, duration: 0.5 }}
              className="card-cream py-3 px-1"
            >
              <p className="font-display text-3xl font-bold leading-none mb-1" style={{ color: "var(--gold)" }}>
                {String(countdown[unit.key]).padStart(2, "0")}
              </p>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>{unit.label}</p>
            </motion.div>
          ))}
        </div>

        <p className="text-xs mt-5" style={{ color: "var(--text-muted)" }}>{EVENTS[0]?.date}</p>
      </motion.div>
    </section>
  );
}