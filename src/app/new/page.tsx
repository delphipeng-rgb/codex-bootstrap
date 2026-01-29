"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { buildRecipeIR } from "@core/parse/parser";
import { renderRecipe } from "@core/localize/render";
import type { RecipeIR } from "@core/domain/types";
import RecipeView from "@/components/RecipeView";
import { saveRecipe } from "@/lib/storage";

export default function NewRecipePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [sourceUrl, setSourceUrl] = useState(
    searchParams.get("sourceUrl") ?? ""
  );
  const [titleHint, setTitleHint] = useState("");
  const [rawText, setRawText] = useState("");
  const [recipe, setRecipe] = useState<RecipeIR | null>(null);
  const [error, setError] = useState<string | null>(null);

  const previewText = useMemo(() => {
    if (!recipe) {
      return "";
    }
    return renderRecipe(recipe, "original");
  }, [recipe]);

  const handleGenerate = () => {
    const result = buildRecipeIR({
      sourceUrl,
      titleHint: titleHint || undefined,
      rawText
    });

    if (result.recipe) {
      setRecipe(result.recipe);
    }

    if (result.error) {
      setError(result.error.message);
    } else {
      setError(null);
    }
  };

  const handleSave = () => {
    if (!recipe) {
      return;
    }
    const stored = saveRecipe(recipe);
    router.push(`/recipe/${stored.id}`);
  };

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold">Create recipe</h1>
        <p className="text-gray-600">
          Paste a link (optional) and raw recipe text for parsing.
        </p>
      </header>

      <div className="space-y-4 rounded-lg border border-gray-200 bg-white p-4">
        <label className="block text-sm font-medium text-gray-700">
          Source URL (optional)
          <input
            className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
            value={sourceUrl}
            onChange={(event) => setSourceUrl(event.target.value)}
            placeholder="https://..."
          />
        </label>

        <label className="block text-sm font-medium text-gray-700">
          Title hint (optional)
          <input
            className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
            value={titleHint}
            onChange={(event) => setTitleHint(event.target.value)}
            placeholder="Tomato Egg Stir-fry"
          />
        </label>

        <label className="block text-sm font-medium text-gray-700">
          Raw text (required)
          <textarea
            className="mt-1 min-h-[200px] w-full rounded border border-gray-300 px-3 py-2"
            value={rawText}
            onChange={(event) => setRawText(event.target.value)}
            placeholder="Paste recipe text here"
          />
        </label>

        <button
          type="button"
          onClick={handleGenerate}
          className="rounded-lg bg-gray-900 px-4 py-2 text-white"
        >
          Generate
        </button>
        {error && <p className="text-sm text-red-600">{error}</p>}
      </div>

      {recipe && (
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Preview</h2>
          <RecipeView text={previewText} />
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleSave}
              className="rounded-lg bg-green-600 px-4 py-2 text-white disabled:opacity-50"
              disabled={!recipe.sufficiency.ok}
            >
              Save
            </button>
            {!recipe.sufficiency.ok && (
              <span className="text-sm text-gray-500">
                {recipe.sufficiency.reason}
              </span>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
