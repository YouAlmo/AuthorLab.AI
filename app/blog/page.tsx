import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { blogPosts } from "@/lib/demo-data";

export default function BlogPage() {
  return (
    <main className="container py-12">
      <h1 className="text-4xl font-bold">Blog & Resources</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        Practical guidance for ethical AI-assisted writing, editorial review, and quality measurement.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {blogPosts.map((post) => (
          <Card key={post.slug}>
            <CardHeader>
              <div className="text-sm text-muted-foreground">{post.date}</div>
              <CardTitle className="leading-tight">{post.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-6 text-muted-foreground">{post.excerpt}</p>
              <Link href="/blog" className="mt-4 inline-flex text-sm font-semibold text-primary">
                Read guide
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </main>
  );
}
