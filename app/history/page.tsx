import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { recentDocuments } from "@/lib/demo-data";

export default function HistoryPage() {
  return (
    <main className="container py-12">
      <h1 className="text-4xl font-bold">Usage History</h1>
      <p className="mt-3 text-muted-foreground">Saved refinements, quality scores, and exports for logged-in users.</p>
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Saved outputs</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3">
          {recentDocuments.map((doc) => (
            <div key={doc.title} className="grid gap-2 rounded-md border p-4 md:grid-cols-[1fr_auto_auto] md:items-center">
              <div>
                <div className="font-semibold">{doc.title}</div>
                <div className="text-sm text-muted-foreground">{doc.mode}</div>
              </div>
              <div className="text-sm">Score {doc.score}</div>
              <div className="text-sm text-muted-foreground">{doc.date}</div>
            </div>
          ))}
        </CardContent>
      </Card>
    </main>
  );
}
