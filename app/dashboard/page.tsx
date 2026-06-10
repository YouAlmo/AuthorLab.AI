import { DashboardShell } from "@/components/dashboard/dashboard-shell";

export default function DashboardPage() {
  return (
    <main className="container py-12">
      <h1 className="text-4xl font-bold">Dashboard</h1>
      <p className="mt-3 text-muted-foreground">Track usage, saved outputs, subscription status, and Pro API access.</p>
      <div className="mt-8">
        <DashboardShell />
      </div>
    </main>
  );
}
