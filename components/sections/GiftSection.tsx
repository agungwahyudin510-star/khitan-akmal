"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Copy, Check } from "lucide-react";
import { GIFT_INFO } from "@/constants/data";

export default function GiftSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(GIFT_INFO.accountNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section ref={ref} className="px-6 py-20 batik-bg">
      <div className="max-w-sm mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <p className="label-tag mb-2">Hadiah</p>
          <h2 className="font-display text-3xl font-bold mb-2" style={{ color: "var(--brown)" }}>
            Kirim Doa &amp; Hadiah
          </h2>
          <div className="gold-line" />
          <p className="text-sm mt-4 leading-relaxed" style={{ color: "var(--text-muted)" }}>
            Kehadiran dan doa kalian adalah hadiah terbaik. Namun jika ingin
            memberikan hadiah, berikut informasinya.
          </p>
        </motion.div>

        {/* Card Rekening */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="card-cream p-6"
        >
          {/* Bank & pemilik */}
          <div className="text-center mb-5">
            <p className="label-tag mb-1">{GIFT_INFO.bankName}</p>
            <p className="text-sm" style={{ color: "var(--text-muted)" }}>
              a.n. {GIFT_INFO.accountHolder}
            </p>
          </div>

          {/* Nomor rekening */}
          <div
            className="flex items-center justify-between rounded-xl px-5 py-4"
            style={{ background: "var(--cream-dark)", border: "1px solid var(--cream-deeper)" }}
          >
            <p className="font-display text-2xl font-bold tracking-wider" style={{ color: "var(--brown)" }}>
              {GIFT_INFO.accountNumber}
            </p>
            <button
              onClick={handleCopy}
              aria-label="Salin nomor rekening"
              style={{ color: copied ? "green" : "var(--gold)" }}
            >
              {copied ? <Check size={18} /> : <Copy size={18} />}
            </button>
          </div>

          {copied && (
            <p className="text-xs text-center mt-2" style={{ color: "var(--gold)" }}>
              Nomor rekening disalin!
            </p>
          )}
        </motion.div>

      </div>
    </section>
  );
}