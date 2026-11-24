export type Language = "original" | "zh-CN" | "fr-FR" | "en-US";

export type RatingValue = 0 | 1 | 2 | 3 | 4 | 5;

export interface RecipeReview {
  rating: RatingValue;
  note: string;
  updatedAt: number;
}

export interface RecipeIR {
  title: string;
  sourceUrl: string;
  sourceLanguage: Language;
  extractedAt: number;
  ingredients: string[];
  steps: string[];
  timeHeatHints: string[];
  tips: string[];
  sufficiency: { ok: boolean; reason?: string };
  review?: RecipeReview;
  localized?: Partial<Record<Exclude<Language, "original">, string>>;
}
