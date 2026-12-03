"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CustomCheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  id?: string;
  label?: React.ReactNode;
  description?: React.ReactNode;
  priceBadge?: React.ReactNode;
  icon?: React.ReactNode;
  disabled?: boolean;
  className?: string;
  cardMode?: boolean; // When true, renders as an interactive card
}

export function CustomCheckbox({
  checked,
  onChange,
  id,
  label,
  description,
  priceBadge,
  icon,
  disabled = false,
  className,
  cardMode = true,
}: CustomCheckboxProps) {
  const checkboxBox = (
    <div
      className={cn(
        "w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 transition-all duration-200 border",
        checked
          ? "bg-[#6e1f35] border-[#6e1f35] shadow-xs"
          : "bg-white border-[#d1c9cc] group-hover:border-[#6e1f35]/60",
        disabled && "opacity-50 cursor-not-allowed"
      )}
    >
      <AnimatePresence>
        {checked && (
          <motion.div
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.4, opacity: 0 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
          >
            <Check className="w-3.5 h-3.5 text-white stroke-[3]" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  if (!cardMode) {
    return (
      <label
        htmlFor={id}
        className={cn(
          "relative flex items-center justify-between cursor-pointer select-none group w-full",
          disabled && "cursor-not-allowed opacity-50",
          className
        )}
      >
        <input
          id={id}
          type="checkbox"
          checked={checked}
          disabled={disabled}
          onChange={(e) => onChange(e.target.checked)}
          className="sr-only"
        />

        <div className="flex items-center gap-3.5 min-w-0 pr-3">
          {checkboxBox}

          {icon && (
            <div
              className={cn(
                "w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors",
                checked
                  ? "bg-[#6e1f35]/15 text-[#6e1f35]"
                  : "bg-white border border-[#e8e1e4] text-[#777078] group-hover:text-[#6e1f35]"
              )}
            >
              {icon}
            </div>
          )}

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

        {priceBadge && (
          <div className="flex-shrink-0 text-right">
            <span className="text-xs font-extrabold text-[#6e1f35] px-2.5 py-1 rounded-full bg-[#6e1f35]/10">
              {priceBadge}
            </span>
          </div>
        )}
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
          : "border-[#e8e1e4] bg-[#f7f3f4]/40 hover:border-[#6e1f35]/40 hover:bg-white",
        disabled && "cursor-not-allowed opacity-50",
        className
      )}
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
        className="sr-only"
      />

      <div className="flex items-center gap-3.5 min-w-0 pr-3">
        {checkboxBox}

        {icon && (
          <div
            className={cn(
              "w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors",
              checked
                ? "bg-[#6e1f35]/15 text-[#6e1f35]"
                : "bg-white border border-[#e8e1e4] text-[#777078] group-hover:text-[#6e1f35]"
            )}
          >
            {icon}
          </div>
        )}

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

      {priceBadge && (
        <div className="flex-shrink-0 text-right">
          <span className="text-xs font-extrabold text-[#6e1f35] px-2.5 py-1 rounded-full bg-[#6e1f35]/10">
            {priceBadge}
          </span>
        </div>
      )}
    </label>
  );
}
