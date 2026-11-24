import type { Language, RecipeIR } from "@core/domain/types";

interface TranslateResponse {
  text: string;
}

export async function requestTranslation(
  recipe: RecipeIR,
  targetLanguage: Exclude<Language, "original">
): Promise<TranslateResponse> {
  const response = await fetch("/api/translate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ recipeIR: recipe, targetLanguage })
  });

  if (!response.ok) {
    throw new Error("Translation request failed");
  }

  return response.json();
}
