"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { CHILD, PARENTS } from "@/constants/data";
import { Heart } from "lucide-react";

export default function FooterSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="px-6 py-20 text-center batik-bg">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="max-w-sm mx-auto"
      >
        <p className="font-display text-3xl mb-2" style={{ color: "var(--gold)" }}>
          بَارَكَ اللهُ لَكُمْ
        </p>
        <p className="text-xs mb-6" style={{ color: "var(--text-muted)" }}>Barakallahu lakum</p>

        <div className="gold-line mb-6" />

        <p className="text-sm leading-relaxed mb-8" style={{ color: "var(--brown-light)" }}>
          Merupakan suatu kehormatan bagi kami apabila Bapak/Ibu/Saudara/i
          berkenan hadir dan memberikan doa restu.
        </p>

        <p className="label-tag mb-3">Keluarga</p>
        <p className="font-semibold" style={{ color: "var(--brown)" }}>{PARENTS.fatherName}</p>
        <p className="text-sm my-1" style={{ color: "var(--gold)" }}>&amp;</p>
        <p className="font-semibold" style={{ color: "var(--brown)" }}>{PARENTS.motherName}</p>

        <div className="gold-line my-8" />

        <p className="text-xs flex items-center justify-center gap-1" style={{ color: "var(--text-muted)" }}>
          Dibuat dengan <Heart size={10} style={{ color: "var(--gold)", fill: "var(--gold)" }} /> untuk {CHILD.nickname}
        </p>
      </motion.div>
    </section>
  );
}