import { Card, CardContent } from "@/components/ui/card";

export function PolicyPage({ title, paragraphs }: { title: string; paragraphs: string[] }) {
  return (
    <main className="container py-12">
      <h1 className="text-4xl font-bold">{title}</h1>
      <Card className="mt-8">
        <CardContent className="grid gap-4 p-6">
          {paragraphs.map((paragraph) => (
            <p key={paragraph} className="leading-7 text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </CardContent>
      </Card>
    </main>
  );
}
