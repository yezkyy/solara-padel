"use client";

import React from "react";
import Image from "next/image";
import { MapPin, Phone, Mail, Calendar, ArrowRight } from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { scrollToTarget } from "@/lib/scroll";

interface SiteFooterProps {
  onOpenBooking: () => void;
}

export function SiteFooter({ onOpenBooking }: SiteFooterProps) {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    scrollToTarget(target, -80);
  };

  return (
    <footer id="tentang" className="bg-[#481323] text-white pt-20 pb-12 overflow-hidden relative">
      {/* Subtle brand glow in corner */}
      <div
        className="absolute top-0 right-0 w-96 h-96 bg-[#6e1f35] rounded-full blur-[140px] opacity-40 pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Banner CTA Section - Refined Editorial Treatment */}
        <MotionReveal className="relative overflow-hidden bg-gradient-to-br from-[#6e1f35] via-[#631c30] to-[#481323] rounded-[2.25rem] p-8 sm:p-12 lg:p-14 mb-16 border border-white/20 shadow-2xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 lg:gap-12">
          {/* Subtle background glow */}
          <div
            className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-white/5 blur-3xl pointer-events-none"
            aria-hidden="true"
          />

          <div className="max-w-xl relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white/15 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-wider text-white mb-4 border border-white/25">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              Ayo Mulai Bermain
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
              Siap Turun ke Lapangan?
            </h2>
            <p className="mt-3.5 text-white/90 text-sm sm:text-base lg:text-lg leading-relaxed text-balance">
              Jadwalkan sesi tanding, ikuti program pembinaan, atau gabung dalam sesi sosial mingguan kami di Solara Padel.
            </p>
          </div>

          {/* Clean, Aligned, Never-Wrapping CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 flex-shrink-0 w-full sm:w-auto relative z-10">
            <button
              type="button"
              onClick={onOpenBooking}
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white text-[#481323] hover:bg-[#f7f3f4] font-black text-sm sm:text-base tracking-tight shadow-xl shadow-black/20 hover:scale-105 active:scale-95 transition-all cursor-pointer whitespace-nowrap"
            >
              <Calendar className="w-4 h-4 text-[#6e1f35]" />
              <span>Reservasi Lapangan</span>
              <ArrowRight className="w-4 h-4 text-[#6e1f35]" />
            </button>

            <a
              href="#program"
              onClick={(e) => handleNavClick(e, "#program")}
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full border-2 border-white/30 text-white hover:bg-white/15 hover:border-white font-bold text-sm sm:text-base tracking-tight transition-all cursor-pointer whitespace-nowrap active:scale-95 text-center"
            >
              <span>Lihat Program</span>
            </a>
          </div>
        </MotionReveal>

        {/* Links & Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-16 border-b border-white/10">
          {/* Brand Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-10 h-10 rounded-full bg-white p-1 shadow-md flex items-center justify-center overflow-hidden flex-shrink-0">
                <Image
                  src="/logo/solara-logo.png"
                  alt="Logo Emblem Solara Padel"
                  fill
                  sizes="40px"
                  className="object-contain p-0.5"
                />
              </div>
              <span className="font-extrabold text-xl uppercase tracking-wider text-white">
                Solara Padel
              </span>
            </div>
            <p className="text-white/70 text-sm leading-relaxed max-w-sm mb-6">
              Solara Padel adalah brand klub olahraga padel fiktif berstandar modern di Indonesia. Kami menghadirkan arena berstandar regulasi internasional, pelatih berlisensi, dan atmosfer komunitas yang bersahabat.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                aria-label="Instagram Solara Padel (Demo)"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                aria-label="YouTube Solara Padel (Demo)"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                aria-label="Facebook Solara Padel (Demo)"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Navigasi Cepat */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white/50 mb-4">
              Navigasi Cepat
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="#hero"
                  onClick={(e) => {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="text-white/80 hover:text-white transition-colors"
                >
                  Beranda
                </a>
              </li>
              <li>
                <a
                  href="#program"
                  onClick={(e) => handleNavClick(e, "#program")}
                  className="text-white/80 hover:text-white transition-colors"
                >
                  Program Latihan
                </a>
              </li>
              <li>
                <a
                  href="#fasilitas"
                  onClick={(e) => handleNavClick(e, "#fasilitas")}
                  className="text-white/80 hover:text-white transition-colors"
                >
                  Fasilitas Lapangan
                </a>
              </li>
              <li>
                <a
                  href="#pelatih"
                  onClick={(e) => handleNavClick(e, "#pelatih")}
                  className="text-white/80 hover:text-white transition-colors"
                >
                  Pelatih & Instruktur
                </a>
              </li>
              <li>
                <a
                  href="#statistik"
                  onClick={(e) => handleNavClick(e, "#statistik")}
                  className="text-white/80 hover:text-white transition-colors"
                >
                  Statistik Klub
                </a>
              </li>
            </ul>
          </div>

          {/* Jam Operasional */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white/50 mb-4">
              Jam Operasional
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <span className="block text-white font-medium">Senin – Jumat</span>
                <span className="text-white/60 text-xs">06.00 – 23.00 WIB</span>
              </li>
              <li>
                <span className="block text-white font-medium">Sabtu & Minggu</span>
                <span className="text-white/60 text-xs">06.00 – 24.00 WIB</span>
              </li>
              <li className="pt-2">
                <span className="inline-block px-2.5 py-1 bg-white/10 rounded-md text-[11px] text-white/80">
                  Layanan Buka Setiap Hari
                </span>
              </li>
            </ul>
          </div>

          {/* Kontak Demonstrasi */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white/50 mb-4">
              Kontak Demonstrasi
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-white/60 mt-0.5 flex-shrink-0" />
                <span className="text-xs leading-relaxed">
                  Kawasan Olahraga Modern, Jakarta Selatan, Indonesia
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-white/60 flex-shrink-0" />
                <span className="text-xs">+62 812-SOLARA-PADEL</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-white/60 flex-shrink-0" />
                <span className="text-xs">halo@solarapadel.id</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Disclaimer & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>
            © 2026 Solara Padel Club. Seluruh hak cipta dilindungi. Proyek fiktif untuk portofolio & demonstrasi antarmuka.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-[11px] text-white/40">
              Dibangun dengan Next.js App Router & Tailwind CSS
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
