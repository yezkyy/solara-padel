"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Check, Users, Clock, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { programsData } from "@/data/programs";

interface ProgramsSectionProps {
  onSelectProgram: (programId: string) => void;
}

export function ProgramsSection({ onSelectProgram }: ProgramsSectionProps) {
  const [activeTab, setActiveTab] = useState<string>(programsData[0].id);

  const selectedProgram =
    programsData.find((p) => p.id === activeTab) || programsData[0];

  const handleKeyDown = (e: React.KeyboardEvent, id: string) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setActiveTab(id);
    }
  };

  return (
    <section id="program" className="py-20 sm:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionReveal className="max-w-3xl mb-12 sm:mb-16">
          <SectionHeading
            eyebrow="KURIKULUM & KELAS"
            title="Program Latihan Terstruktur untuk Setiap Tingkatan."
            description="Dari pemula yang baru pertama kali memegang raket padel hingga atlet kompetisi yang bersiap turun di kejuaraan, temukan program yang tepat."
          />
        </MotionReveal>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Program Accordion / List */}
          <div className="lg:col-span-7 space-y-4" role="tablist" aria-label="Daftar Program Latihan Padel">
            {programsData.map((prog, idx) => {
              const isActive = prog.id === activeTab;

              return (
                <motion.div
                  key={prog.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.21, 0.47, 0.32, 0.98] }}
                  role="tab"
                  tabIndex={0}
                  aria-selected={isActive}
                  aria-expanded={isActive}
                  onClick={() => setActiveTab(prog.id)}
                  onKeyDown={(e) => handleKeyDown(e, prog.id)}
                  className={`group p-5 sm:p-7 rounded-[1.75rem] border transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6e1f35] focus-visible:ring-offset-2 ${
                    isActive
                      ? "bg-[#f7f3f4] border-[#6e1f35] shadow-sm ring-1 ring-[#6e1f35]/20"
                      : "bg-white border-[#e8e1e4] hover:border-[#6e1f35]/30 hover:bg-[#f7f3f4]/40 hover:-translate-y-0.5"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4 sm:gap-5">
                      <span
                        className={`text-xl sm:text-2xl font-mono font-bold transition-colors ${
                          isActive ? "text-[#6e1f35]" : "text-[#777078]/70 group-hover:text-[#6e1f35]"
                        }`}
                      >
                        {prog.number}
                      </span>
                      <div>
                        <span className="block text-[11px] font-bold uppercase tracking-wider text-[#777078] mb-0.5">
                          {prog.category}
                        </span>
                        <h3 className="text-lg sm:text-2xl font-black text-[#252124] tracking-tight">
                          {prog.title}
                        </h3>
                      </div>
                    </div>

                    <div
                      className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all duration-300 flex-shrink-0 ${
                        isActive
                          ? "bg-[#6e1f35] text-white shadow-sm"
                          : "bg-[#e8e1e4]/70 text-[#252124] group-hover:bg-[#6e1f35] group-hover:text-white"
                      }`}
                      aria-hidden="true"
                    >
                      <ArrowUpRight
                        className={`w-4 h-4 transition-transform duration-300 ${
                          isActive ? "rotate-45" : "group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        }`}
                      />
                    </div>
                  </div>

                  {/* Expandable details when active with smooth motion */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="mt-5 pt-5 border-t border-[#e8e1e4]">
                          {/* Mobile Inline Visual Preview */}
                          <div className="lg:hidden relative aspect-[16/9] w-full rounded-2xl overflow-hidden mb-5 border border-[#e8e1e4] shadow-sm">
                            <Image
                              src={prog.image}
                              alt={`Visual representasi latihan ${prog.title}`}
                              fill
                              className="object-cover"
                              sizes="(max-width: 1024px) 100vw, 400px"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                            <span className="absolute bottom-3 left-3 text-[11px] font-semibold text-white px-2.5 py-0.5 bg-black/40 rounded-full backdrop-blur-sm">
                              {prog.title}
                            </span>
                          </div>

                          <p className="text-sm sm:text-base text-[#252124]/80 leading-relaxed mb-5 font-normal">
                            {prog.description}
                          </p>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-5">
                            {prog.features.map((feat, i) => (
                              <div key={i} className="flex items-center gap-2 text-xs sm:text-sm text-[#252124]">
                                <div className="w-4 h-4 rounded-full bg-[#6e1f35]/10 text-[#6e1f35] flex items-center justify-center flex-shrink-0">
                                  <Check className="w-3 h-3 text-[#6e1f35]" />
                                </div>
                                <span className="font-medium">{feat}</span>
                              </div>
                            ))}
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#e8e1e4]">
                            <div className="flex items-center gap-4 text-xs font-medium text-[#777078]">
                              <span className="flex items-center gap-1.5">
                                <Clock className="w-3.5 h-3.5 text-[#6e1f35]" />
                                {prog.duration}
                              </span>
                              <span className="flex items-center gap-1.5">
                                <Users className="w-3.5 h-3.5 text-[#6e1f35]" />
                                {prog.participants}
                              </span>
                            </div>

                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                onSelectProgram(prog.id);
                              }}
                              className="inline-flex items-center gap-1 text-xs font-bold text-[#6e1f35] hover:text-[#481323] uppercase tracking-wider underline underline-offset-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6e1f35] rounded py-1 px-2 transition-transform hover:scale-105"
                            >
                              Daftar Program Ini →
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          {/* Program Featured Visual Preview (Desktop Sticky) with crossfade animation */}
          <div className="lg:col-span-5 sticky top-28 hidden lg:block">
            <MotionReveal delay={0.2} className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-xl border border-[#e8e1e4] bg-[#f7f3f4]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedProgram.id}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className="absolute inset-0"
                >
                  <Image
                    src={selectedProgram.image}
                    alt={`Visual kurikulum ${selectedProgram.title}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1200px) 40vw, 35vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-[11px] font-semibold uppercase tracking-wider mb-2">
                      <Sparkles className="w-3 h-3" />
                      Solara Curated Training
                    </span>
                    <p className="text-2xl font-black tracking-tight">{selectedProgram.title}</p>
                    <p className="text-xs text-white/80 mt-1 line-clamp-2 leading-relaxed">
                      {selectedProgram.description}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </MotionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
