export function validateNoNewNumbers(sourceText: string, aiText: string): boolean {
  const sourceNumbers = sourceText.match(/-?\d+(?:\.\d+)?/g) ?? [];
  const aiNumbers = aiText.match(/-?\d+(?:\.\d+)?/g) ?? [];

  if (aiNumbers.length === 0) {
    return true;
  }

  const sourceSet = new Set(sourceNumbers);
  const aiSet = new Set(aiNumbers);
  const newNumbers = Array.from(aiSet).filter((num) => !sourceSet.has(num));

  if (newNumbers.length === 0) {
    return true;
  }

  const hasOriginalNumber = Array.from(aiSet).some((num) => sourceSet.has(num));
  return hasOriginalNumber;
}
