
export interface DetectionResult {
  blocked: boolean;
  matchedKeywords: string[];
}

function normalizeText(text: string): string {
  return text
    .normalize("NFKC")
    .toLocaleLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function containsPhrase(text: string, phrase: string): boolean {
  const escaped = phrase.replace(
    /[.*+?^${}()|[\]\\]/g,
    "\\$&"
  );

  const pattern = new RegExp(
    `(^|[^\\p{L}\\p{N}])${escaped}($|[^\\p{L}\\p{N}])`,
    "u"
  );

  return pattern.test(text);
}

export function detectSpoilers(
  content: string,
  keywords: string[]
): DetectionResult {
  const normalizedContent = normalizeText(content);

  const matchedKeywords = keywords.filter((keyword) => {
    const normalizedKeyword = normalizeText(keyword);

    if (!normalizedKeyword) return false;

    return containsPhrase(normalizedContent, normalizedKeyword);
  });

  return {
    blocked: matchedKeywords.length > 0,
    matchedKeywords
  };
}
