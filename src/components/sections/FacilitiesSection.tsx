"use client";

import React from "react";
import Image from "next/image";
import { Calendar, Info } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { Button } from "@/components/ui/Button";
import { facilitiesData } from "@/data/facilities";

interface FacilitiesSectionProps {
  onReserveCourt: (courtId: string) => void;
}

export function FacilitiesSection({ onReserveCourt }: FacilitiesSectionProps) {
  return (
    <section id="fasilitas" className="py-20 sm:py-28 bg-[#f7f3f4] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionReveal className="max-w-3xl mb-12 sm:mb-16">
          <SectionHeading
            eyebrow="STANDAR DUNIA"
            title="Dua Lapangan Spesifikasi Kejuaraan."
            description="Dibangun dengan regulasi Federasi Padel Internasional (FIP), memadukan kaca tempered panoramik 12mm tanpa sambungan pilar dan pencahayaan LED anti-glare 1000 lux."
          />
        </MotionReveal>

        {/* Facilities 2-Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {facilitiesData.map((court, idx) => (
            <motion.div
              key={court.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.15, ease: [0.21, 0.47, 0.32, 0.98] }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-[2rem] border border-[#e8e1e4] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Court Image with Zoom on Hover */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#e8e1e4]">
                  <Image
                    src={court.image}
                    alt={court.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

                  {/* Corner Badges */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="px-3.5 py-1 rounded-full bg-white/95 backdrop-blur-md text-[#6e1f35] text-xs font-bold uppercase tracking-wider shadow-sm">
                      {court.badge}
                    </span>
                    <span className="px-3.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-mono font-bold">
                      {court.specs[2]?.value || "4 Pemain"}
                    </span>
                  </div>

                  {/* Caption & Title Over Image */}
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="text-2xl sm:text-3xl font-black tracking-tight drop-shadow-md">
                      {court.name}
                    </h3>
                  </div>
                </div>

                {/* Court Content & Description */}
                <div className="p-6 sm:p-8">
                  <p className="text-sm sm:text-base text-[#252124]/85 leading-relaxed mb-6 font-normal">
                    {court.description}
                  </p>

                  {/* Specifications Grid */}
                  <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-6">
                    {court.specs.map((sp, i) => (
                      <div
                        key={i}
                        className="p-3.5 rounded-xl bg-[#f7f3f4] border border-[#e8e1e4]/70 hover:border-[#6e1f35]/20 transition-colors"
                      >
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-[#777078]">
                          {sp.label}
                        </span>
                        <span className="block text-xs font-bold text-[#252124] mt-0.5">
                          {sp.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  <p className="text-[11px] text-[#777078] flex items-center gap-1.5 mb-2">
                    <Info className="w-3.5 h-3.5 text-[#6e1f35] flex-shrink-0" />
                    <span>Spesifikasi percontohan demonstrasi klub Solara Padel.</span>
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <div className="px-6 pb-6 sm:px-8 sm:pb-8 pt-0">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => onReserveCourt(court.id)}
                  className="w-full shadow-md shadow-[#6e1f35]/20 font-bold group-hover:bg-[#481323] transition-colors"
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  Reservasi {court.name} Online
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
