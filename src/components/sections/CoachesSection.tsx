"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Award, CheckCircle2, Calendar, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { Button } from "@/components/ui/Button";
import { coachesData } from "@/data/coaches";

interface CoachesSectionProps {
  onSelectCoach?: (coachName: string) => void;
}

export function CoachesSection({ onSelectCoach }: CoachesSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const activeCoach = coachesData[currentIndex];

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? coachesData.length - 1 : prev - 1));
  }, []);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev === coachesData.length - 1 ? 0 : prev + 1));
  }, []);

  // Keyboard navigation for accessibility - only when not focused on an input/textarea
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Guard against firing carousel hotkeys while typing in input fields
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === "ArrowLeft") {
        handlePrev();
      } else if (e.key === "ArrowRight") {
        handleNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handlePrev, handleNext]);

  return (
    <section
      id="pelatih"
      className="py-20 sm:py-28 bg-white relative"
      role="region"
      aria-roledescription="carousel"
      aria-label="Carousel Profil Pelatih Solara Padel"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <MotionReveal className="max-w-2xl">
            <SectionHeading
              eyebrow="INSTRUKTUR TERSERTIFIKASI"
              title="Pelatih Berpengalaman untuk Mengasah Teknik Anda."
              description="Belajar langsung dari praktisi padel dengan pengalaman turnamen internasional dan sertifikasi kepelatihan Federasi Padel."
            />
          </MotionReveal>

          {/* Carousel Arrows */}
          <MotionReveal delay={0.15} className="flex items-center gap-3 self-start md:self-end">
            <button
              onClick={handlePrev}
              className="w-12 h-12 rounded-full border border-[#e8e1e4] bg-white text-[#252124] hover:bg-[#6e1f35] hover:text-white hover:border-[#6e1f35] flex items-center justify-center transition-all duration-300 shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6e1f35] hover:scale-105 active:scale-95"
              aria-label="Pelatih sebelumnya"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="w-12 h-12 rounded-full border border-[#e8e1e4] bg-white text-[#252124] hover:bg-[#6e1f35] hover:text-white hover:border-[#6e1f35] flex items-center justify-center transition-all duration-300 shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6e1f35] hover:scale-105 active:scale-95"
              aria-label="Pelatih berikutnya"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </MotionReveal>
        </div>

        {/* Carousel Featured Card with AnimatePresence */}
        <div className="bg-[#f7f3f4] rounded-[2rem] border border-[#e8e1e4] p-6 sm:p-10 lg:p-12 shadow-sm overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCoach.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              aria-live="polite"
            >
              {/* Coach Portrait Image */}
              <div className="lg:col-span-5 relative">
                <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden bg-[#e8e1e4] shadow-md">
                  <Image
                    src={activeCoach.image}
                    alt={`Potret ${activeCoach.name}`}
                    fill
                    className="object-cover object-top transition-transform duration-700 hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    priority
                  />
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[#6e1f35] text-xs font-bold tracking-wide shadow-md">
                      <Sparkles className="w-3.5 h-3.5" />
                      {activeCoach.role}
                    </span>
                  </div>
                </div>
              </div>

              {/* Coach Details & Bio */}
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono text-[#777078] mb-2 uppercase tracking-wider">
                    <span>Profil 0{currentIndex + 1} dari 0{coachesData.length}</span>
                    <span>•</span>
                    <span>Instruktur Fiktif Solara</span>
                  </div>

                  <h3 className="text-3xl sm:text-4xl font-black text-[#252124] tracking-tight mb-2">
                    {activeCoach.name}
                  </h3>

                  <p className="text-sm font-bold text-[#6e1f35] uppercase tracking-wider mb-5">
                    {activeCoach.specialty}
                  </p>

                  <p className="text-[#252124]/80 text-base sm:text-lg leading-relaxed mb-6 font-normal">
                    {activeCoach.bio}
                  </p>

                  {/* Key Qualifications */}
                  <div className="space-y-3 pt-5 border-t border-[#e8e1e4] mb-6">
                    <div className="flex items-center gap-3 text-sm text-[#252124]">
                      <div className="w-6 h-6 rounded-full bg-[#6e1f35]/10 text-[#6e1f35] flex items-center justify-center flex-shrink-0">
                        <Award className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-semibold">{activeCoach.certifications}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-[#252124]">
                      <div className="w-6 h-6 rounded-full bg-[#6e1f35]/10 text-[#6e1f35] flex items-center justify-center flex-shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-semibold">{activeCoach.experience}</span>
                    </div>
                  </div>

                  {onSelectCoach && (
                    <div className="mb-6">
                      <Button
                        variant="primary"
                        size="md"
                        onClick={() => onSelectCoach(activeCoach.name)}
                        className="shadow-sm font-bold hover:scale-105 transition-transform"
                      >
                        <Calendar className="w-4 h-4 mr-2" />
                        Jadwalkan Sesi Privat Bersama {activeCoach.name.split(" ")[0]}
                      </Button>
                    </div>
                  )}
                </div>

                {/* Specializations & Highlights */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-[#e8e1e4]">
                  <span className="px-3 py-1 rounded-full bg-white border border-[#e8e1e4] text-[#252124] text-xs font-semibold">
                    {activeCoach.role}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white border border-[#e8e1e4] text-[#6e1f35] text-xs font-semibold">
                    {activeCoach.specialty}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Coach Navigation Thumbnails */}
        <div className="flex items-center justify-center gap-3 sm:gap-4 mt-8">
          {coachesData.map((c, idx) => {
            const isThumbActive = idx === currentIndex;

            return (
              <button
                key={c.id}
                onClick={() => setCurrentIndex(idx)}
                className={`flex items-center gap-3 p-2 pr-4 rounded-full border transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6e1f35] ${
                  isThumbActive
                    ? "bg-white border-[#6e1f35] shadow-md ring-2 ring-[#6e1f35]/20 scale-105"
                    : "bg-[#f7f3f4] border-[#e8e1e4] hover:bg-white hover:border-[#6e1f35]/30 opacity-70 hover:opacity-100"
                }`}
                aria-label={`Pilih pelatih ${c.name}`}
                aria-current={isThumbActive ? "true" : undefined}
              >
                <div className="relative w-8 h-8 rounded-full overflow-hidden bg-[#e8e1e4]">
                  <Image src={c.image} alt={c.name} fill sizes="32px" className="object-cover object-top" />
                </div>
                <div className="text-left hidden sm:block">
                  <p className="text-xs font-bold text-[#252124] leading-tight">{c.name}</p>
                  <p className="text-[10px] text-[#777078] leading-tight">{c.role.split(" ")[0]}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
