"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { StoredRecipe } from "@/lib/storage";
import { listRecipes } from "@/lib/storage";

export default function HomePage() {
  const router = useRouter();
  const [recipes, setRecipes] = useState<StoredRecipe[]>([]);
  const [sourceUrl, setSourceUrl] = useState("");

  useEffect(() => {
    setRecipes(listRecipes());
  }, []);

  const handleNew = () => {
    const query = sourceUrl ? `?sourceUrl=${encodeURIComponent(sourceUrl)}` : "";
    router.push(`/new${query}`);
  };

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl font-semibold">recipe-web</h1>
        <p className="text-gray-600">
          Paste a link or raw recipe text and save structured recipes.
        </p>
        <div className="flex flex-wrap items-end gap-3">
          <label className="text-sm font-medium text-gray-700">
            Source URL (optional)
            <input
              className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
              value={sourceUrl}
              onChange={(event) => setSourceUrl(event.target.value)}
              placeholder="https://..."
            />
          </label>
          <button
            type="button"
            onClick={handleNew}
            className="rounded-lg bg-gray-900 px-4 py-2 text-white"
          >
            New
          </button>
          <Link
            href="/new"
            className="rounded-lg border border-gray-300 px-4 py-2 text-gray-700"
          >
            Create
          </Link>
        </div>
      </header>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Saved Recipes</h2>
        {recipes.length === 0 ? (
          <p className="text-gray-500">No recipes saved yet.</p>
        ) : (
          <ul className="space-y-3">
            {recipes.map((item) => (
              <li
                key={item.id}
                className="rounded-lg border border-gray-200 bg-white p-4"
              >
                <Link href={`/recipe/${item.id}`} className="block space-y-1">
                  <div className="text-lg font-semibold">
                    {item.recipe.title}
                  </div>
                  <div className="text-sm text-gray-500">
                    Saved {new Date(item.recipe.extractedAt).toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-600">
                    Rating: {item.recipe.review?.rating ?? 0} / 5
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
