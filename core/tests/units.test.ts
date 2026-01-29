import { describe, expect, it } from "vitest";
import { convertLine } from "../localize/units";


describe("convertLine", () => {
  it("converts Celsius to Fahrenheit for en-US", () => {
    expect(convertLine("Bake at 180°C", "en-US")).toContain("356°F");
  });

  it("converts ml to cups for en-US", () => {
    expect(convertLine("Add 240 ml milk", "en-US")).toContain("1 cup");
  });

  it("converts cups to ml for zh-CN", () => {
    expect(convertLine("Add 1 cup milk", "zh-CN")).toContain("240 ml");
  });
});
