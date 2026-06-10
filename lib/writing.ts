export const modes = [
  "Standard",
  "Academic",
  "Professional",
  "SEO",
  "Casual",
  "Shorten",
  "Expand",
  "Simplify",
  "Preserve citations"
] as const;

export const tones = ["Formal", "Natural", "Persuasive", "Friendly", "Expert"] as const;
export const languages = ["English", "Arabic", "Indonesian", "Spanish", "French", "German"] as const;

export type Mode = (typeof modes)[number];
export type Tone = (typeof tones)[number];
export type Language = (typeof languages)[number];

export type QualityScore = {
  readability: number;
  naturalness: number;
  repetition: number;
  grammar: number;
  clarity: number;
  toneConsistency: number;
};

export function qualityAverage(score: QualityScore) {
  const values = Object.values(score);
  return Math.round(values.reduce((total, value) => total + value, 0) / values.length);
}

export function estimateQuality(text: string): QualityScore {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const sentences = text.split(/[.!?]+/).filter((part) => part.trim().length > 0);
  const unique = new Set(words.map((word) => word.toLowerCase().replace(/[^a-z0-9]/gi, ""))).size;
  const avgSentence = words.length / Math.max(sentences.length, 1);
  const diversity = words.length ? unique / words.length : 0;

  return {
    readability: clampScore(96 - Math.abs(avgSentence - 18) * 2),
    naturalness: clampScore(68 + diversity * 28),
    repetition: clampScore(48 + diversity * 48),
    grammar: clampScore(text.match(/\b(is|are|was|were|have|has)\b/gi) ? 88 : 78),
    clarity: clampScore(92 - Math.max(avgSentence - 24, 0) * 2),
    toneConsistency: clampScore(82 + Math.min(sentences.length, 8))
  };
}

function clampScore(value: number) {
  return Math.max(35, Math.min(99, Math.round(value)));
}
