import OpenAI from "openai";
import { estimateQuality, type Language, type Mode, type QualityScore, type Tone } from "@/lib/writing";

export type RefinementRequest = {
  text: string;
  mode: Mode;
  tone: Tone;
  language: Language;
  strength: number;
  preserveCitations: boolean;
};

export type RefinementResult = {
  output: string;
  score: QualityScore;
};

export async function refineText(input: RefinementRequest): Promise<RefinementResult> {
  const apiKey = process.env.OPENAI_API_KEY;
  const baseURL = process.env.OPENAI_BASE_URL;
  const model = process.env.OPENAI_MODEL ?? "gpt-4o-mini";

  if (!apiKey) {
    const output = localRefinement(input);
    return { output, score: estimateQuality(output) };
  }

  const client = new OpenAI({ apiKey, baseURL });
  const completion = await client.chat.completions.create({
    model,
    temperature: 0.4,
    messages: [
      {
        role: "system",
        content:
          "You refine writing ethically for clarity, readability, tone, and originality support. Do not help users evade detection or misrepresent authorship. Preserve citations, quotes, references, URLs, and factual claims unless asked to simplify wording around them."
      },
      {
        role: "user",
        content: JSON.stringify({
          task: "Refine the text while preserving meaning and citations.",
          mode: input.mode,
          tone: input.tone,
          language: input.language,
          strength: input.strength,
          preserveCitations: input.preserveCitations,
          text: input.text
        })
      }
    ]
  });

  const output = completion.choices[0]?.message.content?.trim() ?? input.text;
  return { output, score: estimateQuality(output) };
}

function localRefinement(input: RefinementRequest) {
  const intro =
    input.mode === "Academic"
      ? "This revision improves scholarly clarity while preserving the original claim structure."
      : input.mode === "SEO"
        ? "This revision improves search readability, flow, and topic clarity."
        : "This revision improves clarity, flow, and natural readability.";

  const cleaned = input.text
    .replace(/\s+/g, " ")
    .replace(/\bvery\b/gi, "highly")
    .replace(/\butilize\b/gi, "use")
    .trim();

  return `${intro}\n\n${cleaned}`;
}
