"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Sparkles,
} from "lucide-react";
import {
  formatIndonesianDate,
  formatToISO,
  parseISODate,
  getRelativeDayLabel,
  MONTH_NAMES_ID,
  DAY_NAMES_SHORT_ID,
} from "@/lib/date";
import { cn } from "@/lib/utils";

export interface DatePickerProps {
  value: string; // ISO format "YYYY-MM-DD"
  onChange: (date: string) => void;
  min?: string; // ISO format "YYYY-MM-DD"
  max?: string; // ISO format "YYYY-MM-DD"
  label?: string;
  id?: string;
  className?: string;
  error?: string;
  helperText?: string;
}

export function DatePicker({
  value,
  onChange,
  min,
  max,
  label = "Tanggal Sesi",
  id = "date-picker",
  className,
  error,
  helperText,
}: DatePickerProps) {
  const [isOpen, setIsOpen] = useState(false);

  // View state: Year and Month currently shown in the calendar view
  const initialDate = value ? parseISODate(value) : new Date();
  const [viewYear, setViewYear] = useState<number>(initialDate.getFullYear());
  const [viewMonth, setViewMonth] = useState<number>(initialDate.getMonth()); // 0-indexed
  const [prevValue, setPrevValue] = useState<string>(value);

  const containerRef = useRef<HTMLDivElement>(null);

  // Sync view when value changes from outside during render
  if (value !== prevValue) {
    setPrevValue(value);
    if (value) {
      const d = parseISODate(value);
      setViewYear(d.getFullYear());
      setViewMonth(d.getMonth());
    }
  }

  // Click outside listener
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const todayStr = formatToISO(new Date());
  const minDateStr = min || todayStr;

  // Month navigation
  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((prev) => prev - 1);
    } else {
      setViewMonth((prev) => prev - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((prev) => prev + 1);
    } else {
      setViewMonth((prev) => prev + 1);
    }
  };

  // Determine if previous month navigation should be disabled
  const minDateObj = parseISODate(minDateStr);
  const isPrevDisabled =
    viewYear < minDateObj.getFullYear() ||
    (viewYear === minDateObj.getFullYear() && viewMonth <= minDateObj.getMonth());

  // Quick select helper
  const handleSelectDate = (dateStr: string) => {
    onChange(dateStr);
    setIsOpen(false);
  };

  // Build calendar matrix
  // Total days in current view month
  const daysInCurrentMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  // First day of current view month: 0 = Sunday, 1 = Monday, etc.
  const firstDayIndex = new Date(viewYear, viewMonth, 1).getDay();
  // Days in previous month to pad the start
  const daysInPrevMonth = new Date(viewYear, viewMonth, 0).getDate();

  // Quick preset options
  const presets = [
    { label: "Hari Ini", offset: 0 },
    { label: "Besok", offset: 1 },
    { label: "Lusa", offset: 2 },
  ];

  const relativeLabel = getRelativeDayLabel(value);

  return (
    <div ref={containerRef} className={cn("relative w-full", className)}>
      {label && (
        <label
          htmlFor={id}
          className="block text-xs font-bold uppercase tracking-wider text-[#777078] mb-2"
        >
          {label}
        </label>
      )}

      {/* Custom Trigger Input */}
      <button
        id={id}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        className={cn(
          "w-full px-3.5 py-2.5 rounded-xl border bg-white text-left transition-all flex items-center justify-between gap-3 cursor-pointer select-none group",
          isOpen
            ? "border-[#6e1f35] ring-2 ring-[#6e1f35]/15 shadow-sm"
            : "border-[#e8e1e4] hover:border-[#6e1f35]/50 hover:bg-[#faf7f8]",
          error && "border-red-500 ring-1 ring-red-500"
        )}
      >
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={cn(
              "w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors",
              isOpen
                ? "bg-[#6e1f35] text-white shadow-xs"
                : "bg-[#6e1f35]/10 text-[#6e1f35] group-hover:bg-[#6e1f35] group-hover:text-white"
            )}
          >
            <CalendarIcon className="w-4 h-4" />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-bold text-[#252124] text-sm tracking-tight truncate">
                {value
                  ? formatIndonesianDate(value, { withDayName: true, monthStyle: "long" })
                  : "Pilih tanggal bermain"}
              </span>
              {relativeLabel && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wide bg-[#6e1f35]/10 text-[#6e1f35]">
                  <Sparkles className="w-2.5 h-2.5" />
                  {relativeLabel}
                </span>
              )}
            </div>
            <p className="text-[11px] text-[#777078] truncate">
              {isOpen ? "Klik tanggal di kalender" : "Klik untuk membuka kalender"}
            </p>
          </div>
        </div>

        <ChevronDown
          className={cn(
            "w-4 h-4 text-[#777078] transition-transform duration-200 flex-shrink-0",
            isOpen && "rotate-180 text-[#6e1f35]"
          )}
        />
      </button>

      {/* Quick Preset Buttons (Integrated directly below trigger for fast 1-click access) */}
      <div className="flex gap-2 mt-2">
        {presets.map((btn) => {
          const target = new Date();
          target.setDate(target.getDate() + btn.offset);
          const targetStr = formatToISO(target);
          const isDateActive = value === targetStr;

          return (
            <button
              type="button"
              key={btn.label}
              onClick={() => {
                onChange(targetStr);
                const d = parseISODate(targetStr);
                setViewYear(d.getFullYear());
                setViewMonth(d.getMonth());
              }}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer select-none",
                isDateActive
                  ? "bg-[#6e1f35] text-white shadow-xs"
                  : "bg-[#f7f3f4] text-[#777078] hover:bg-[#e8e1e4] hover:text-[#252124]"
              )}
            >
              {btn.label}
            </button>
          );
        })}
      </div>

      {/* Floating Custom Calendar Popover */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-label="Kalender Reservasi"
            className="absolute z-50 left-0 right-0 sm:right-auto sm:w-[350px] mt-2 p-4 rounded-2xl bg-white border border-[#e8e1e4] shadow-2xl shadow-black/15 overflow-hidden"
          >
            {/* Calendar Header with Month/Year Navigation */}
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#e8e1e4]">
              <button
                type="button"
                onClick={handlePrevMonth}
                disabled={isPrevDisabled}
                aria-label="Bulan Sebelumnya"
                className={cn(
                  "w-8 h-8 rounded-lg flex items-center justify-center transition-colors cursor-pointer",
                  isPrevDisabled
                    ? "opacity-30 cursor-not-allowed text-[#777078]"
                    : "text-[#252124] hover:bg-[#f7f3f4] hover:text-[#6e1f35]"
                )}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="text-center">
                <span className="font-extrabold text-[#252124] text-sm tracking-tight block">
                  {MONTH_NAMES_ID[viewMonth]} {viewYear}
                </span>
                <span className="text-[10px] uppercase font-semibold text-[#777078] tracking-wider">
                  Solara Padel Club
                </span>
              </div>

              <button
                type="button"
                onClick={handleNextMonth}
                aria-label="Bulan Berikutnya"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[#252124] hover:bg-[#f7f3f4] hover:text-[#6e1f35] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Day of Week Headers */}
            <div className="grid grid-cols-7 gap-1 text-center mb-1.5">
              {DAY_NAMES_SHORT_ID.map((dayName, idx) => {
                const isSunday = idx === 0;
                return (
                  <span
                    key={dayName}
                    className={cn(
                      "text-[11px] font-bold py-1 select-none",
                      isSunday ? "text-[#6e1f35]" : "text-[#777078]"
                    )}
                  >
                    {dayName}
                  </span>
                );
              })}
            </div>

            {/* Days Grid */}
            <div className="grid grid-cols-7 gap-1">
              {/* Previous Month Padding */}
              {Array.from({ length: firstDayIndex }).map((_, i) => {
                const prevMonthDay = daysInPrevMonth - firstDayIndex + i + 1;
                return (
                  <div
                    key={`prev-${i}`}
                    className="h-9 flex items-center justify-center text-xs text-gray-300 select-none font-medium opacity-40"
                  >
                    {prevMonthDay}
                  </div>
                );
              })}

              {/* Current Month Days */}
              {Array.from({ length: daysInCurrentMonth }).map((_, i) => {
                const dayNum = i + 1;
                const dateObj = new Date(viewYear, viewMonth, dayNum);
                const dateIsoStr = formatToISO(dateObj);
                const isSelected = value === dateIsoStr;
                const isToday = todayStr === dateIsoStr;
                const isPast = dateIsoStr < minDateStr;
                const isMaxRestricted = max ? dateIsoStr > max : false;
                const isDisabled = isPast || isMaxRestricted;

                return (
                  <button
                    type="button"
                    key={`curr-${dayNum}`}
                    disabled={isDisabled}
                    onClick={() => handleSelectDate(dateIsoStr)}
                    className={cn(
                      "h-9 w-full rounded-xl text-xs font-semibold flex items-center justify-center relative transition-all cursor-pointer select-none",
                      isSelected &&
                        "bg-[#6e1f35] text-white font-bold shadow-md shadow-[#6e1f35]/30 scale-102",
                      !isSelected &&
                        isToday &&
                        "border border-[#6e1f35] text-[#6e1f35] font-bold hover:bg-[#6e1f35]/10",
                      !isSelected &&
                        !isToday &&
                        !isDisabled &&
                        "text-[#252124] hover:bg-[#f7f3f4] hover:text-[#6e1f35] active:scale-95",
                      isDisabled &&
                        "text-[#d1c9cc] opacity-40 cursor-not-allowed hover:bg-transparent"
                    )}
                  >
                    <span>{dayNum}</span>
                    {isToday && !isSelected && (
                      <span className="absolute bottom-1 w-1 h-1 rounded-full bg-[#6e1f35]" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Calendar Footer */}
            <div className="mt-3 pt-3 border-t border-[#e8e1e4] flex items-center justify-between text-[11px]">
              <div className="flex items-center gap-1.5 text-[#777078]">
                <span className="w-2 h-2 rounded-full border border-[#6e1f35]" />
                <span>Hari ini</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    handleSelectDate(todayStr);
                    const d = parseISODate(todayStr);
                    setViewYear(d.getFullYear());
                    setViewMonth(d.getMonth());
                  }}
                  className="font-bold text-[#6e1f35] hover:underline cursor-pointer"
                >
                  Pilih Hari Ini
                </button>
                <span className="text-[#e8e1e4]">•</span>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="font-medium text-[#777078] hover:text-[#252124] cursor-pointer"
                >
                  Tutup
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {error && <p className="text-xs text-red-500 font-medium mt-1">{error}</p>}
      {helperText && !error && (
        <p className="text-[11px] text-[#777078] mt-1">{helperText}</p>
      )}
    </div>
  );
}
