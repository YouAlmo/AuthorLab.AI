import { qualityAverage, type QualityScore } from "@/lib/writing";

const labels: [keyof QualityScore, string][] = [
  ["readability", "Readability"],
  ["naturalness", "Naturalness"],
  ["repetition", "Repetition"],
  ["grammar", "Grammar"],
  ["clarity", "Clarity"],
  ["toneConsistency", "Tone consistency"]
];

export function QualityScorePanel({ score }: { score: QualityScore }) {
  return (
    <div className="rounded-lg border bg-card p-4">
      <div className="flex items-end justify-between">
        <div>
          <div className="text-sm text-muted-foreground">AI quality score</div>
          <div className="text-3xl font-bold">{qualityAverage(score)}</div>
        </div>
        <div className="text-sm font-medium text-secondary">Review recommended</div>
      </div>
      <div className="mt-4 grid gap-3">
        {labels.map(([key, label]) => (
          <div key={key}>
            <div className="mb-1 flex justify-between text-xs text-muted-foreground">
              <span>{label}</span>
              <span>{score[key]}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-muted">
              <div className="h-full rounded-full bg-primary" style={{ width: `${score[key]}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
