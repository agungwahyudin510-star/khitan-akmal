"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { QUOTE } from "@/constants/data";

export default function QuoteSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="px-6 py-20 text-center parang-bg">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="max-w-md mx-auto"
      >
        {/* Ornamen atas */}
        <p className="text-2xl mb-4" style={{ color: "var(--gold)", opacity: 0.5 }}>❦</p>

        {/* Ayat */}
        <p className="font-display text-3xl leading-loose mb-3" style={{ color: "var(--brown)" }}>
          {QUOTE.arabic}
        </p>

        <p className="text-sm italic mb-3" style={{ color: "var(--text-muted)" }}>{QUOTE.latin}</p>

        {/* Card terjemahan */}
        <div className="card-cream px-6 py-4 mb-4 mx-auto max-w-sm">
          <p className="leading-relaxed" style={{ color: "var(--brown-light)", fontSize: 15 }}>
            &ldquo;{QUOTE.translation}&rdquo;
          </p>
        </div>

        <p className="label-tag">{QUOTE.source}</p>
      </motion.div>
    </section>
  );
}