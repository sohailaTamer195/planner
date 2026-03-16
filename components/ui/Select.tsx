import React from "react";

interface SelectProps {
  id: string;
  label?: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  disabled?: boolean;
  className?: string;
}

/**
 * Reusable Select component with consistent styling
 * Styling: rounded-2xl, border border-muted-clay/35, bg-white
 * Focus: border-terracotta, ring-2 ring-terracotta/20, transition-all
 */
export function Select({
  id,
  label,
  value,
  onChange,
  options,
  disabled = false,
  className = "",
}: SelectProps) {
  return (
    <div className={className}>
      {label && (
        <label
          htmlFor={id}
          className="mb-2 block text-xs font-semibold uppercase tracking-wide text-charcoal/70"
        >
          {label}
        </label>
      )}
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className="w-full cursor-pointer rounded-2xl border border-muted-clay/35 bg-white px-4 py-2.5 font-medium text-charcoal outline-none transition-all duration-200 hover:border-muted-clay/50 focus:border-terracotta focus:ring-2 focus:ring-terracotta/20 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
