import type { Language } from "../domain/types";

const headers: Record<Exclude<Language, "original">, Record<string, string>> = {
  "zh-CN": {
    title: "标题",
    ingredients: "食材",
    steps: "步骤",
    timeHeat: "时间/火候",
    tips: "提示"
  },
  "fr-FR": {
    title: "Titre",
    ingredients: "Ingrédients",
    steps: "Étapes",
    timeHeat: "Temps/Chaleur",
    tips: "Conseils"
  },
  "en-US": {
    title: "Title",
    ingredients: "Ingredients",
    steps: "Steps",
    timeHeat: "Time/Heat",
    tips: "Tips"
  }
};

const verbMappings: Record<Exclude<Language, "original">, Record<string, string>> = {
  "zh-CN": {
    mix: "混合",
    stir: "搅拌",
    bake: "烘烤",
    cook: "烹饪",
    add: "加入",
    serve: "盛出"
  },
  "fr-FR": {
    mix: "mélanger",
    stir: "remuer",
    bake: "cuire",
    cook: "cuire",
    add: "ajouter",
    serve: "servir"
  },
  "en-US": {
    mix: "mix",
    stir: "stir",
    bake: "bake",
    cook: "cook",
    add: "add",
    serve: "serve"
  }
};

export function getHeaders(targetLanguage: Language) {
  if (targetLanguage === "original") {
    return {
      title: "Title",
      ingredients: "Ingredients",
      steps: "Steps",
      timeHeat: "Time/Heat Hints",
      tips: "Tips"
    };
  }
  return headers[targetLanguage];
}

export function applyVerbMappings(line: string, targetLanguage: Language): string {
  if (targetLanguage === "original") {
    return line;
  }
  const mappings = verbMappings[targetLanguage];
  let updated = line;
  Object.entries(mappings).forEach(([source, target]) => {
    const regex = new RegExp(`\\b${source}\\b`, "gi");
    updated = updated.replace(regex, target);
  });
  return updated;
}
