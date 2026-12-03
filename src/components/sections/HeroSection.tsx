"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Trophy, ShieldCheck, Compass, Calendar, Clock } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { scrollToTarget } from "@/lib/scroll";

interface HeroSectionProps {
  onOpenBooking: () => void;
}

export function HeroSection({ onOpenBooking }: HeroSectionProps) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const headlineWords = ["KUASAI", "SETIAP", "PUKULAN."];

  return (
    <section
      id="hero"
      className="relative min-h-[85vh] sm:min-h-[90vh] lg:min-h-screen flex items-center pt-24 sm:pt-28 pb-12 sm:pb-16 overflow-hidden bg-[#252124]"
      aria-label="Hero Solara Padel"
    >
      {/* Background Image Container with Light Parallax */}
      <div
        className="absolute inset-0 z-0 will-change-transform"
        style={{
          transform: `translateY(${Math.min(scrollY * 0.2, 100)}px)`,
        }}
      >
        {/* Desktop Image */}
        <div className="hidden sm:block absolute inset-0">
          <Image
            src="/images/hero/solara-hero-desktop.jpg"
            alt="Dua pemain padel bertanding di lapangan kaca Solara Padel"
            fill
            priority
            className="object-cover object-center brightness-[0.85] scale-105 transition-transform duration-1000"
            sizes="100vw"
          />
        </div>

        {/* Mobile Image */}
        <div className="sm:hidden absolute inset-0">
          <Image
            src="/images/hero/solara-hero-mobile.jpg"
            alt="Pemain padel memegang raket solid di lapangan kaca Solara Padel"
            fill
            priority
            className="object-cover object-top brightness-[0.85]"
            sizes="100vw"
          />
        </div>

        {/* Multi-layered Gradients for Absolute Text Contrast & Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/75 sm:via-black/60 to-black/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#252124] via-transparent to-black/50" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl lg:max-w-3xl">
          {/* Eyebrow Tag with Slide-Down Animation */}
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-white text-[11px] sm:text-xs font-semibold uppercase tracking-wider mb-5 sm:mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-[#6e1f35] ring-2 ring-white/30" />
            <span>Klub Olahraga Padel Premium</span>
          </motion.div>

          {/* Headline with Staggered Word Reveal */}
          <h1 className="text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white tracking-tight leading-[1.0] sm:leading-[0.95] mb-5 sm:mb-6 flex flex-wrap gap-x-2.5 sm:gap-x-4">
            {headlineWords.map((word, idx) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 35, rotateX: -15 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{
                  duration: 0.7,
                  delay: 0.15 + idx * 0.12,
                  ease: [0.21, 0.47, 0.32, 0.98],
                }}
                className="inline-block transition-transform duration-300 ease-out hover:scale-105"
                style={{
                  textShadow: "0 3px 20px rgba(0,0,0,0.6)",
                }}
              >
                {word}
              </motion.span>
            ))}
          </h1>

          {/* Subtitle / Description with Fade Up */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="text-sm sm:text-lg lg:text-xl text-white/90 leading-relaxed font-normal mb-8 max-w-xl text-balance drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]"
          >
            Temukan pengalaman bermain padel yang lebih seru di Solara Padel—tempat untuk berlatih, berkompetisi, dan bertemu komunitas baru.
          </motion.p>

          {/* CTA Buttons with Staggered Fade Up & Micro-interactions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.65, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 mb-10 sm:mb-12"
          >
            <Button
              variant="primary"
              size="lg"
              onClick={onOpenBooking}
              className="bg-[#6e1f35] hover:bg-[#481323] text-white shadow-xl shadow-[#6e1f35]/30 group font-bold tracking-tight hover:scale-[1.02] active:scale-[0.98] transition-transform"
            >
              <Calendar className="w-4 h-4 mr-2" />
              Reservasi Lapangan
            </Button>

            <Button
              variant="outline"
              size="lg"
              onClick={() => scrollToTarget("#fasilitas", -80)}
              className="border-white/30 text-white hover:bg-white/15 hover:border-white font-medium hover:scale-[1.02] active:scale-[0.98] transition-transform"
            >
              <Compass className="w-4 h-4 mr-2 group-hover:rotate-45 transition-transform duration-300" />
              Jelajahi Fasilitas
            </Button>
          </motion.div>

          {/* Trust Badges with Staggered Appearance */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="pt-6 border-t border-white/20 grid grid-cols-2 sm:grid-cols-3 gap-3.5 text-white/85 text-xs sm:text-sm"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0">
                <Trophy className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
              </div>
              <span className="font-medium">Regulasi Resmi FIP</span>
            </div>
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0">
                <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
              </div>
              <span className="font-medium">Kaca Panoramik 12mm</span>
            </div>
            <div className="hidden sm:flex items-center gap-2.5">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0">
                <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
              </div>
              <span className="font-medium">Buka Setiap Hari</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
