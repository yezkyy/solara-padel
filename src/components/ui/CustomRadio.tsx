"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export interface CustomRadioProps {
  checked: boolean;
  onChange: () => void;
  name?: string;
  value?: string;
  id?: string;
  label?: React.ReactNode;
  description?: React.ReactNode;
  badge?: React.ReactNode;
  disabled?: boolean;
  className?: string;
  cardMode?: boolean;
}

export function CustomRadio({
  checked,
  onChange,
  name,
  value,
  id,
  label,
  description,
  badge,
  disabled = false,
  className,
  cardMode = false,
}: CustomRadioProps) {
  const radioCircle = (
    <div
      className={cn(
        "w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-200 border-2",
        checked
          ? "border-[#6e1f35] bg-white shadow-xs"
          : "border-[#d1c9cc] bg-white group-hover:border-[#6e1f35]/60",
        disabled && "opacity-50 cursor-not-allowed"
      )}
    >
      <AnimatePresence>
        {checked && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="w-2.5 h-2.5 rounded-full bg-[#6e1f35]"
          />
        )}
      </AnimatePresence>
    </div>
  );

  if (!cardMode) {
    return (
      <label
        htmlFor={id}
        className={cn(
          "inline-flex items-center gap-3 cursor-pointer select-none group",
          disabled && "cursor-not-allowed opacity-50",
          className
        )}
      >
        <input
          id={id}
          type="radio"
          name={name}
          value={value}
          checked={checked}
          disabled={disabled}
          onChange={onChange}
          className="sr-only"
        />
        {radioCircle}
        {label && <span className="text-sm font-semibold text-[#252124]">{label}</span>}
      </label>
    );
  }

  return (
    <label
      htmlFor={id}
      className={cn(
        "relative flex items-center justify-between p-4 rounded-xl border transition-all duration-200 cursor-pointer select-none group",
        checked
          ? "border-[#6e1f35] bg-[#fbf7f8] ring-1 ring-[#6e1f35]/25 shadow-xs"
          : "border-[#e8e1e4] bg-white hover:border-[#6e1f35]/40 hover:bg-[#faf7f8]",
        disabled && "cursor-not-allowed opacity-50",
        className
      )}
    >
      <input
        id={id}
        type="radio"
        name={name}
        value={value}
        checked={checked}
        disabled={disabled}
        onChange={onChange}
        className="sr-only"
      />

      <div className="flex items-center gap-3.5 min-w-0 pr-3">
        {radioCircle}
        <div className="min-w-0">
          {label && (
            <p
              className={cn(
                "font-bold text-sm leading-snug transition-colors",
                checked ? "text-[#6e1f35]" : "text-[#252124]"
              )}
            >
              {label}
            </p>
          )}
          {description && (
            <p className="text-xs text-[#777078] leading-relaxed mt-0.5">{description}</p>
          )}
        </div>
      </div>

      {badge && <div className="flex-shrink-0">{badge}</div>}
    </label>
  );
}
