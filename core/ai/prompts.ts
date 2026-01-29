import type { Language, RecipeIR } from "../domain/types";
import { renderRecipe } from "../localize/render";

const languageNames: Record<Exclude<Language, "original">, string> = {
  "zh-CN": "Chinese (Simplified)",
  "fr-FR": "French",
  "en-US": "English (US)"
};

export function buildLocalizationPrompt(
  recipe: RecipeIR,
  targetLanguage: Exclude<Language, "original">
): { system: string; user: string } {
  const system =
    "You are a professional culinary translator. Translate the provided recipe without adding, inventing, or inferring new ingredients, quantities, times, temperatures, or steps. If the source is vague, keep it vague. Convert units only when explicit numeric quantities exist. Output in the same structure: Title, Ingredients, Steps, Time/Heat Hints, Tips.";
  const user = `Translate the following recipe into ${languageNames[targetLanguage]} while preserving structure:\n\n${renderRecipe(
    recipe,
    "original"
  )}`;

  return { system, user };
}
