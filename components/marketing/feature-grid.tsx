import { BookOpen, CheckCircle2, FileSearch, Globe2, GraduationCap, Languages, PenLine, SlidersHorizontal } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  ["Human-like rewriting", PenLine, "Improve flow and sentence rhythm while preserving meaning."],
  ["Academic tone support", GraduationCap, "Refine scholarly drafts with citation-aware wording."],
  ["SEO-friendly refinement", FileSearch, "Clarify topical structure without keyword stuffing."],
  ["Multilingual support", Languages, "Work across English, Arabic, Indonesian, Spanish, French, and German."],
  ["AI quality score", CheckCircle2, "Review readability, clarity, repetition, grammar, and tone consistency."],
  ["Originality guidance", BookOpen, "Get safer revision guidance without misrepresenting authorship."],
  ["Tone modes", SlidersHorizontal, "Tune formal, natural, persuasive, friendly, or expert voice."],
  ["Citation preservation", Globe2, "Keep references, links, and quoted material intact during refinement."]
] as const;

export function FeatureGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {features.map(([title, Icon, text]) => (
        <Card key={title} className="bg-card/85">
          <CardHeader>
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
              <Icon className="h-5 w-5" />
            </div>
            <CardTitle className="text-base">{title}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-6 text-muted-foreground">{text}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
