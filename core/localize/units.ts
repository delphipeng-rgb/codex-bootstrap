import type { Language } from "../domain/types";

const volumeMap = {
  cup: 240,
  tbsp: 15,
  tsp: 5
};

function round(value: number, precision = 1) {
  const factor = 10 ** precision;
  return Math.round(value * factor) / factor;
}

function convertMlToUs(ml: number): string {
  if (ml >= volumeMap.cup) {
    return `${round(ml / volumeMap.cup)} cup`;
  }
  if (ml >= volumeMap.tbsp) {
    return `${round(ml / volumeMap.tbsp)} tbsp`;
  }
  if (ml >= volumeMap.tsp) {
    return `${round(ml / volumeMap.tsp)} tsp`;
  }
  return `${round(ml)} ml`;
}

function convertUsToMl(value: number, unit: "cup" | "tbsp" | "tsp"): string {
  return `${round(value * volumeMap[unit])} ml`;
}

function convertCToF(celsius: number): string {
  return `${round(celsius * 9 / 5 + 32)}°F`;
}

function convertFToC(fahrenheit: number): string {
  return `${round((fahrenheit - 32) * 5 / 9)}°C`;
}

export function convertLine(line: string, targetLanguage: Language): string {
  let updated = line;

  if (targetLanguage === "en-US") {
    updated = updated.replace(/(\d+(?:\.\d+)?)\s*(ml|毫升)/gi, (_, num) => {
      return convertMlToUs(Number(num));
    });
    updated = updated.replace(/(\d+(?:\.\d+)?)\s*°?c/gi, (_, num) => {
      return convertCToF(Number(num));
    });
    return updated;
  }

  updated = updated.replace(
    /(\d+(?:\.\d+)?)\s*(cup|cups|tbsp|tablespoon|tablespoons|tsp|teaspoon|teaspoons)/gi,
    (_, num, unit) => {
      const normalized = unit.startsWith("cup")
        ? "cup"
        : unit.startsWith("tbsp") || unit.startsWith("table")
          ? "tbsp"
          : "tsp";
      return convertUsToMl(Number(num), normalized as "cup" | "tbsp" | "tsp");
    }
  );
  updated = updated.replace(/(\d+(?:\.\d+)?)\s*°?f/gi, (_, num) => {
    return convertFToC(Number(num));
  });
  return updated;
}
