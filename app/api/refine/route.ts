import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimit } from "@/lib/rate-limit";
import { refineText } from "@/lib/openai";
import { getPlan } from "@/lib/plans";
import { countWords } from "@/lib/utils";
import { languages, modes, tones } from "@/lib/writing";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const refineSchema = z.object({
  text: z.string().min(1).max(120_000),
  mode: z.enum(modes),
  tone: z.enum(tones),
  language: z.enum(languages),
  strength: z.number().min(1).max(3),
  preserveCitations: z.boolean().default(false)
});

export async function POST(request: NextRequest) {
  const ip = request.ip ?? request.headers.get("x-forwarded-for") ?? "anonymous";
  const rate = checkRateLimit(ip, 30, 60_000);
  if (!rate.allowed) {
    return NextResponse.json({ error: "Rate limit reached. Please wait and try again." }, { status: 429 });
  }

  const parsed = refineSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid refinement request." }, { status: 400 });
  }

  const supabase = createSupabaseServerClient();
  const { data: auth } = supabase ? await supabase.auth.getUser() : { data: { user: null } };
  const plan = getPlan(auth.user ? "free" : "free");
  const words = countWords(parsed.data.text);

  if (words > plan.wordsPerInput) {
    return NextResponse.json({ error: `This plan supports up to ${plan.wordsPerInput.toLocaleString()} words per input.` }, { status: 402 });
  }

  const result = await refineText(parsed.data);

  if (supabase && auth.user) {
    await supabase.from("documents").insert({
      user_id: auth.user.id,
      title: parsed.data.text.slice(0, 80),
      input_text: parsed.data.text,
      output_text: result.output,
      mode: parsed.data.mode,
      tone: parsed.data.tone,
      language: parsed.data.language,
      quality_score: result.score
    });
  }

  return NextResponse.json(result);
}
