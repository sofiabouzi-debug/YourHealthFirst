/**
 * Cuts a long description to a length Google shows in full (about 155 characters).
 * It cuts at the end of a sentence if one fits, otherwise at a word, and adds "…" only when it had to cut mid-sentence.
 */
export function shortenForSearch(text: string, max = 155): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  const sentenceEnd = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("! "), cut.lastIndexOf("? "), cut.lastIndexOf("。"));
  if (sentenceEnd >= 60) return cut.slice(0, sentenceEnd + 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${cut.slice(0, lastSpace > 60 ? lastSpace : max - 1).replace(/[,;:\s]+$/, "")}…`;
}
