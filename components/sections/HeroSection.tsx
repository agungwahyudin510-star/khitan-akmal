"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { CHILD, PARENTS } from "@/constants/data";

export default function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 py-24 text-center batik-bg">

      {/* Label */}
      <motion.p
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="label-tag mb-6"
      >
        Walimatul Khitan
      </motion.p>

      {/* Foto */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="relative w-40 h-40 rounded-full overflow-hidden mb-6 mx-auto"
        style={{ border: "3px solid var(--gold-pale)", boxShadow: "0 0 0 6px var(--cream-darker, #ede0c4)" }}
      >
        <Image src={CHILD.photo ?? "/images/akmal.jpg"} alt={CHILD.name} fill className="object-cover object-top" />
      </motion.div>

      {/* Nama */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="mb-2"
      >
        <p className="text-sm mb-1" style={{ color: "var(--text-muted)" }}>{CHILD.birthOrder}</p>
        <h1 className="font-display text-5xl font-bold" style={{ color: "var(--brown)" }}>
          {CHILD.nickname}
        </h1>
        <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>{CHILD.name}</p>
      </motion.div>

      {/* Gold divider */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.7, duration: 0.5 }}
        className="gold-line my-7"
      />

      {/* Orang tua */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
      >
        <p className="label-tag mb-3">Putra dari</p>
        <p className="font-semibold" style={{ color: "var(--brown)" }}>{PARENTS.fatherName}</p>
        <p className="text-sm my-1" style={{ color: "var(--gold)" }}>&amp;</p>
        <p className="font-semibold" style={{ color: "var(--brown)" }}>{PARENTS.motherName}</p>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-px h-10 mx-auto" style={{ background: "linear-gradient(to bottom, var(--gold), transparent)" }} />
      </motion.div>
    </section>
  );
}