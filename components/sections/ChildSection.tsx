"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { Baby, Calendar } from "lucide-react";
import { CHILD } from "@/constants/data";

export default function ChildSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="px-6 py-20 batik-bg">
      <div className="max-w-sm mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <p className="label-tag mb-2">Yang Dikhitan</p>
          <h2 className="font-display text-3xl font-bold" style={{ color: "var(--brown)" }}>
            {CHILD.nickname}
          </h2>
          <div className="gold-line mt-3" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="card-cream overflow-hidden"
        >
          <div className="relative w-full h-70">
            <Image src={CHILD.photo ?? "/images/child.jpg"} alt={CHILD.name} fill className="object-cover object-top" />
            <div className="absolute inset-0" style={{ background: "linear-gradient(to top, var(--cream) 0%, transparent 30%)" }} />
          </div>

          <div className="px-5 pb-5 pt-3 space-y-4">
            <div>
              <p className="label-tag mb-1">Nama Lengkap</p>
              <p className="font-semibold" style={{ color: "var(--brown)" }}>{CHILD.name}</p>
            </div>

            <div className="flex gap-5">
              <div className="flex items-start gap-2">
                <Baby size={14} style={{ color: "var(--gold)", marginTop: 2 }} />
                <div>
                  <p className="label-tag" style={{ fontSize: 9 }}>Anak ke 2</p>
                  <p className="text-sm" style={{ color: "var(--brown-light)" }}>{CHILD.birthOrder}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Calendar size={14} style={{ color: "var(--gold)", marginTop: 2 }} />
                <div>
                  <p className="label-tag" style={{ fontSize: 9 }}>Lahir</p>
                  <p className="text-sm" style={{ color: "var(--brown-light)" }}>{CHILD.birthDate}</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}