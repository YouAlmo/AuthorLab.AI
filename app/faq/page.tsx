import { Card, CardContent } from "@/components/ui/card";

const faqs = [
  ["Is this a detector-bypass tool?", "No. AuthorLab is positioned for readability, clarity, tone, and responsible originality support."],
  ["Does it preserve citations?", "Use Preserve citations mode for academic drafts. Always verify references, quotes, and institutional requirements."],
  ["Are quality scores proof of authorship?", "No. Scores are editorial signals for review, not evidence that a human or AI wrote the text."],
  ["What happens on the free plan?", "Free users receive 10 refinements per day with a 1,000 word input limit and basic modes."],
  ["Can teams use API access?", "The Pro plan includes an API access section and database schema support for team workspaces."]
];

export default function FaqPage() {
  return (
    <main className="container py-12">
      <h1 className="text-4xl font-bold">FAQ</h1>
      <div className="mt-8 grid gap-4">
        {faqs.map(([question, answer]) => (
          <Card key={question}>
            <CardContent className="p-5">
              <h2 className="font-semibold">{question}</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{answer}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </main>
  );
}
