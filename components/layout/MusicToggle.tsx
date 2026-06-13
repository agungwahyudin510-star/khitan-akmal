"use client";

import { Volume2, VolumeX } from "lucide-react";

interface Props {
  isPlaying: boolean;
  onToggle: () => void;
}

export default function MusicToggle({ isPlaying, onToggle }: Props) {
  return (
    <button
      onClick={onToggle}
      aria-label={isPlaying ? "Matikan musik" : "Nyalakan musik"}
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 text-xs px-3 py-2 rounded-full"
      style={{
        background: "var(--cream)",
        border: "1px solid var(--gold-pale)",
        color: "var(--gold)",
        backdropFilter: "blur(8px)",
        boxShadow: "0 2px 12px rgba(184,134,11,0.15)",
      }}
    >
      {isPlaying ? <Volume2 size={13} /> : <VolumeX size={13} />}
      <span style={{ color: "var(--brown-light)" }}>{isPlaying ? "Musik On" : "Musik Off"}</span>
    </button>
  );
}