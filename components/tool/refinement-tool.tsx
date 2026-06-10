"use client";

import { useMemo, useState } from "react";
import { Copy, Download, Loader2, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/toast";
import { QualityScorePanel } from "@/components/tool/quality-score";
import { countWords } from "@/lib/utils";
import { estimateQuality, languages, modes, tones, type Language, type Mode, type QualityScore, type Tone } from "@/lib/writing";

const sample =
  "Artificial intelligence tools can support early drafting, but the final work should still reflect the writer's own understanding, review, and responsibility. Clear revision helps readers follow the argument without changing the evidence or citations.";

export function RefinementTool({ compact = false }: { compact?: boolean }) {
  const [input, setInput] = useState(sample);
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<Mode>("Standard");
  const [tone, setTone] = useState<Tone>("Natural");
  const [language, setLanguage] = useState<Language>("English");
  const [strength, setStrength] = useState(2);
  const [loading, setLoading] = useState(false);
  const [score, setScore] = useState<QualityScore>(estimateQuality(sample));
  const { toast } = useToast();
  const words = useMemo(() => countWords(input), [input]);

  async function refine() {
    setLoading(true);
    try {
      const response = await fetch("/api/refine", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: input,
          mode,
          tone,
          language,
          strength,
          preserveCitations: mode === "Preserve citations"
        })
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error ?? "Refinement failed");
      }
      setOutput(data.output);
      setScore(data.score);
      toast("Text refined. Please review citations and factual claims.");
    } catch (error) {
      toast(error instanceof Error ? error.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  async function copyOutput() {
    await navigator.clipboard.writeText(output);
    toast("Copied refined text");
  }

  function downloadOutput() {
    const blob = new Blob([output], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "authorlab-refined-text.txt";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="rounded-lg border bg-card/95 p-4 shadow-soft">
      <div className="grid gap-4 lg:grid-cols-[1fr_1fr_280px]">
        <div className="grid gap-3">
          <div className="flex min-h-10 items-center justify-between">
            <label className="text-sm font-semibold">Input text</label>
            <span className="text-xs text-muted-foreground">{words} words</span>
          </div>
          <Textarea value={input} onChange={(event) => setInput(event.target.value)} className={compact ? "min-h-[220px]" : "min-h-[340px]"} />
        </div>
        <div className="grid gap-3">
          <div className="flex min-h-10 items-center justify-between">
            <label className="text-sm font-semibold">Refined output</label>
            <div className="flex gap-1">
              <Button variant="ghost" size="icon" aria-label="Copy output" onClick={copyOutput} disabled={!output}>
                <Copy className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" aria-label="Download output" onClick={downloadOutput} disabled={!output}>
                <Download className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <Textarea
            readOnly
            value={output}
            placeholder="Your refined text will appear here."
            className={compact ? "min-h-[220px]" : "min-h-[340px]"}
          />
        </div>
        <aside className="grid content-start gap-4">
          <Control label="Mode">
            <Select value={mode} onValueChange={(value) => setMode(value as Mode)} items={modes} label="Mode" />
          </Control>
          <Control label="Tone">
            <Select value={tone} onValueChange={(value) => setTone(value as Tone)} items={tones} label="Tone" />
          </Control>
          <Control label="Language">
            <Select value={language} onValueChange={(value) => setLanguage(value as Language)} items={languages} label="Language" />
          </Control>
          <Control label={strength === 1 ? "Light refinement" : strength === 2 ? "Balanced" : "Strong rewrite"}>
            <Slider value={strength} onChange={setStrength} />
          </Control>
          <Button size="lg" onClick={refine} disabled={loading || !input.trim()}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            Refine Text
          </Button>
          <QualityScorePanel score={score} />
          <p className="text-xs leading-5 text-muted-foreground">
            Verify citations, references, and institutional requirements before submitting or publishing.
          </p>
        </aside>
      </div>
    </motion.div>
  );
}

function Control({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-2">
      <label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</label>
      {children}
    </div>
  );
}
