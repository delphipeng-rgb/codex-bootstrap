"use client";

import type { RatingValue } from "@core/domain/types";

interface RatingStarsProps {
  value: RatingValue;
  onChange: (value: RatingValue) => void;
}

const stars: RatingValue[] = [1, 2, 3, 4, 5];

export default function RatingStars({ value, onChange }: RatingStarsProps) {
  return (
    <div className="flex gap-1">
      {stars.map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onChange(star)}
          className={`text-xl ${star <= value ? "text-yellow-400" : "text-gray-300"}`}
          aria-label={`Rate ${star} stars`}
        >
          ★
        </button>
      ))}
    </div>
  );
}
