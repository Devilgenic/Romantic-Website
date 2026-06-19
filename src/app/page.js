"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import IntroFlow from "./_components/IntroFlow";
import HeroSection from "./_components/HeroSection";
import SectionDivider from "./_components/SectionDivider";
import CursorSparkle from "./_components/CursorSparkle";
import VibeButton from "./_components/VibeButton";

// Dynamic imports for performance — load heavier sections lazily
const StarBackground = dynamic(
  () => import("./_components/StarBackground"),
  { ssr: false }
);
const PortraitSection = dynamic(
  () => import("./_components/PortraitSection")
);
const FriendshipCards = dynamic(
  () => import("./_components/FriendshipCards")
);
const LoveNotes = dynamic(
  () => import("./_components/LoveNotes")
);
const FinalMessage = dynamic(
  () => import("./_components/FinalMessage")
);
const EndingSection = dynamic(
  () => import("./_components/EndingSection"),
  { ssr: false }
);

export default function Home() {
  const [introComplete, setIntroComplete] = useState(false);

  return (
    <main className="relative">
      {/* Cursor sparkle trail — desktop only */}
      <CursorSparkle />

      {/* Floating vibe button — bottom right */}
      <VibeButton />

      {/* Intro flow overlay — shows until she clicks through */}
      {!introComplete && (
        <IntroFlow onComplete={() => setIntroComplete(true)} />
      )}

      {/* Animated star & paint stroke background */}
      <StarBackground />

      {/* Content sections */}
      <div className="relative z-10">
        {/* 1. Hero Section */}
        <HeroSection />

        <SectionDivider />

        {/* 2. Portrait Section — Photo reveal */}
        <PortraitSection />

        <SectionDivider />

        {/* 3. Friendship Cards — Interactive romantic message cards */}
        <FriendshipCards />

        <SectionDivider />

        {/* 4. Hidden Love Notes */}
        <LoveNotes />

        <SectionDivider />

        {/* 5. Final Emotional Section */}
        <FinalMessage />

        <SectionDivider />

        {/* 6. Ending Section */}
        <EndingSection />
      </div>
    </main>
  );
}
