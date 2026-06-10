import { Activity, CreditCard, FileText, KeyRound, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { recentDocuments } from "@/lib/demo-data";

export function DashboardShell() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <div className="grid gap-6">
        <div className="grid gap-4 md:grid-cols-3">
          <Metric icon={Activity} label="Daily usage" value="6 / 10" />
          <Metric icon={Zap} label="Avg. quality score" value="91" />
          <Metric icon={CreditCard} label="Subscription" value="Free" />
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Recent documents</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3">
            {recentDocuments.map((doc) => (
              <div key={doc.title} className="flex items-center justify-between rounded-md border p-3">
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-primary" />
                  <div>
                    <div className="font-medium">{doc.title}</div>
                    <div className="text-xs text-muted-foreground">{doc.mode} · {doc.date}</div>
                  </div>
                </div>
                <div className="text-sm font-semibold">{doc.score}</div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
      <aside className="grid content-start gap-4">
        <Card className="border-primary/40">
          <CardHeader>
            <CardTitle>Upgrade for higher limits</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            <p className="text-sm leading-6 text-muted-foreground">
              Unlock all tone controls, longer inputs, saved history, exports, and API access.
            </p>
            <Button asChild>
              <a href="/pricing">Upgrade plan</a>
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><KeyRound className="h-5 w-5" /> API key</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border bg-muted p-3 text-sm text-muted-foreground">Available on Pro</div>
          </CardContent>
        </Card>
      </aside>
    </div>
  );
}

function Metric({ icon: Icon, label, value }: { icon: typeof Activity; label: string; value: string }) {
  return (
    <Card>
      <CardContent className="flex items-center gap-4 p-5">
        <div className="flex h-11 w-11 items-center justify-center rounded-md bg-primary/10 text-primary">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <div className="text-sm text-muted-foreground">{label}</div>
          <div className="text-2xl font-bold">{value}</div>
        </div>
      </CardContent>
    </Card>
  );
}
