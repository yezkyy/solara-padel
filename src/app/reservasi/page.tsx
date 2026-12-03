"use client";

import React, { useState, Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Copy,
  Printer,
  ChevronRight,
  Phone,
  Mail,
  User,
  Plus,
  Minus,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { facilitiesData } from "@/data/facilities";
import { coachesData } from "@/data/coaches";
import { DatePicker } from "@/components/ui/DatePicker";
import { CustomCheckbox } from "@/components/ui/CustomCheckbox";
import { CustomRadio } from "@/components/ui/CustomRadio";
import { CustomSelect } from "@/components/ui/CustomSelect";
import { formatIndonesianDate } from "@/lib/date";

const TIME_SLOTS = [
  { id: "slot-1", time: "06:00 - 08:00", label: "Pagi Awal", available: true },
  { id: "slot-2", time: "08:00 - 10:00", label: "Pagi", available: true },
  { id: "slot-3", time: "10:00 - 12:00", label: "Siang", available: true },
  { id: "slot-4", time: "14:00 - 16:00", label: "Sore", available: true },
  { id: "slot-5", time: "16:00 - 18:00", label: "Golden Hour", available: true },
  { id: "slot-6", time: "18:00 - 20:00", label: "Prime Night", available: true },
  { id: "slot-7", time: "20:00 - 22:00", label: "Late Night", available: true },
  { id: "slot-8", time: "22:00 - 24:00", label: "Midnight", available: true },
];

function ReservationContent() {
  const searchParams = useSearchParams();

  // URL parameters init
  const courtParam = searchParams.get("court");
  const coachParam = searchParams.get("coach");

  const [selectedCourtId, setSelectedCourtId] = useState<string>(
    courtParam === "lapangan-komunitas" ? "lapangan-komunitas" : "lapangan-utama"
  );

  // Date selection
  const today = new Date().toISOString().split("T")[0];
  const [selectedDate, setSelectedDate] = useState<string>(today);
  const [durationHours, setDurationHours] = useState<number>(2);
  const [selectedSlot, setSelectedSlot] = useState<string>("slot-5"); // 16:00 - 18:00

  // Extras
  const [racketCount, setRacketCount] = useState<number>(2);
  const [needBalls, setNeedBalls] = useState<boolean>(true);
  const [needCoach, setNeedCoach] = useState<boolean>(!!coachParam);
  const [selectedCoach, setSelectedCoach] = useState<string>(
    coachParam || coachesData[0].name
  );
  const [needRefreshments, setNeedRefreshments] = useState<boolean>(false);

  // Contact Info & Payment Preference
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [emailAddress, setEmailAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"qris" | "card" | "cash">("qris");

  // Validation & UI State
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [bookingCode, setBookingCode] = useState("");
  const [copied, setCopied] = useState(false);

  const selectedCourt =
    facilitiesData.find((c) => c.id === selectedCourtId) || facilitiesData[0];

  // Pricing calculations
  const courtRatePerHour = selectedCourt.id === "lapangan-utama" ? 350000 : 250000;
  const courtCost = courtRatePerHour * durationHours;
  const racketCost = racketCount * 35000;
  const ballsCost = needBalls ? 65000 : 0;
  const coachCost = needCoach ? 150000 * durationHours : 0;
  const refreshmentsCost = needRefreshments ? 35000 * 4 : 0;
  const subtotal = courtCost + racketCost + ballsCost + coachCost + refreshmentsCost;
  const tax = Math.round(subtotal * 0.11);
  const grandTotal = subtotal + tax;

  const formatRupiah = (val: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(val);
  };

  const coachOptions = coachesData.map((c) => ({
    value: c.name,
    label: c.name,
    description: c.specialty,
    badge: c.role,
    image: c.image,
  }));

  const handleValidateAndSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!fullName.trim()) {
      newErrors.fullName = "Nama lengkap wajib diisi.";
    }
    if (!phoneNumber.trim()) {
      newErrors.phoneNumber = "Nomor WhatsApp wajib diisi.";
    } else if (phoneNumber.trim().length < 9) {
      newErrors.phoneNumber = "Nomor WhatsApp minimal 9 digit.";
    }
    if (!emailAddress.trim()) {
      newErrors.emailAddress = "Alamat email wajib diisi.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailAddress)) {
      newErrors.emailAddress = "Format email tidak valid.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      const firstErrorKey = Object.keys(newErrors)[0];
      const el = document.getElementById(firstErrorKey);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      el?.focus();
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    // Simulate luxury instant booking processing
    setTimeout(() => {
      const generatedCode = `SLR-${new Date().getFullYear()}-${Math.floor(
        1000 + Math.random() * 9000
      )}`;
      setBookingCode(generatedCode);
      setIsSubmitting(false);
      setBookingConfirmed(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 600);
  };

  const handleCopyCode = () => {
    if (bookingCode) {
      navigator.clipboard.writeText(bookingCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const selectedSlotData = TIME_SLOTS.find((s) => s.id === selectedSlot) || TIME_SLOTS[0];

  return (
    <div className="min-h-screen bg-[#f7f3f4] text-[#252124] flex flex-col selection:bg-[#6e1f35] selection:text-white">
      {/* Top Navigation Bar */}
      <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#e8e1e4] py-3.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-sm font-bold text-[#6e1f35] hover:text-[#481323] transition-colors group"
          >
            <div className="w-8 h-8 rounded-full bg-[#6e1f35]/10 group-hover:bg-[#6e1f35] group-hover:text-white flex items-center justify-center transition-colors">
              <ArrowLeft className="w-4 h-4" />
            </div>
            <span>Kembali ke Beranda</span>
          </Link>

          {/* Centered Brand Crest */}
          <Link href="/" className="flex items-center gap-2.5">
            <div className="relative w-9 h-9 rounded-full bg-[#6e1f35] p-1 shadow-md flex items-center justify-center overflow-hidden">
              <Image
                src="/logo/solara-logo.png"
                alt="Logo Solara Padel"
                fill
                sizes="36px"
                className="object-contain p-0.5"
              />
            </div>
            <span className="font-black uppercase tracking-wider text-base text-[#252124] hidden sm:inline">
              Solara Padel
            </span>
          </Link>

          {/* Right Help Badge */}
          <div className="flex items-center gap-2 text-xs font-semibold text-[#777078]">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="hidden sm:inline">Resepsionis Siaga:</span>
            <a
              href="https://wa.me/628123456789"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#6e1f35] font-bold hover:underline"
            >
              0812-3456-789
            </a>
          </div>
        </div>
      </nav>

      {/* Main Reservation Container */}
      <main className="flex-1 py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            {!bookingConfirmed ? (
              <motion.div
                key="booking-form"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
              >
                {/* Page Title & Editorial Header */}
                <div className="max-w-3xl mb-8 sm:mb-10">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#6e1f35]/10 text-[#6e1f35] text-xs font-bold uppercase tracking-wider mb-3">
                    <Sparkles className="w-3.5 h-3.5" />
                    Sistem Reservasi Online
                  </div>
                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#252124] tracking-tight mb-3">
                    Pesan Lapangan & Sesi Bermain.
                  </h1>
                  <p className="text-sm sm:text-base text-[#777078] leading-relaxed">
                    Pilih fasilitas lapangan standar internasional, tentukan jadwal bermain, dan lengkapi kebutuhan perlengkapan padel Anda dengan mudah.
                  </p>
                </div>

                <form onSubmit={handleValidateAndSubmit}>
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Left & Middle Column: Configuration Steps (8 Cols) */}
                    <div className="lg:col-span-8 space-y-8">
                      {/* STEP 1: Pilih Fasilitas Lapangan */}
                      <section className="bg-white p-6 sm:p-8 rounded-[1.75rem] border border-[#e8e1e4] shadow-sm">
                        <div className="flex items-center gap-3 mb-6">
                          <div className="w-8 h-8 rounded-full bg-[#6e1f35] text-white flex items-center justify-center font-bold text-sm">
                            1
                          </div>
                          <div>
                            <h2 className="text-lg sm:text-xl font-black text-[#252124] tracking-tight">
                              Pilih Fasilitas Lapangan
                            </h2>
                            <p className="text-xs text-[#777078]">
                              Tersedia dua tipe lapangan dengan karakteristik berbeda
                            </p>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {facilitiesData.map((court) => {
                            const isSelected = selectedCourtId === court.id;
                            const pricePerHour =
                              court.id === "lapangan-utama" ? "Rp 350.000" : "Rp 250.000";

                            return (
                              <div
                                key={court.id}
                                onClick={() => setSelectedCourtId(court.id)}
                                className={`relative rounded-2xl overflow-hidden border-2 cursor-pointer transition-all duration-300 p-4 flex flex-col justify-between ${
                                  isSelected
                                    ? "border-[#6e1f35] bg-[#f7f3f4] ring-2 ring-[#6e1f35]/20 shadow-md"
                                    : "border-[#e8e1e4] bg-white hover:border-[#6e1f35]/40"
                                }`}
                              >
                                <div>
                                  {/* Court Thumbnail */}
                                  <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden mb-3.5 bg-[#e8e1e4]">
                                    <Image
                                      src={court.image}
                                      alt={court.name}
                                      fill
                                      className="object-cover"
                                      sizes="(max-width: 768px) 100vw, 350px"
                                    />
                                    <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider">
                                      {court.id === "lapangan-utama" ? "Turnamen FIP" : "Komunitas"}
                                    </span>
                                  </div>

                                  <div className="flex items-start justify-between gap-2 mb-1">
                                    <h3 className="font-extrabold text-base text-[#252124] tracking-tight">
                                      {court.name}
                                    </h3>
                                    <div
                                      className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 border-2 transition-all duration-200 ${
                                        isSelected
                                          ? "border-[#6e1f35] bg-white shadow-xs"
                                          : "border-[#d1c9cc] bg-white group-hover:border-[#6e1f35]/60"
                                      }`}
                                    >
                                      {isSelected && (
                                        <motion.div
                                          initial={{ scale: 0 }}
                                          animate={{ scale: 1 }}
                                          className="w-2.5 h-2.5 rounded-full bg-[#6e1f35]"
                                        />
                                      )}
                                    </div>
                                  </div>

                                  <p className="text-xs text-[#777078] line-clamp-2 mb-3">
                                    {court.description}
                                  </p>
                                </div>

                                <div className="pt-3 border-t border-[#e8e1e4] flex items-center justify-between">
                                  <span className="text-[11px] font-medium text-[#777078]">Tarif / Jam</span>
                                  <span className="text-sm font-extrabold text-[#6e1f35]">
                                    {pricePerHour}
                                  </span>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </section>

                      {/* STEP 2: Pilih Tanggal & Durasi */}
                      <section className="bg-white p-6 sm:p-8 rounded-[1.75rem] border border-[#e8e1e4] shadow-sm">
                        <div className="flex items-center gap-3 mb-6">
                          <div className="w-8 h-8 rounded-full bg-[#6e1f35] text-white flex items-center justify-center font-bold text-sm">
                            2
                          </div>
                          <div>
                            <h2 className="text-lg sm:text-xl font-black text-[#252124] tracking-tight">
                              Pilih Tanggal & Durasi Bermain
                            </h2>
                            <p className="text-xs text-[#777078]">
                              Tentukan hari dan lama sesi pemakaian lapangan
                            </p>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                          {/* Luxury Bespoke Tanggal Picker */}
                          <div>
                            <DatePicker
                              id="reservationDate"
                              label="Tanggal Sesi"
                              value={selectedDate}
                              onChange={(newDate) => setSelectedDate(newDate)}
                              min={today}
                            />
                          </div>

                          {/* Durasi Picker */}
                          <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-[#777078] mb-2">
                              Durasi Bermain
                            </label>
                            <div className="grid grid-cols-3 gap-2">
                              {[
                                { hours: 1, label: "1 Jam", note: "Singkat" },
                                { hours: 2, label: "2 Jam", note: "Rekomendasi" },
                                { hours: 3, label: "3 Jam", note: "Turnamen" },
                              ].map((dur) => (
                                <button
                                  type="button"
                                  key={dur.hours}
                                  onClick={() => setDurationHours(dur.hours)}
                                  className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                                    durationHours === dur.hours
                                      ? "border-[#6e1f35] bg-[#6e1f35] text-white shadow-sm"
                                      : "border-[#e8e1e4] bg-[#f7f3f4] text-[#252124] hover:border-[#6e1f35]/30"
                                  }`}
                                >
                                  <span className="block text-sm font-extrabold">{dur.label}</span>
                                  <span
                                    className={`text-[10px] ${
                                      durationHours === dur.hours ? "text-white/80" : "text-[#777078]"
                                    }`}
                                  >
                                    {dur.note}
                                  </span>
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </section>

                      {/* STEP 3: Pilih Sesi Jam */}
                      <section className="bg-white p-6 sm:p-8 rounded-[1.75rem] border border-[#e8e1e4] shadow-sm">
                        <div className="flex items-center gap-3 mb-6">
                          <div className="w-8 h-8 rounded-full bg-[#6e1f35] text-white flex items-center justify-center font-bold text-sm">
                            3
                          </div>
                          <div>
                            <h2 className="text-lg sm:text-xl font-black text-[#252124] tracking-tight">
                              Pilih Jam Sesi Bermain
                            </h2>
                            <p className="text-xs text-[#777078]">
                              Slot waktu 2 jam standar pertandingan padel
                            </p>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                          {TIME_SLOTS.map((slot) => {
                            const isSlotSelected = selectedSlot === slot.id;

                            return (
                              <button
                                type="button"
                                key={slot.id}
                                onClick={() => setSelectedSlot(slot.id)}
                                className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                                  isSlotSelected
                                    ? "border-[#6e1f35] bg-[#6e1f35] text-white shadow-sm ring-2 ring-[#6e1f35]/20"
                                    : "border-[#e8e1e4] bg-[#f7f3f4] text-[#252124] hover:bg-white hover:border-[#6e1f35]/40"
                                }`}
                              >
                                <span
                                  className={`block text-[10px] font-bold uppercase tracking-wider mb-1 ${
                                    isSlotSelected ? "text-white/70" : "text-[#777078]"
                                  }`}
                                >
                                  {slot.label}
                                </span>
                                <span className="block text-sm font-black font-mono">
                                  {slot.time}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </section>

                      {/* STEP 4: Layanan Ekstra & Perlengkapan */}
                      <section className="bg-white p-6 sm:p-8 rounded-[1.75rem] border border-[#e8e1e4] shadow-sm">
                        <div className="flex items-center gap-3 mb-6">
                          <div className="w-8 h-8 rounded-full bg-[#6e1f35] text-white flex items-center justify-center font-bold text-sm">
                            4
                          </div>
                          <div>
                            <h2 className="text-lg sm:text-xl font-black text-[#252124] tracking-tight">
                              Layanan Ekstra & Perlengkapan (Opsional)
                            </h2>
                            <p className="text-xs text-[#777078]">
                              Tersedia raket berstandar turnamen, bola baru, dan pelatih pendamping
                            </p>
                          </div>
                        </div>

                        <div className="space-y-4">
                          {/* Raket Counter with Premium Visual State */}
                          <div
                            className={`flex items-center justify-between p-4 rounded-xl border transition-all duration-200 ${
                              racketCount > 0
                                ? "border-[#6e1f35] bg-[#fbf7f8] ring-1 ring-[#6e1f35]/20 shadow-xs"
                                : "border-[#e8e1e4] bg-[#f7f3f4]/40 hover:border-[#6e1f35]/40 hover:bg-white"
                            }`}
                          >
                            <div className="flex items-center gap-3.5 min-w-0 pr-3">
                              <div
                                className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors ${
                                  racketCount > 0
                                    ? "bg-[#6e1f35]/15 text-[#6e1f35]"
                                    : "bg-white border border-[#e8e1e4] text-[#777078]"
                                }`}
                              >
                                <Sparkles className="w-4 h-4" />
                              </div>
                              <div className="min-w-0">
                                <p
                                  className={`font-bold text-sm leading-snug transition-colors ${
                                    racketCount > 0 ? "text-[#6e1f35]" : "text-[#252124]"
                                  }`}
                                >
                                  Sewa Raket Karbon Pro Solara
                                </p>
                                <p className="text-xs text-[#777078] leading-relaxed mt-0.5">
                                  Rp 35.000 / raket • Raket solid karbon berlubang anti-vibrasi
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
                              {racketCount > 0 && (
                                <span className="hidden sm:inline text-xs font-extrabold text-[#6e1f35] px-2.5 py-1 rounded-full bg-[#6e1f35]/10">
                                  +{formatRupiah(racketCost)}
                                </span>
                              )}
                              <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl border border-[#e8e1e4] shadow-xs">
                                <button
                                  type="button"
                                  disabled={racketCount === 0}
                                  onClick={() => setRacketCount(Math.max(0, racketCount - 1))}
                                  className="w-8 h-8 rounded-lg bg-[#f7f3f4] hover:bg-[#6e1f35] hover:text-white disabled:opacity-30 disabled:hover:bg-[#f7f3f4] disabled:hover:text-[#252124] disabled:cursor-not-allowed flex items-center justify-center text-[#252124] transition-colors cursor-pointer"
                                  aria-label="Kurangi jumlah raket"
                                >
                                  <Minus className="w-3.5 h-3.5" />
                                </button>
                                <span className="w-6 text-center font-mono font-bold text-sm text-[#252124]">
                                  {racketCount}
                                </span>
                                <button
                                  type="button"
                                  disabled={racketCount >= 4}
                                  onClick={() => setRacketCount(Math.min(4, racketCount + 1))}
                                  className="w-8 h-8 rounded-lg bg-[#f7f3f4] hover:bg-[#6e1f35] hover:text-white disabled:opacity-30 disabled:hover:bg-[#f7f3f4] disabled:hover:text-[#252124] disabled:cursor-not-allowed flex items-center justify-center text-[#252124] transition-colors cursor-pointer"
                                  aria-label="Tambah jumlah raket"
                                >
                                  <Plus className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          </div>

                          {/* Bola Tabung Baru (Custom Checkbox) */}
                          <CustomCheckbox
                            id="needBallsCheckbox"
                            checked={needBalls}
                            onChange={setNeedBalls}
                            label="1 Tabung Bola Padel Baru (3 Bola Dunlop Pro)"
                            description="Bola baru bertekanan optimal untuk pantulan kaca sempurna"
                            priceBadge="+Rp 65.000"
                            icon={<Sparkles className="w-4 h-4" />}
                          />

                          {/* Pelatih Pendamping (Custom Checkbox + Luxury Custom Select) */}
                          <div
                            className={`p-4 rounded-xl border transition-all duration-200 ${
                              needCoach
                                ? "border-[#6e1f35] bg-[#fbf7f8] ring-1 ring-[#6e1f35]/20 shadow-xs"
                                : "border-[#e8e1e4] bg-[#f7f3f4]/40 hover:border-[#6e1f35]/40 hover:bg-white"
                            }`}
                          >
                            <CustomCheckbox
                              id="needCoachCheckbox"
                              checked={needCoach}
                              onChange={setNeedCoach}
                              label="Sesi Coaching & Pendamping Lapangan"
                              description="Instruktur bersertifikat mendampingi latihan & game strategy"
                              priceBadge="+Rp 150.000 / jam"
                              icon={<User className="w-4 h-4" />}
                              cardMode={false}
                              className="w-full justify-between"
                            />

                            <AnimatePresence>
                              {needCoach && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: "auto" }}
                                  exit={{ opacity: 0, height: 0 }}
                                  transition={{ duration: 0.2 }}
                                  className="mt-3.5 pt-3.5 border-t border-[#e8e1e4]"
                                >
                                  <div className="space-y-1.5">
                                    <span className="text-xs font-bold text-[#777078] block">
                                      Pilih Instruktur Pendamping:
                                    </span>
                                    <CustomSelect
                                      id="coachSelect"
                                      value={selectedCoach}
                                      onChange={(val) => setSelectedCoach(val)}
                                      options={coachOptions}
                                    />
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>

                          {/* Refreshments (Custom Checkbox) */}
                          <CustomCheckbox
                            id="needRefreshmentsCheckbox"
                            checked={needRefreshments}
                            onChange={setNeedRefreshments}
                            label="Paket Hidrasi Courtside (4 Minuman Isotonik + Handuk Dingin)"
                            description="Disediakan di area istirahat pemain saat kedatangan"
                            priceBadge="+Rp 140.000"
                            icon={<Sparkles className="w-4 h-4" />}
                          />
                        </div>
                      </section>

                      {/* STEP 5: Data Diri Pemesan */}
                      <section className="bg-white p-6 sm:p-8 rounded-[1.75rem] border border-[#e8e1e4] shadow-sm">
                        <div className="flex items-center gap-3 mb-6">
                          <div className="w-8 h-8 rounded-full bg-[#6e1f35] text-white flex items-center justify-center font-bold text-sm">
                            5
                          </div>
                          <div>
                            <h2 className="text-lg sm:text-xl font-black text-[#252124] tracking-tight">
                              Informasi Kontak Pemesan
                            </h2>
                            <p className="text-xs text-[#777078]">
                              E-ticket dan instruksi kedatangan akan dikirimkan ke kontak ini
                            </p>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label
                              htmlFor="fullName"
                              className="block text-xs font-bold uppercase tracking-wider text-[#777078] mb-1.5"
                            >
                              Nama Lengkap *
                            </label>
                            <div className="relative">
                              <User className="w-4 h-4 text-[#777078] absolute left-3.5 top-3.5" />
                              <input
                                id="fullName"
                                type="text"
                                placeholder="Contoh: Raditya Wicaksono"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm font-medium focus:outline-none transition-all ${
                                  errors.fullName
                                    ? "border-red-500 bg-red-50 text-red-900 focus:ring-1 focus:ring-red-500"
                                    : "border-[#e8e1e4] bg-white text-[#252124] focus:ring-2 focus:ring-[#6e1f35]"
                                }`}
                              />
                            </div>
                            {errors.fullName && (
                              <p className="text-xs text-red-600 mt-1">{errors.fullName}</p>
                            )}
                          </div>

                          <div>
                            <label
                              htmlFor="phoneNumber"
                              className="block text-xs font-bold uppercase tracking-wider text-[#777078] mb-1.5"
                            >
                              Nomor WhatsApp *
                            </label>
                            <div className="relative">
                              <Phone className="w-4 h-4 text-[#777078] absolute left-3.5 top-3.5" />
                              <input
                                id="phoneNumber"
                                type="tel"
                                placeholder="081234567890"
                                value={phoneNumber}
                                onChange={(e) => setPhoneNumber(e.target.value)}
                                className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm font-medium focus:outline-none transition-all ${
                                  errors.phoneNumber
                                    ? "border-red-500 bg-red-50 text-red-900 focus:ring-1 focus:ring-red-500"
                                    : "border-[#e8e1e4] bg-white text-[#252124] focus:ring-2 focus:ring-[#6e1f35]"
                                }`}
                              />
                            </div>
                            {errors.phoneNumber && (
                              <p className="text-xs text-red-600 mt-1">{errors.phoneNumber}</p>
                            )}
                          </div>

                          <div className="sm:col-span-2">
                            <label
                              htmlFor="emailAddress"
                              className="block text-xs font-bold uppercase tracking-wider text-[#777078] mb-1.5"
                            >
                              Alamat Email *
                            </label>
                            <div className="relative">
                              <Mail className="w-4 h-4 text-[#777078] absolute left-3.5 top-3.5" />
                              <input
                                id="emailAddress"
                                type="email"
                                placeholder="nama@email.com"
                                value={emailAddress}
                                onChange={(e) => setEmailAddress(e.target.value)}
                                className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm font-medium focus:outline-none transition-all ${
                                  errors.emailAddress
                                    ? "border-red-500 bg-red-50 text-red-900 focus:ring-1 focus:ring-red-500"
                                    : "border-[#e8e1e4] bg-white text-[#252124] focus:ring-2 focus:ring-[#6e1f35]"
                                }`}
                              />
                            </div>
                            {errors.emailAddress && (
                              <p className="text-xs text-red-600 mt-1">{errors.emailAddress}</p>
                            )}
                          </div>

                          <div className="sm:col-span-2">
                            <label
                              htmlFor="notes"
                              className="block text-xs font-bold uppercase tracking-wider text-[#777078] mb-1.5"
                            >
                              Catatan Tambahan (Opsional)
                            </label>
                            <textarea
                              id="notes"
                              rows={2}
                              placeholder="Misal: Perlu raket grip ukuran sedang / bola cadangan"
                              value={notes}
                              onChange={(e) => setNotes(e.target.value)}
                              className="w-full px-4 py-2.5 rounded-xl border border-[#e8e1e4] bg-white text-sm font-medium text-[#252124] focus:outline-none focus:ring-2 focus:ring-[#6e1f35]"
                            />
                          </div>

                          {/* Preferensi Pembayaran di Resepsionis (Custom Radio) */}
                          <div className="sm:col-span-2 pt-2">
                            <label className="block text-xs font-bold uppercase tracking-wider text-[#777078] mb-2.5">
                              Metode Pembayaran di Resepsionis
                            </label>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                              <CustomRadio
                                id="pay-qris"
                                name="paymentMethod"
                                value="qris"
                                checked={paymentMethod === "qris"}
                                onChange={() => setPaymentMethod("qris")}
                                cardMode={true}
                                label="QRIS & E-Wallet"
                                description="BCA, GoPay, OVO, ShopeePay"
                              />
                              <CustomRadio
                                id="pay-card"
                                name="paymentMethod"
                                value="card"
                                checked={paymentMethod === "card"}
                                onChange={() => setPaymentMethod("card")}
                                cardMode={true}
                                label="Debit / Kredit"
                                description="Visa, Mastercard, Tap to Pay"
                              />
                              <CustomRadio
                                id="pay-cash"
                                name="paymentMethod"
                                value="cash"
                                checked={paymentMethod === "cash"}
                                onChange={() => setPaymentMethod("cash")}
                                cardMode={true}
                                label="Tunai (Cash)"
                                description="Bayar langsung di kasir"
                              />
                            </div>
                          </div>
                        </div>
                      </section>
                    </div>

                    {/* Right Column: Sticky Summary & Checkout Button (4 Cols) */}
                    <div className="lg:col-span-4 sticky top-24 space-y-4">
                      <div className="bg-white rounded-[1.75rem] border border-[#e8e1e4] p-6 shadow-lg">
                        <h3 className="text-lg font-black text-[#252124] tracking-tight mb-4 pb-3 border-b border-[#e8e1e4]">
                          Ringkasan Reservasi
                        </h3>

                        {/* Selected Court Card Minimal */}
                        <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden mb-4 border border-[#e8e1e4]">
                          <Image
                            src={selectedCourt.image}
                            alt={selectedCourt.name}
                            fill
                            sizes="(max-width: 1024px) 100vw, 380px"
                            className="object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                          <div className="absolute bottom-2.5 left-3 right-3 text-white">
                            <p className="font-extrabold text-sm">{selectedCourt.name}</p>
                            <p className="text-[11px] text-white/80">{selectedCourt.specs[0].value}</p>
                          </div>
                        </div>

                        {/* Detail List */}
                        <div className="space-y-2.5 text-xs text-[#252124] pb-4 border-b border-[#e8e1e4]">
                          <div className="flex justify-between">
                            <span className="text-[#777078] flex items-center gap-1.5">
                              <Calendar className="w-3.5 h-3.5 text-[#6e1f35]" />
                              Tanggal
                            </span>
                            <span className="font-bold">
                              {formatIndonesianDate(selectedDate, {
                                withDayName: true,
                                monthStyle: "short",
                              })}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-[#777078] flex items-center gap-1.5">
                              <Clock className="w-3.5 h-3.5 text-[#6e1f35]" />
                              Waktu & Durasi
                            </span>
                            <span className="font-bold">
                              {selectedSlotData.time} ({durationHours} Jam)
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-[#777078] flex items-center gap-1.5">
                              <MapPin className="w-3.5 h-3.5 text-[#6e1f35]" />
                              Lokasi
                            </span>
                            <span className="font-bold">Solara Arena Jakarta</span>
                          </div>
                        </div>

                        {/* Cost Breakdown */}
                        <div className="py-4 space-y-2 text-xs border-b border-[#e8e1e4]">
                          <div className="flex justify-between text-[#777078]">
                            <span>Sewa Lapangan ({durationHours} Jam)</span>
                            <span className="font-semibold text-[#252124]">
                              {formatRupiah(courtCost)}
                            </span>
                          </div>

                          {racketCount > 0 && (
                            <div className="flex justify-between text-[#777078]">
                              <span>Sewa {racketCount}x Raket Pro</span>
                              <span className="font-semibold text-[#252124]">
                                {formatRupiah(racketCost)}
                              </span>
                            </div>
                          )}

                          {needBalls && (
                            <div className="flex justify-between text-[#777078]">
                              <span>Tabung Bola Padel Dunlop</span>
                              <span className="font-semibold text-[#252124]">
                                {formatRupiah(ballsCost)}
                              </span>
                            </div>
                          )}

                          {needCoach && (
                            <div className="flex justify-between text-[#777078]">
                              <span>Coaching ({selectedCoach.split(" ")[0]})</span>
                              <span className="font-semibold text-[#252124]">
                                {formatRupiah(coachCost)}
                              </span>
                            </div>
                          )}

                          {needRefreshments && (
                            <div className="flex justify-between text-[#777078]">
                              <span>Paket Hidrasi Courtside</span>
                              <span className="font-semibold text-[#252124]">
                                {formatRupiah(refreshmentsCost)}
                              </span>
                            </div>
                          )}

                          <div className="flex justify-between text-[#777078]">
                            <span>Fasilitas Shower & Loker</span>
                            <span className="font-semibold text-emerald-600">Gratis</span>
                          </div>

                          <div className="flex justify-between text-[#777078]">
                            <span>PPN (11%)</span>
                            <span className="font-semibold text-[#252124]">
                              {formatRupiah(tax)}
                            </span>
                          </div>
                        </div>

                        {/* Grand Total */}
                        <div className="pt-4 pb-6 flex items-baseline justify-between">
                          <span className="text-sm font-bold text-[#252124]">Total Biaya</span>
                          <span className="text-2xl font-black text-[#6e1f35]">
                            {formatRupiah(grandTotal)}
                          </span>
                        </div>

                        {/* Submit Button */}
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full py-4 px-6 rounded-full bg-[#6e1f35] hover:bg-[#481323] text-white font-black text-sm tracking-tight shadow-xl shadow-[#6e1f35]/25 flex items-center justify-center gap-2 transition-all transform active:scale-95 disabled:opacity-60 cursor-pointer"
                        >
                          {isSubmitting ? (
                            <>
                              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                              <span>Memproses Reservasi...</span>
                            </>
                          ) : (
                            <>
                              <span>Konfirmasi & Pesan Lapangan</span>
                              <ChevronRight className="w-4 h-4" />
                            </>
                          )}
                        </button>

                        <div className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-[#777078]">
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Garansi slot terjamin • Pembayaran di tempat</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </form>
              </motion.div>
            ) : (
              /* SUCCESS STATE: LUXURY E-TICKET RECEIPT */
              <motion.div
                key="booking-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="max-w-2xl mx-auto py-4 sm:py-8"
              >
                <div className="bg-white rounded-[2rem] border-2 border-[#6e1f35]/30 overflow-hidden shadow-2xl">
                  {/* Top Success Banner */}
                  <div className="bg-[#481323] text-white p-6 sm:p-8 text-center relative overflow-hidden">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center mb-4 ring-8 ring-emerald-500/10">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-xs font-mono font-bold tracking-widest uppercase mb-2">
                      RESERVASI TERKONFIRMASI
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-2">
                      Selamat, Lapangan Anda Siap!
                    </h2>
                    <p className="text-xs sm:text-sm text-white/80 max-w-md mx-auto leading-relaxed">
                      E-ticket resmi Solara Padel telah diterbitkan. Silakan simpan nomor booking ini untuk ditunjukkan kepada resepsionis saat check-in.
                    </p>
                  </div>

                  {/* Ticket Details */}
                  <div className="p-6 sm:p-8 space-y-6">
                    {/* Booking Code Bar */}
                    <div className="bg-[#f7f3f4] p-4 rounded-2xl border border-[#e8e1e4] flex items-center justify-between">
                      <div>
                        <span className="block text-[10px] uppercase font-bold text-[#777078] tracking-wider">
                          KODE BOOKING ANDA
                        </span>
                        <span className="text-xl sm:text-2xl font-mono font-black text-[#6e1f35]">
                          {bookingCode}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyCode}
                        className="px-3 py-2 rounded-xl bg-white border border-[#e8e1e4] text-xs font-bold text-[#252124] hover:bg-[#6e1f35] hover:text-white transition-colors flex items-center gap-1.5 shadow-sm cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span>{copied ? "Tersalin!" : "Salin Kode"}</span>
                      </button>
                    </div>

                    {/* Summary Info Grid */}
                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div className="p-3.5 rounded-xl bg-[#f7f3f4]/60 border border-[#e8e1e4]">
                        <span className="text-[#777078] block mb-0.5">Nama Pemesan</span>
                        <span className="font-extrabold text-[#252124] text-sm">{fullName}</span>
                      </div>
                      <div className="p-3.5 rounded-xl bg-[#f7f3f4]/60 border border-[#e8e1e4]">
                        <span className="text-[#777078] block mb-0.5">Kontak WhatsApp</span>
                        <span className="font-extrabold text-[#252124] text-sm">{phoneNumber}</span>
                      </div>
                      <div className="p-3.5 rounded-xl bg-[#f7f3f4]/60 border border-[#e8e1e4]">
                        <span className="text-[#777078] block mb-0.5">Fasilitas Lapangan</span>
                        <span className="font-extrabold text-[#6e1f35] text-sm">
                          {selectedCourt.name}
                        </span>
                      </div>
                      <div className="p-3.5 rounded-xl bg-[#f7f3f4]/60 border border-[#e8e1e4]">
                        <span className="text-[#777078] block mb-0.5">Tanggal & Sesi</span>
                        <span className="font-extrabold text-[#252124] text-sm">
                          {formatIndonesianDate(selectedDate, {
                            withDayName: true,
                            monthStyle: "long",
                          })}{" "}
                          ({selectedSlotData.time})
                        </span>
                      </div>
                    </div>

                    {/* Cost Total & Payment Method */}
                    <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <span className="text-xs font-bold text-emerald-800 block">
                          Total Pembayaran di Lokasi ({paymentMethod.toUpperCase()})
                        </span>
                        <span className="text-[11px] text-emerald-700">
                          {paymentMethod === "qris"
                            ? "Scan QRIS Solara di meja resepsionis saat kedatangan"
                            : paymentMethod === "card"
                            ? "Pembayaran via EDC kartu debit / kredit di meja kasir"
                            : "Pembayaran tunai diterima langsung di meja kasir"}
                        </span>
                      </div>
                      <span className="text-xl font-black text-emerald-800">
                        {formatRupiah(grandTotal)}
                      </span>
                    </div>

                    {/* Guidance Checklist */}
                    <div className="p-4 rounded-xl bg-[#f7f3f4] text-xs text-[#777078] space-y-1.5 border border-[#e8e1e4]">
                      <p className="font-bold text-[#252124] mb-1">Panduan Kedatangan:</p>
                      <p>• Harap tiba di klub 15 menit sebelum sesi dimulai untuk penyiapan raket dan pemanasan.</p>
                      <p>• Wajib menggunakan sepatu olahraga beralas datar (non-marking tennis / padel shoes).</p>
                      <p>• Loker, ruang ganti berpendingin udara, dan shower air panas tersedia tanpa biaya tambahan.</p>
                    </div>

                    {/* Actions */}
                    <div className="pt-2 flex flex-col sm:flex-row gap-3">
                      <Link
                        href="/"
                        className="flex-1 py-3.5 px-6 rounded-full bg-[#6e1f35] hover:bg-[#481323] text-white font-bold text-center text-sm transition-all shadow-md"
                      >
                        Kembali ke Halaman Beranda
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          window.print();
                        }}
                        className="py-3.5 px-6 rounded-full bg-white border border-[#e8e1e4] hover:bg-[#f7f3f4] text-[#252124] font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                      >
                        <Printer className="w-4 h-4" />
                        <span>Cetak E-Ticket</span>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

export default function ReservationPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#f7f3f4] flex flex-col items-center justify-center p-6 text-[#252124]">
          <div className="w-10 h-10 border-4 border-[#6e1f35] border-t-transparent rounded-full animate-spin mb-4" />
          <p className="text-sm font-bold">Memuat Formulir Reservasi Solara...</p>
        </div>
      }
    >
      <ReservationContent />
    </Suspense>
  );
}
