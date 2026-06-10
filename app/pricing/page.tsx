import { PricingTable } from "@/components/pricing-table";

export default function PricingPage() {
  return (
    <main className="container py-12">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-4xl font-bold">Pricing for every writing workflow</h1>
        <p className="mt-3 text-muted-foreground">
          Transparent limits, ethical refinement features, and upgrade paths for individuals, teams, and API users.
        </p>
      </div>
      <div className="mt-10">
        <PricingTable />
      </div>
    </main>
  );
}
