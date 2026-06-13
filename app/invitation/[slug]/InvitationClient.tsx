"use client";

import { useState } from "react";
import { SITE_CONFIG } from "@/constants/data";
import { useMusicPlayer } from "@/hooks/useMusicPlayer";

// Layout
import MusicToggle from "@/components/layout/MusicToggle";
import OpeningCover from "@/components/layout/OpeningCover";

// Sections (diimport tapi belum dibuild detail)
import HeroSection from "@/components/sections/HeroSection";
import QuoteSection from "@/components/sections/QuoteSection";
import ChildSection from "@/components/sections/ChildSection";
import EventSection from "@/components/sections/EventSection";
import CountdownSection from "@/components/sections/CountdownSection";
import GallerySection from "@/components/sections/GallerySection";
import GiftSection from "@/components/sections/GiftSection";
import RSVPSection from "@/components/sections/RSVPSection";
import MessageSection from "@/components/sections/MessageSection";
import FooterSection from "@/components/sections/FooterSection";

interface Props {
  guestName: string;
  slug: string;
}

export default function InvitationClient({ guestName, slug }: Props) {
  const [isOpened, setIsOpened] = useState(false);
  const { isPlaying, toggle } = useMusicPlayer(SITE_CONFIG.music);

  const handleOpen = () => {
    setIsOpened(true);
    // Autoplay music setelah user gesture (bypass autoplay policy)
    if (!isPlaying) toggle();
  };

  if (!isOpened) {
    return <OpeningCover guestName={guestName} onOpen={handleOpen} />;
  }

  return (
    <main className="relative overflow-x-hidden">
      <MusicToggle isPlaying={isPlaying} onToggle={toggle} />
      <HeroSection />
      <QuoteSection />
      <ChildSection />
      <EventSection />
      <CountdownSection />
      <GallerySection />
      <GiftSection />
      <RSVPSection slug={slug} />
      <MessageSection />
      <FooterSection />
    </main>
  );
}
 