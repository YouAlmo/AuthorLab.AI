import { RefinementTool } from "@/components/tool/refinement-tool";

export default function ToolPage() {
  return (
    <main className="page-shell">
      <section className="container py-12 text-white">
        <h1 className="text-4xl font-bold">AI Humanizer Tool</h1>
        <p className="mt-3 max-w-2xl text-slate-300">
          Refine AI-assisted or rough text for clarity, tone, readability, and responsible originality support.
        </p>
      </section>
      <section className="container pb-16">
        <RefinementTool />
      </section>
    </main>
  );
}
