"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function IntroLoader() {
  const prefersReducedMotion = useReducedMotion();
  const [isDismissed, setIsDismissed] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let alreadySeen = false;
    try {
      alreadySeen = !!window.sessionStorage.getItem("solara_seen_loader");
    } catch {
      // Ignore
    }

    if (prefersReducedMotion || alreadySeen) {
      return;
    }

    const startTimer = setTimeout(() => {
      setIsDismissed(false);
    }, 0);

    // Fast, responsive progress animation (completes in ~350ms)
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsDismissed(true);
            try {
              window.sessionStorage.setItem("solara_seen_loader", "1");
            } catch {
              // Ignore storage errors in private browsing
            }
          }, 200);
          return 100;
        }
        const increment = Math.floor(Math.random() * 20) + 25;
        return Math.min(prev + increment, 100);
      });
    }, 45);

    return () => {
      clearTimeout(startTimer);
      clearInterval(interval);
    };
  }, [prefersReducedMotion]);

  if (isDismissed) {
    return null;
  }

  const handleDismiss = () => {
    setIsDismissed(true);
    try {
      window.sessionStorage.setItem("solara_seen_loader", "1");
    } catch {
      // Ignore
    }
  };

  return (
    <div
      onClick={handleDismiss}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#481323] text-white transition-opacity duration-300 cursor-pointer ${
        progress >= 100 ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      role="status"
      aria-live="polite"
      aria-label="Memuat website Solara Padel"
    >
      <div className="flex flex-col items-center max-w-xs px-6">
        {/* Crest Logo Badge */}
        <div className="relative w-16 h-16 mb-5 rounded-full bg-white p-1.5 shadow-2xl flex items-center justify-center overflow-hidden">
          <Image
            src="/logo/solara-logo.png"
            alt="Logo Solara Padel"
            fill
            sizes="64px"
            className="object-contain p-1"
            priority
          />
        </div>

        <div className="text-center mb-5">
          <p className="text-[11px] uppercase tracking-[0.25em] text-white/70 font-bold mb-1">
            Solara Padel Club
          </p>
          <p className="text-base font-extrabold tracking-tight text-white">
            Kuasai Setiap Pukulan
          </p>
        </div>

        {/* Progress Bar */}
        <div className="w-44 h-1 bg-white/20 rounded-full overflow-hidden">
          <div
            className="h-full bg-white transition-all duration-100 ease-out rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex items-center justify-between w-44 mt-2.5 text-[10px] text-white/50">
          <span>Memuat...</span>
          <span className="font-mono">{progress}%</span>
        </div>
      </div>
    </div>
  );
}
