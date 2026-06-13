"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface Props {
  guestName: string;
  onOpen: () => void;
}

export default function OpeningCover({ guestName, onOpen }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center px-6 text-center overflow-hidden">

      {/* Background foto keluarga */}
      <Image
        src="/images/keluarga.jpg"
        alt="Foto Keluarga"
        fill
        className="object-cover object-center"
        priority
      />

      {/* Overlay gelap + gradient */}
      <div className="absolute inset-0 bg-black/50" />
      <div className="absolute inset-0" style={{
        background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 50%, rgba(0,0,0,0.3) 100%)"
      }} />

      {/* Konten */}
      <div className="relative z-10 flex flex-col items-center">

        {/* Bismillah */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-6"
        >
          <p className="font-display text-3xl mb-1" style={{ color: "#f0d080" }}>
            بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
          </p>
          <p className="text-xs tracking-widest text-white/70">
            Bismillahirrahmanirrahim
          </p>
        </motion.div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="w-12 h-px mb-6"
          style={{ background: "linear-gradient(90deg, transparent, #f0d080, transparent)" }}
        />

        {/* Label */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-xs tracking-[0.3em] uppercase text-white/60 mb-4"
        >
          Undangan Walimatul Khitan
        </motion.p>

        {/* Kepada */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="mb-8 px-6 py-4 rounded-xl"
          style={{
            background: "rgba(255,255,255,0.1)",
            border: "1px solid rgba(240,208,128,0.4)",
            backdropFilter: "blur(8px)",
          }}
        >
          <p className="text-xs mb-1 text-white/60">Kepada Yth.</p>
          <p className="font-display text-2xl font-bold text-white">
            {guestName}
          </p>
        </motion.div>

        {/* CTA */}
        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.4 }}
          whileTap={{ scale: 0.96 }}
          onClick={onOpen}
          className="mb-6 px-8 py-3 rounded-full font-semibold text-sm tracking-wide"
          style={{ background: "#b8860b", color: "#fffdf5" }}
        >
          ✦ Buka Undangan
        </motion.button>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="text-xs text-white/40"
        >
          Mohon aktifkan suara untuk pengalaman terbaik
        </motion.p>
      </div>
    </div>
  );
}