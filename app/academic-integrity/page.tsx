import { PolicyPage } from "@/components/policy-page";

export default function AcademicIntegrityPage() {
  return (
    <PolicyPage
      title="Academic Integrity Policy"
      paragraphs={[
        "AuthorLab must not be used to misrepresent authorship, evade review systems, fabricate sources, or violate academic rules.",
        "Academic users should preserve citations and references, verify every quoted or paraphrased claim, and follow institutional AI-use policies.",
        "The tool supports clarity, tone, and readability improvements. The final submission must reflect the user's own understanding and permitted assistance."
      ]}
    />
  );
}
