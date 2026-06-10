import { CreditCard, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AccountPage() {
  return (
    <main className="container py-12">
      <h1 className="text-4xl font-bold">Account & Billing</h1>
      <p className="mt-3 text-muted-foreground">Manage profile settings, subscription status, invoices, and workspace access.</p>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><CreditCard className="h-5 w-5" /> Subscription</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="rounded-md border bg-muted p-4 text-sm">Current plan: Free</div>
            <Button>Open billing portal</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><ShieldCheck className="h-5 w-5" /> Privacy controls</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-6 text-muted-foreground">
              Database policies scope documents to their owners. Configure retention windows and export/delete workflows before launch.
            </p>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
