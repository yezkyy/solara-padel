"use client";

import React from "react";
import { Info } from "lucide-react";
import { motion } from "framer-motion";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { statsData } from "@/data/stats";

export function StatsSection() {
  return (
    <section id="statistik" className="py-20 sm:py-24 bg-[#481323] text-white relative overflow-hidden">
      {/* Decorative background grid and glow */}
      <div
        className="absolute inset-0 bg-[radial-gradient(#6e1f35_1px,transparent_1px)] [background-size:24px_24px] opacity-25 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -top-32 -left-32 w-80 h-80 bg-[#6e1f35] rounded-full blur-[120px] opacity-50 pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <MotionReveal className="max-w-2xl mb-14 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white/90 text-xs font-semibold uppercase tracking-wider mb-3 border border-white/20">
            <span className="w-1.5 h-1.5 rounded-full bg-white" />
            EKOSISTEM KLUB SOLARA
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white">
            Solara dalam Angka.
          </h2>
          <p className="mt-3 text-white/75 text-sm sm:text-base leading-relaxed">
            Membangun ekosistem olahraga padel yang aktif, terintegrasi, dan terbuka bagi seluruh penggemar raket di Jakarta.
          </p>
        </MotionReveal>

        {/* Stats Grid with Staggered Entrance */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {statsData.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
              whileHover={{ y: -6, backgroundColor: "rgba(255, 255, 255, 0.1)" }}
              className="p-8 rounded-[1.75rem] bg-white/5 border border-white/10 backdrop-blur-sm transition-all duration-300"
            >
              <div className="text-xs font-mono text-white/50 mb-3 uppercase tracking-wider">
                0{idx + 1} {"//"}
              </div>
              <div className="text-5xl sm:text-6xl font-black tracking-tight text-white mb-2">
                {stat.value}
              </div>
              <div className="text-base font-bold text-white tracking-tight mb-1">
                {stat.label}
              </div>
              <p className="text-xs text-white/60 leading-relaxed">
                {stat.sublabel}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Footnote / Disclaimer Notice */}
        <MotionReveal delay={0.3} className="mt-12 pt-6 border-t border-white/10 flex items-center justify-center sm:justify-start gap-2 text-xs text-white/50">
          <Info className="w-3.5 h-3.5 flex-shrink-0" />
          <span>Statistik percontohan Solara Padel. Seluruh metrik ditujukan sebagai representasi demonstrasi antarmuka.</span>
        </MotionReveal>
      </div>
    </section>
  );
}
