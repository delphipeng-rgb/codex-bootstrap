export function normalizeText(rawText: string): string {
  return rawText.replace(/\r\n/g, "\n").replace(/\t/g, " ").trim();
}
