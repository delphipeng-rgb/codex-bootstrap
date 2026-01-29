import type { RecipeIR, RatingValue } from "@core/domain/types";

export interface StoredRecipe {
  id: string;
  recipe: RecipeIR;
}

const STORAGE_KEY = "recipe-web-recipes";

function readStorage(): StoredRecipe[] {
  if (typeof window === "undefined") {
    return [];
  }
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return [];
  }
  try {
    const parsed = JSON.parse(raw) as StoredRecipe[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeStorage(recipes: StoredRecipe[]) {
  if (typeof window === "undefined") {
    return;
  }
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(recipes));
}

export function listRecipes(): StoredRecipe[] {
  return readStorage();
}

export function getRecipe(id: string): StoredRecipe | undefined {
  return readStorage().find((item) => item.id === id);
}

export function saveRecipe(recipe: RecipeIR): StoredRecipe {
  const recipes = readStorage();
  const stored: StoredRecipe = { id: crypto.randomUUID(), recipe };
  writeStorage([stored, ...recipes]);
  return stored;
}

export function updateRecipe(updated: StoredRecipe): StoredRecipe {
  const recipes = readStorage().map((item) =>
    item.id === updated.id ? updated : item
  );
  writeStorage(recipes);
  return updated;
}

export function updateReview(
  id: string,
  rating: RatingValue,
  note: string
): StoredRecipe | undefined {
  const recipes = readStorage();
  const next = recipes.map((item) => {
    if (item.id !== id) {
      return item;
    }
    return {
      ...item,
      recipe: {
        ...item.recipe,
        review: {
          rating,
          note,
          updatedAt: Date.now()
        }
      }
    };
  });
  writeStorage(next);
  return next.find((item) => item.id === id);
}
