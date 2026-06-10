import Link from "next/link";
import { ArrowRight, CheckCircle2, Lock, Timer, Languages, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FeatureGrid } from "@/components/marketing/feature-grid";
import { SectionHeading } from "@/components/marketing/section-heading";
import { PricingTable } from "@/components/pricing-table";
import { RefinementTool } from "@/components/tool/refinement-tool";

const trust = [
  ["Fast", Timer],
  ["Private by design", Lock],
  ["Multilingual", Languages],
  ["Tone-preserving", ShieldCheck]
] as const;

export default function LandingPage() {
  return (
    <main className="page-shell">
      <section className="container py-14 text-white md:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-4 inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-slate-200">
            Ethical AI writing refinement for serious teams, students, and creators
          </div>
          <h1 className="text-balance text-4xl font-bold tracking-tight md:text-6xl">
            Write Naturally. Refine AI Text with Confidence.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-300">
            Improve clarity, tone, flow, and human readability while preserving meaning, citations, and your responsibility as the author.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg">
              <Link href="/tool">Open writing tool <ArrowRight className="h-4 w-4" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white/20 bg-white/10 text-white hover:bg-white/15">
              <Link href="/academic-integrity">Academic policy</Link>
            </Button>
          </div>
        </div>
        <div className="mt-12">
          <RefinementTool compact />
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {trust.map(([label, Icon]) => (
            <div key={label} className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/8 px-4 py-3">
              <Icon className="h-5 w-5 text-cyan-300" />
              <span className="text-sm font-medium">{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="container py-16">
        <SectionHeading
          eyebrow="Capabilities"
          title="Built for refinement, review, and responsible authorship"
          text="AuthorLab focuses on quality improvement, not misrepresentation. Every workflow keeps review and attribution at the center."
        />
        <div className="mt-10">
          <FeatureGrid />
        </div>
      </section>

      <section className="border-y bg-muted/45 py-16">
        <div className="container grid gap-8 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Before and after" title="Keep the idea. Improve the reading experience." />
          </div>
          <div className="grid gap-4">
            <Card>
              <CardContent className="p-5">
                <div className="text-sm font-semibold text-muted-foreground">Before</div>
                <p className="mt-2 text-sm leading-6">
                  The draft is containing useful points but the sentence structure is repetitive and it may not clearly communicate the relation between the evidence and conclusion.
                </p>
              </CardContent>
            </Card>
            <Card className="border-primary/50">
              <CardContent className="p-5">
                <div className="text-sm font-semibold text-primary">After</div>
                <p className="mt-2 text-sm leading-6">
                  The draft includes useful points, but stronger sentence structure would clarify how the evidence supports the conclusion.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="container py-16">
        <SectionHeading eyebrow="Workflow" title="Paste text, choose mode, refine, then review the score" />
        <div className="mt-10 grid gap-4 md:grid-cols-4">
          {["Paste text", "Choose mode", "Refine", "Review score"].map((step, index) => (
            <Card key={step}>
              <CardContent className="p-5">
                <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground">{index + 1}</div>
                <div className="font-semibold">{step}</div>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {index === 0 && "Start with any draft that needs clearer wording or tone."}
                  {index === 1 && "Select academic, professional, SEO, casual, simplify, expand, or citation-preserving workflows."}
                  {index === 2 && "Generate a cleaner version with loading states, usage checks, and error handling."}
                  {index === 3 && "Evaluate readability, naturalness, grammar, clarity, repetition, and tone consistency."}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="container py-16">
        <SectionHeading eyebrow="Pricing" title="Start free, upgrade when your workflow grows" />
        <div className="mt-10">
          <PricingTable preview />
        </div>
      </section>

      <section className="container py-16">
        <div className="rounded-lg bg-slate-950 p-8 text-center text-white md:p-12">
          <CheckCircle2 className="mx-auto h-10 w-10 text-secondary" />
          <h2 className="mt-4 text-3xl font-bold">Refine your next draft with more confidence.</h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-300">
            Use AI assistance responsibly, preserve citations, and keep the final judgment in human hands.
          </p>
          <Button asChild size="lg" className="mt-6">
            <Link href="/register">Create free account</Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
