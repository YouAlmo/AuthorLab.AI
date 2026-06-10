import { QualityScorePanel } from "@/components/tool/quality-score";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { estimateQuality } from "@/lib/writing";

export default function DetectorPage() {
  const sample = "A quality checker should help writers review clarity, grammar, repetition, and tone before publishing.";
  return (
    <main className="container py-12">
      <h1 className="text-4xl font-bold">AI Detector / Quality Checker</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        Review writing quality signals without making authorship claims. Scores are guidance for human review, not proof.
      </p>
      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
        <Card>
          <CardHeader>
            <CardTitle>Quality analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="rounded-md border bg-muted p-4 text-sm leading-6">{sample}</p>
          </CardContent>
        </Card>
        <QualityScorePanel score={estimateQuality(sample)} />
      </div>
    </main>
  );
}
