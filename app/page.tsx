"use client";

import { useState } from "react";
import { SITE_CONFIG } from "@/constants/data";
import { useMusicPlayer } from "@/hooks/useMusicPlayer";
import MusicToggle from "@/components/layout/MusicToggle";
import OpeningCover from "@/components/layout/OpeningCover";
import HeroSection from "@/components/sections/HeroSection";
import QuoteSection from "@/components/sections/QuoteSection";
import ChildSection from "@/components/sections/ChildSection";
import EventSection from "@/components/sections/EventSection";
import CountdownSection from "@/components/sections/CountdownSection";
import GiftSection from "@/components/sections/GiftSection";
import RSVPSection from "@/components/sections/RSVPSection";
import MessageSection from "@/components/sections/MessageSection";
import FooterSection from "@/components/sections/FooterSection";

export default function PreviewPage() {
  const [isOpened, setIsOpened] = useState(false);
  const { isPlaying, toggle } = useMusicPlayer(SITE_CONFIG.music);

  const handleOpen = () => {
    setIsOpened(true);
    if (!isPlaying) toggle();
  };

  if (!isOpened) {
    return <OpeningCover guestName="" onOpen={handleOpen} />;
  }

  return (
    <main className="relative overflow-x-hidden">
      <MusicToggle isPlaying={isPlaying} onToggle={toggle} />
      <HeroSection />
      <QuoteSection />
      <ChildSection />
      <EventSection />
      <CountdownSection />
      
      <GiftSection />
      <RSVPSection slug="preview" />
      <MessageSection />
      <FooterSection />
    </main>
  );
}