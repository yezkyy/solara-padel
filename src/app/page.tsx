"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { FullscreenMenu } from "@/components/layout/FullscreenMenu";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProgramsSection } from "@/components/sections/ProgramsSection";
import { FacilitiesSection } from "@/components/sections/FacilitiesSection";
import { CoachesSection } from "@/components/sections/CoachesSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { IntroLoader } from "@/components/ui/IntroLoader";
import { SmoothScrollProvider } from "@/components/ui/SmoothScrollProvider";

export default function HomePage() {
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleOpenBooking = (courtId?: string) => {
    if (courtId) {
      router.push(`/reservasi?court=${encodeURIComponent(courtId)}`);
    } else {
      router.push("/reservasi");
    }
  };

  const handleSelectProgram = (programId: string) => {
    const court = programId === "komunitas" ? "lapangan-komunitas" : "lapangan-utama";
    router.push(`/reservasi?court=${court}&program=${encodeURIComponent(programId)}`);
  };

  const handleSelectCoach = (coachName: string) => {
    router.push(`/reservasi?coach=${encodeURIComponent(coachName)}`);
  };

  return (
    <SmoothScrollProvider>
      {/* Intro Loader with Progress Bar */}
      <IntroLoader />

      {/* Main Page Layout */}
      <div className="min-h-screen flex flex-col bg-white text-[#252124]">
        {/* Header */}
        <SiteHeader
          onOpenMenu={() => setIsMenuOpen(true)}
          onOpenBooking={() => handleOpenBooking()}
        />

        {/* Main Content Sections */}
        <main className="flex-1">
          {/* Hero Section */}
          <HeroSection onOpenBooking={() => handleOpenBooking()} />

          {/* Programs Section */}
          <ProgramsSection onSelectProgram={handleSelectProgram} />

          {/* Facilities Section */}
          <FacilitiesSection onReserveCourt={(courtId) => handleOpenBooking(courtId)} />

          {/* Coaches Section */}
          <CoachesSection onSelectCoach={handleSelectCoach} />

          {/* Stats Section */}
          <StatsSection />

          {/* Testimonials Section */}
          <TestimonialsSection />
        </main>

        {/* Footer */}
        <SiteFooter onOpenBooking={() => handleOpenBooking()} />

        {/* Fullscreen Navigation Menu */}
        <FullscreenMenu
          isOpen={isMenuOpen}
          onClose={() => setIsMenuOpen(false)}
          onOpenBooking={() => handleOpenBooking()}
        />
      </div>
    </SmoothScrollProvider>
  );
}
