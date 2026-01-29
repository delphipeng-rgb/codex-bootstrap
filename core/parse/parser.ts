import { normalizeText } from "../extract/normalize";
import { chunkLines } from "../extract/chunker";
import {
  isSectionHeading,
  looksLikeIngredient,
  looksLikeStep,
  looksLikeTimeHeat,
  looksLikeTip
} from "./rules";
import type { RecipeIR, Language } from "../domain/types";
import type { AppError } from "../domain/errors";

interface BuildRecipeInput {
  sourceUrl: string;
  titleHint?: string;
  rawText: string;
  extractedAt?: number;
  sourceLanguage?: Language;
}

export function buildRecipeIR(
  input: BuildRecipeInput
): { recipe?: RecipeIR; error?: AppError } {
  const normalized = normalizeText(input.rawText || "");
  if (normalized.trim().length < 30) {
    return {
      error: {
        code: "NO_TEXT",
        message: "Not enough text to parse"
      }
    };
  }

  const lines = chunkLines(normalized);
  if (lines.length === 0) {
    return {
      error: {
        code: "PARSE_FAILED",
        message: "No usable lines found"
      }
    };
  }

  const ingredients: string[] = [];
  const steps: string[] = [];
  const timeHeatHints: string[] = [];
  const tips: string[] = [];
  let currentSection: ReturnType<typeof isSectionHeading> = null;

  for (const line of lines) {
    const section = isSectionHeading(line);
    if (section) {
      currentSection = section;
      continue;
    }

    if (currentSection === "ingredients") {
      ingredients.push(line);
      continue;
    }
    if (currentSection === "steps") {
      steps.push(line);
      continue;
    }
    if (currentSection === "timeHeat") {
      timeHeatHints.push(line);
      continue;
    }
    if (currentSection === "tips") {
      tips.push(line);
      continue;
    }

    if (looksLikeTip(line)) {
      tips.push(line);
      continue;
    }

    if (looksLikeTimeHeat(line)) {
      timeHeatHints.push(line);
      continue;
    }

    if (looksLikeIngredient(line)) {
      ingredients.push(line);
      continue;
    }

    if (looksLikeStep(line)) {
      steps.push(line);
      continue;
    }
  }

  const sufficiencyOk = ingredients.length >= 3 && steps.length >= 3;
  const recipe: RecipeIR = {
    title: input.titleHint || lines[0] || "Untitled Recipe",
    sourceUrl: input.sourceUrl,
    sourceLanguage: input.sourceLanguage ?? "original",
    extractedAt: input.extractedAt ?? Date.now(),
    ingredients,
    steps,
    timeHeatHints,
    tips,
    sufficiency: sufficiencyOk
      ? { ok: true }
      : {
          ok: false,
          reason: "Need at least 3 ingredients and 3 steps"
        }
  };

  if (!sufficiencyOk) {
    return {
      recipe,
      error: {
        code: "INSUFFICIENT_TEXT",
        message: "Insufficient ingredients or steps"
      }
    };
  }

  return { recipe };
}
