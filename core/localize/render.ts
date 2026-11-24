import type { Language, RecipeIR } from "../domain/types";
import { getHeaders, applyVerbMappings } from "./style";
import { convertLine } from "./units";

function renderSection(title: string, lines: string[]): string {
  if (lines.length === 0) {
    return "";
  }
  return `${title}\n${lines.map((line) => `- ${line}`).join("\n")}`;
}

export function renderRecipe(recipe: RecipeIR, targetLanguage: Language): string {
  if (targetLanguage !== "original" && recipe.localized?.[targetLanguage]) {
    return recipe.localized[targetLanguage] || "";
  }

  const headers = getHeaders(targetLanguage);
  const mapLine = (line: string) =>
    convertLine(applyVerbMappings(line, targetLanguage), targetLanguage);

  const sections = [
    `${headers.title}: ${recipe.title}`,
    renderSection(headers.ingredients, recipe.ingredients.map(mapLine)),
    renderSection(headers.steps, recipe.steps.map(mapLine)),
    renderSection(headers.timeHeat, recipe.timeHeatHints.map(mapLine)),
    renderSection(headers.tips, recipe.tips.map(mapLine))
  ].filter(Boolean);

  return sections.join("\n\n");
}
