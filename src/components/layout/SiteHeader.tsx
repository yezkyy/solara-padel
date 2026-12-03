"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, Calendar } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { scrollToTarget } from "@/lib/scroll";

interface SiteHeaderProps {
  onOpenMenu: () => void;
  onOpenBooking: () => void;
}

export function SiteHeader({ onOpenMenu, onOpenBooking }: SiteHeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    scrollToTarget(targetId, -80);
  };

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-[#e8e1e4] py-3.5"
          : "bg-gradient-to-b from-black/70 via-black/30 to-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo & Wordmark */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center gap-3 group cursor-pointer rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6e1f35] focus-visible:ring-offset-2"
          aria-label="Solara Padel - Kembali ke bagian atas halaman"
        >
          <div className="relative w-10 h-10 rounded-full bg-white p-1 shadow-md flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-105 flex-shrink-0">
            <Image
              src="/logo/solara-logo.png"
              alt="Logo Emblem Solara Padel"
              fill
              sizes="40px"
              className="object-contain p-0.5"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span
              className={`font-black tracking-wider text-base sm:text-lg uppercase transition-colors ${
                isScrolled ? "text-[#252124]" : "text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]"
              }`}
            >
              Solara Padel
            </span>
            <span
              className={`text-[10px] tracking-widest font-bold uppercase transition-colors ${
                isScrolled ? "text-[#6e1f35]" : "text-white/85 drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]"
              }`}
            >
              Klub Olahraga Padel
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Navigasi Utama">
          {[
            { label: "Program", href: "#program" },
            { label: "Fasilitas", href: "#fasilitas" },
            { label: "Pelatih", href: "#pelatih" },
            { label: "Tentang Kami", href: "#tentang" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleLinkClick(e, item.href)}
              className={`text-sm font-semibold transition-colors rounded-md px-1.5 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6e1f35] ${
                isScrolled
                  ? "text-[#252124] hover:text-[#6e1f35]"
                  : "text-white/90 hover:text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Header Right Actions */}
        <div className="flex items-center gap-3">
          <Button
            variant={isScrolled ? "primary" : "primary"}
            size="sm"
            onClick={onOpenBooking}
            className={`hidden sm:inline-flex shadow-sm ${
              !isScrolled ? "border border-white/20 shadow-md" : ""
            }`}
          >
            <Calendar className="w-3.5 h-3.5 mr-1" />
            Reservasi Lapangan
          </Button>

          {/* Hamburger Menu Button */}
          <button
            onClick={onOpenMenu}
            className={`p-2.5 rounded-full transition-colors cursor-pointer flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6e1f35] focus-visible:ring-offset-2 ${
              isScrolled
                ? "bg-[#f7f3f4] text-[#252124] hover:bg-[#eae2e5] hover:text-[#6e1f35]"
                : "bg-white/90 text-[#252124] hover:bg-white shadow-md"
            }`}
            aria-label="Buka menu navigasi utama"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.header>
  );
}
