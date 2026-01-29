import { describe, expect, it } from "vitest";
import { buildRecipeIR } from "../parse/parser";
import { fixtures } from "./fixtures";

describe("buildRecipeIR", () => {
  it("parses sufficient recipes", () => {
    const result = buildRecipeIR({
      sourceUrl: "",
      rawText: fixtures.chineseClear
    });

    expect(result.recipe?.sufficiency.ok).toBe(true);
    expect(result.recipe?.ingredients.length).toBeGreaterThanOrEqual(3);
    expect(result.recipe?.steps.length).toBeGreaterThanOrEqual(3);
  });

  it("fails when insufficient", () => {
    const result = buildRecipeIR({
      sourceUrl: "",
      rawText: fixtures.videoLike
    });

    expect(result.recipe?.sufficiency.ok).toBe(false);
    expect(result.error?.code).toBe("INSUFFICIENT_TEXT");
  });

  it("never invents ingredients", () => {
    const result = buildRecipeIR({
      sourceUrl: "",
      rawText: fixtures.chineseVague
    });

    expect(result.recipe?.ingredients.some((line) => line.includes("糖"))).toBe(
      false
    );
  });
});
