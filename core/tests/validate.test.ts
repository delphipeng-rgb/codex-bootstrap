import { describe, expect, it } from "vitest";
import { validateNoNewNumbers } from "../ai/validate";

describe("validateNoNewNumbers", () => {
  it("passes when numbers match", () => {
    const source = "Bake for 10 minutes";
    const aiText = "Cuire pendant 10 minutes";
    expect(validateNoNewNumbers(source, aiText)).toBe(true);
  });

  it("fails when only new numbers appear", () => {
    const source = "Bake for 10 minutes";
    const aiText = "Cuire pendant 12 minutes";
    expect(validateNoNewNumbers(source, aiText)).toBe(false);
  });
});
