"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Clock, MapPin, ExternalLink } from "lucide-react";
import { EVENTS } from "@/constants/data";

export default function EventSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="px-6 py-20 parang-bg">
      <div className="max-w-sm mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <p className="label-tag mb-2">Jadwal</p>
          <h2 className="font-display text-3xl font-bold" style={{ color: "var(--brown)" }}>Detail Acara</h2>
          <div className="gold-line mt-3" />
        </motion.div>

        <div className="space-y-4">
          {EVENTS.map((event, i) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.15, duration: 0.5 }}
              className="card-cream p-5"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-display text-lg font-bold" style={{ color: "var(--brown)" }}>
                  {event.title}
                </h3>
                <span className="text-xs px-2 py-1 rounded-full font-semibold"
                  style={{ background: "var(--gold-pale)", color: "var(--gold)" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <p className="text-sm font-semibold mb-3" style={{ color: "var(--gold)" }}>{event.date}</p>

              <div className="flex items-center gap-2 text-sm mb-2" style={{ color: "var(--text-muted)" }}>
                <Clock size={13} style={{ color: "var(--gold)" }} />
                <span>{event.time}</span>
              </div>

              <div className="flex items-start gap-2 text-sm mb-4" style={{ color: "var(--text-muted)" }}>
                <MapPin size={13} style={{ color: "var(--gold)", marginTop: 2 }} />
                <div>
                  <p className="font-medium" style={{ color: "var(--brown-light)" }}>{event.venue}</p>
                  <p className="text-xs mt-0.5">{event.address}</p>
                </div>
              </div>

              <a href={event.mapsUrl} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-semibold hover:underline"
                style={{ color: "var(--gold)" }}>
                <ExternalLink size={11} />
                Buka di Google Maps
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}