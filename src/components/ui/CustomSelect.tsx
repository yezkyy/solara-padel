"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CustomSelectOption {
  value: string;
  label: string;
  description?: string;
  badge?: string;
  image?: string;
}

export interface CustomSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: CustomSelectOption[];
  label?: string;
  placeholder?: string;
  id?: string;
  className?: string;
  disabled?: boolean;
}

export function CustomSelect({
  value,
  onChange,
  options,
  label,
  placeholder = "Pilih salah satu...",
  id = "custom-select",
  className,
  disabled = false,
}: CustomSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((opt) => opt.value === value);

  // Click outside and Escape key listeners
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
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

  const handleSelect = (val: string) => {
    onChange(val);
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className={cn("relative w-full", className)}>
      {label && (
        <label
          htmlFor={id}
          className="block text-xs font-bold uppercase tracking-wider text-[#777078] mb-1.5"
        >
          {label}
        </label>
      )}

      {/* Trigger Button */}
      <button
        id={id}
        type="button"
        disabled={disabled}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className={cn(
          "w-full px-3.5 py-2.5 rounded-xl border bg-white text-left transition-all flex items-center justify-between gap-3 cursor-pointer select-none group",
          isOpen
            ? "border-[#6e1f35] ring-2 ring-[#6e1f35]/15 shadow-sm"
            : "border-[#e8e1e4] hover:border-[#6e1f35]/50 hover:bg-[#faf7f8]",
          disabled && "opacity-50 cursor-not-allowed"
        )}
      >
        <div className="flex items-center gap-3 min-w-0 flex-1">
          {selectedOption?.image && (
            <div className="relative w-8 h-8 rounded-full overflow-hidden flex-shrink-0 border border-[#e8e1e4] shadow-xs">
              <Image
                src={selectedOption.image}
                alt={selectedOption.label}
                fill
                className="object-cover"
                sizes="32px"
              />
            </div>
          )}

          <div className="min-w-0 flex-1">
            {selectedOption ? (
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-bold text-sm text-[#252124] tracking-tight truncate">
                  {selectedOption.label}
                </span>
                {selectedOption.badge && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#6e1f35]/10 text-[#6e1f35]">
                    {selectedOption.badge}
                  </span>
                )}
                {selectedOption.description && (
                  <span className="text-xs text-[#777078] truncate hidden sm:inline">
                    • {selectedOption.description}
                  </span>
                )}
              </div>
            ) : (
              <span className="text-sm font-medium text-[#777078]">{placeholder}</span>
            )}
          </div>
        </div>

        <ChevronDown
          className={cn(
            "w-4 h-4 text-[#777078] transition-transform duration-200 flex-shrink-0",
            isOpen && "rotate-180 text-[#6e1f35]"
          )}
        />
      </button>

      {/* Floating Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            role="listbox"
            className="absolute z-50 left-0 right-0 mt-2 p-1.5 rounded-2xl bg-white border border-[#e8e1e4] shadow-2xl shadow-black/15 overflow-hidden max-h-72 overflow-y-auto"
          >
            {options.map((option) => {
              const isSelected = option.value === value;

              return (
                <button
                  type="button"
                  key={option.value}
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => handleSelect(option.value)}
                  className={cn(
                    "w-full px-3 py-2.5 rounded-xl text-left transition-colors flex items-center justify-between gap-3 cursor-pointer select-none group",
                    isSelected
                      ? "bg-[#6e1f35]/10 text-[#6e1f35]"
                      : "text-[#252124] hover:bg-[#f7f3f4]"
                  )}
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    {option.image && (
                      <div className="relative w-9 h-9 rounded-full overflow-hidden flex-shrink-0 border border-[#e8e1e4]">
                        <Image
                          src={option.image}
                          alt={option.label}
                          fill
                          className="object-cover"
                          sizes="36px"
                        />
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span
                          className={cn(
                            "font-bold text-sm tracking-tight",
                            isSelected ? "text-[#6e1f35]" : "text-[#252124]"
                          )}
                        >
                          {option.label}
                        </span>
                        {option.badge && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#6e1f35]/15 text-[#6e1f35]">
                            {option.badge}
                          </span>
                        )}
                      </div>
                      {option.description && (
                        <p className="text-xs text-[#777078] leading-tight truncate mt-0.5">
                          {option.description}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex-shrink-0 ml-2">
                    {isSelected && (
                      <div className="w-5 h-5 rounded-full bg-[#6e1f35] text-white flex items-center justify-center">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
