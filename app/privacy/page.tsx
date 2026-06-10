import { PolicyPage } from "@/components/policy-page";

export default function PrivacyPage() {
  return (
    <PolicyPage
      title="Privacy Policy"
      paragraphs={[
        "AuthorLab is designed to store user documents and refinement history only for authenticated users who choose to save work.",
        "Production deployments should configure Supabase row-level security, retention controls, audit logs, and deletion/export workflows.",
        "Payment data is handled by Stripe. Application servers should store subscription metadata, not full payment card details."
      ]}
    />
  );
}
