import { PolicyPage } from "@/components/policy-page";

export default function TermsPage() {
  return (
    <PolicyPage
      title="Terms of Service"
      paragraphs={[
        "AuthorLab provides AI-assisted writing refinement tools for lawful, ethical, and responsible use.",
        "Users remain responsible for reviewing outputs, verifying factual claims, preserving attribution, and complying with applicable rules.",
        "Service limits, subscription access, and API usage may vary by plan and are subject to abuse prevention controls."
      ]}
    />
  );
}
