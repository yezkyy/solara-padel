"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { X, ArrowRight, MapPin, Mail, Phone, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { stopLenis, startLenis, scrollToTarget } from "@/lib/scroll";

interface FullscreenMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenBooking: () => void;
}

const NAV_ITEMS = [
  { label: "Program Latihan", href: "#program", description: "Dari pemula hingga kelas intensif turnamen" },
  { label: "Fasilitas Lapangan", href: "#fasilitas", description: "Center Court & Community Court standar FIP" },
  { label: "Pelatih & Komunitas", href: "#pelatih", description: "Kenali instruktur berlisensi kami" },
  { label: "Statistik Klub", href: "#statistik", description: "Ringkasan demonstrasi ekosistem Solara" },
  { label: "Testimoni", href: "#testimoni", description: "Pengalaman para pemain di lapangan" },
];

export function FullscreenMenu({ isOpen, onClose, onOpenBooking }: FullscreenMenuProps) {
  useEffect(() => {
    if (isOpen) {
      stopLenis();
      document.body.style.overflow = "hidden";
    } else {
      startLenis();
      document.body.style.overflow = "";
    }

    return () => {
      startLenis();
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleNavClick = (href: string) => {
    onClose();
    setTimeout(() => {
      scrollToTarget(href, -80);
    }, 200);
  };

  const handleBookingClick = () => {
    onClose();
    setTimeout(() => {
      onOpenBooking();
    }, 200);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="fixed inset-0 z-50 bg-[#481323] text-white flex flex-col justify-between overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi layar penuh"
        >
          {/* Top Bar */}
          <div className="max-w-7xl w-full mx-auto px-6 sm:px-10 py-6 flex items-center justify-between border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-full bg-white p-1 shadow-md flex items-center justify-center overflow-hidden flex-shrink-0">
                <Image
                  src="/logo/solara-logo.png"
                  alt="Logo Solara Padel"
                  fill
                  sizes="40px"
                  className="object-contain p-0.5"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-black tracking-wider text-lg uppercase text-white">
                  Solara Padel
                </span>
                <span className="text-[10px] tracking-widest font-semibold uppercase text-white/70">
                  Klub Olahraga Padel
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-label="Tutup menu navigasi"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Main Links with staggered entrance */}
          <div className="max-w-7xl w-full mx-auto px-6 sm:px-10 py-10 sm:py-12 flex-1 flex flex-col justify-center">
            <nav className="space-y-3 sm:space-y-4" aria-label="Daftar Menu Layar Penuh">
              {NAV_ITEMS.map((item, idx) => (
                <motion.button
                  key={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  onClick={() => handleNavClick(item.href)}
                  className="group flex flex-col sm:flex-row sm:items-baseline justify-between w-full text-left py-3 px-2 rounded-xl border-b border-white/10 hover:border-white/30 hover:bg-white/5 transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="text-xs font-mono text-white/50 tracking-wider">
                      0{idx + 1}
                    </span>
                    <span className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight group-hover:translate-x-2 transition-transform duration-300">
                      {item.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-1 sm:mt-0 text-white/60 group-hover:text-white transition-colors">
                    <span className="text-xs sm:text-sm font-medium">
                      {item.description}
                    </span>
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </div>
                </motion.button>
              ))}
            </nav>

            {/* CTA in Menu */}
            <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <Button
                variant="white"
                size="lg"
                onClick={handleBookingClick}
                className="w-full sm:w-auto text-[#481323] font-bold shadow-lg hover:scale-105 transition-transform"
              >
                <Calendar className="w-4 h-4 mr-2 text-[#6e1f35]" />
                Reservasi Lapangan Online
              </Button>
              <p className="text-xs text-white/60">
                Jadwal sesi pagi, sore, dan malam buka setiap hari.
              </p>
            </div>
          </div>

          {/* Footer Info */}
          <div className="max-w-7xl w-full mx-auto px-6 sm:px-10 py-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs text-white/70">
            <div className="flex flex-wrap gap-4 sm:gap-6 items-center">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-white/90" />
                Jakarta Selatan, Indonesia
              </span>
              <span className="flex items-center gap-1.5">
                <Phone className="w-4 h-4 text-white/90" />
                +62 812-3456-7890
              </span>
              <span className="flex items-center gap-1.5">
                <Mail className="w-4 h-4 text-white/90" />
                halo@solarapadel.id
              </span>
            </div>
            <p className="text-white/50">
              © 2026 Solara Padel Club. Seluruh hak cipta dilindungi.
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
