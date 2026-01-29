import type { RecipeIR, RecipeReview, RatingValue } from "../domain/types";

export function applyReview(
  recipe: RecipeIR,
  rating: RatingValue,
  note: string
): RecipeReview {
  const review = {
    rating,
    note,
    updatedAt: Date.now()
  };
  recipe.review = review;
  return review;
}
