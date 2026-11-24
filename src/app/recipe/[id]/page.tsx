"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import type { Language } from "@core/domain/types";
import { renderRecipe } from "@core/localize/render";
import { validateNoNewNumbers } from "@core/ai/validate";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import RatingStars from "@/components/RatingStars";
import RecipeView from "@/components/RecipeView";
import {
  getRecipe,
  updateRecipe,
  updateReview,
  type StoredRecipe
} from "@/lib/storage";
import { requestTranslation } from "@/lib/aiClient";

export default function RecipeDetailPage() {
  const params = useParams();
  const id = params?.id as string;
  const [stored, setStored] = useState<StoredRecipe | null>(null);
  const [language, setLanguage] = useState<Language>("original");
  const [isTranslating, setIsTranslating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [rating, setRating] = useState(0);

  useEffect(() => {
    const loaded = getRecipe(id);
    if (loaded) {
      setStored(loaded);
      setNote(loaded.recipe.review?.note ?? "");
      setRating(loaded.recipe.review?.rating ?? 0);
    }
  }, [id]);

  useEffect(() => {
    if (!stored) {
      return;
    }
    const timer = window.setTimeout(() => {
      updateReview(stored.id, rating as 0 | 1 | 2 | 3 | 4 | 5, note);
    }, 500);
    return () => window.clearTimeout(timer);
  }, [stored, rating, note]);

  const recipeText = useMemo(() => {
    if (!stored) {
      return "";
    }
    return renderRecipe(stored.recipe, language);
  }, [stored, language]);

  const needsTranslation =
    stored &&
    language !== "original" &&
    !stored.recipe.localized?.[language];

  const handleTranslate = async () => {
    if (!stored || language === "original") {
      return;
    }
    setIsTranslating(true);
    setError(null);
    try {
      const response = await requestTranslation(
        stored.recipe,
        language as Exclude<Language, "original">
      );
      const sourceText = renderRecipe(stored.recipe, "original");
      const valid = validateNoNewNumbers(sourceText, response.text);
      if (!valid) {
        setError("翻译失败：检测到新增信息，请重试或切换为原文");
        return;
      }
      const updated: StoredRecipe = {
        ...stored,
        recipe: {
          ...stored.recipe,
          localized: {
            ...stored.recipe.localized,
            [language]: response.text
          }
        }
      };
      updateRecipe(updated);
      setStored(updated);
    } catch {
      setError("翻译失败，请稍后再试");
    } finally {
      setIsTranslating(false);
    }
  };

  if (!stored) {
    return <p className="text-gray-600">Recipe not found.</p>;
  }

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold">{stored.recipe.title}</h1>
        <p className="text-sm text-gray-500">
          Source: {stored.recipe.sourceUrl || "(no link)"}
        </p>
      </header>

      <section className="space-y-3">
        <LanguageSwitcher value={language} onChange={setLanguage} />
        {needsTranslation && (
          <button
            type="button"
            onClick={handleTranslate}
            className="rounded-lg bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
            disabled={isTranslating}
          >
            {isTranslating ? "Translating..." : "Translate & localize with AI"}
          </button>
        )}
        {error && <p className="text-sm text-red-600">{error}</p>}
        <RecipeView text={recipeText} />
      </section>

      <section className="space-y-3 rounded-lg border border-gray-200 bg-white p-4">
        <h2 className="text-lg font-semibold">Review</h2>
        <RatingStars
          value={rating as 0 | 1 | 2 | 3 | 4 | 5}
          onChange={(value) => setRating(value)}
        />
        <textarea
          className="min-h-[120px] w-full rounded border border-gray-300 px-3 py-2"
          value={note}
          onChange={(event) => setNote(event.target.value)}
          placeholder="Leave a note"
        />
      </section>
    </div>
  );
}
