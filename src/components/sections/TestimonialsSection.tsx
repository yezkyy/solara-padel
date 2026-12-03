"use client";

import React from "react";
import Image from "next/image";
import { Quote, Sparkles, Info } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { testimonialsData } from "@/data/testimonials";

export function TestimonialsSection() {
  return (
    <section id="testimoni" className="py-20 sm:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionReveal className="max-w-3xl mb-12 sm:mb-16">
          <SectionHeading
            eyebrow="CERITA KOMUNITAS"
            title="Pengalaman Bermain di Solara."
            description="Dengarkan cerita para anggota komunitas kami tentang perkembangan teknik, atmosfer pertandingan, dan persahabatan di dalam maupun di luar lapangan kaca."
          />
        </MotionReveal>

        {/* Community Visual Showcase Banner with Scroll Reveal */}
        <MotionReveal delay={0.1} className="relative aspect-[16/8] sm:aspect-[21/9] rounded-[2rem] overflow-hidden mb-16 border border-[#e8e1e4] shadow-md group">
          <Image
            src="/images/community/padel-community.jpg"
            alt="Suasana sesi pertandingan komunitas Solara Padel di lapangan biru"
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 1200px) 100vw, 90vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 text-white max-w-xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-semibold uppercase tracking-wider mb-2.5">
              <Sparkles className="w-3.5 h-3.5" />
              Sesi Ramah Mingguan
            </span>
            <p className="text-xl sm:text-3xl font-black tracking-tight drop-shadow-md">
              Lebih Dari Sekadar Olahraga, Ini Adalah Tempat Berkumpul.
            </p>
          </div>
        </MotionReveal>

        {/* Testimonials Cards Grid with Staggered Scroll Reveal */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {testimonialsData.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: idx * 0.12, ease: [0.21, 0.47, 0.32, 0.98] }}
              whileHover={{ y: -6 }}
              className="bg-[#f7f3f4] p-7 sm:p-8 rounded-[1.75rem] border border-[#e8e1e4] flex flex-col justify-between hover:border-[#6e1f35]/40 hover:bg-white hover:shadow-lg transition-all duration-300 h-full"
            >
              <div>
                <Quote className="w-8 h-8 text-[#6e1f35]/40 mb-4" />
                <p className="text-sm sm:text-base text-[#252124] leading-relaxed mb-6 font-medium italic">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="pt-5 border-t border-[#e8e1e4]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#6e1f35] text-white flex items-center justify-center font-bold text-sm shadow-sm flex-shrink-0">
                    {item.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-[#252124] text-sm tracking-tight">{item.name}</h4>
                    <p className="text-xs text-[#777078]">{item.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Testimonial Disclaimer */}
        <MotionReveal delay={0.25} className="mt-8 flex items-center justify-center gap-1.5 text-xs text-[#777078]">
          <Info className="w-3.5 h-3.5 text-[#6e1f35] flex-shrink-0" />
          <span>Kutipan pengalaman fiktif percontohan Solara Padel Club.</span>
        </MotionReveal>
      </div>
    </section>
  );
}
