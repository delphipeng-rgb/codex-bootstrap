const ingredientUnits = [
  "cup",
  "cups",
  "tbsp",
  "tablespoon",
  "tablespoons",
  "tsp",
  "teaspoon",
  "teaspoons",
  "g",
  "kg",
  "ml",
  "l",
  "oz",
  "lb",
  "克",
  "千克",
  "毫升",
  "升",
  "勺",
  "杯"
];

const stepVerbs = [
  "mix",
  "stir",
  "bake",
  "cook",
  "heat",
  "combine",
  "preheat",
  "slice",
  "chop",
  "add",
  "whisk",
  "fold",
  "pour",
  "serve",
  "加入",
  "搅拌",
  "烤",
  "煮",
  "炒",
  "切",
  "倒入",
  "混合"
];

const timeHeatHints = [
  "minute",
  "minutes",
  "min",
  "hour",
  "hours",
  "°c",
  "°f",
  "oven",
  "preheat",
  "temperature",
  "火",
  "分钟",
  "小时",
  "烤箱",
  "温度"
];

export function isSectionHeading(line: string) {
  const lower = line.toLowerCase();
  if (/(ingredients|材料|ingrédients)/i.test(lower)) {
    return "ingredients" as const;
  }
  if (/(steps|instructions|方法|做法|步骤|préparation)/i.test(lower)) {
    return "steps" as const;
  }
  if (/(tips|小贴士|conseils)/i.test(lower)) {
    return "tips" as const;
  }
  if (/(time|时间|温度|heat|oven|火候)/i.test(lower)) {
    return "timeHeat" as const;
  }
  return null;
}

export function looksLikeIngredient(line: string): boolean {
  const lower = line.toLowerCase();
  if (/^[-*]/.test(lower)) {
    return true;
  }
  return ingredientUnits.some((unit) => lower.includes(unit));
}

export function looksLikeStep(line: string): boolean {
  const lower = line.toLowerCase();
  if (/^\d+[.)]/.test(lower)) {
    return true;
  }
  return stepVerbs.some((verb) => lower.includes(verb));
}

export function looksLikeTimeHeat(line: string): boolean {
  const lower = line.toLowerCase();
  return timeHeatHints.some((hint) => lower.includes(hint));
}

export function looksLikeTip(line: string): boolean {
  return /(tip|tips|小贴士|建议|conseil|note)/i.test(line);
}
