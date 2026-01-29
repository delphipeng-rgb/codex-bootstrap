"use client";

import type { Language } from "@core/domain/types";

interface LanguageSwitcherProps {
  value: Language;
  onChange: (value: Language) => void;
}

const options: { label: string; value: Language }[] = [
  { label: "Original", value: "original" },
  { label: "中文", value: "zh-CN" },
  { label: "Français", value: "fr-FR" },
  { label: "English", value: "en-US" }
];

export default function LanguageSwitcher({ value, onChange }: LanguageSwitcherProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => onChange(option.value)}
          className={`rounded-full border px-3 py-1 text-sm ${
            value === option.value
              ? "border-gray-900 bg-gray-900 text-white"
              : "border-gray-300 bg-white text-gray-700"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
