import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { plans } from "@/lib/plans";
import { cn } from "@/lib/utils";

export function PricingTable({ preview = false }: { preview?: boolean }) {
  const visiblePlans = preview ? plans.slice(0, 3) : plans;

  return (
    <div className="grid gap-4 lg:grid-cols-4">
      {visiblePlans.map((plan) => (
        <Card key={plan.id} className={cn("relative", plan.popular && "border-primary shadow-soft")}>
          {plan.popular ? (
            <div className="absolute right-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
              Popular
            </div>
          ) : null}
          <CardHeader>
            <CardTitle>{plan.name}</CardTitle>
            <div className="mt-4 flex items-end gap-1">
              <span className="text-4xl font-bold">{plan.price}</span>
              <span className="pb-1 text-sm text-muted-foreground">/{plan.cadence}</span>
            </div>
            <p className="text-sm text-muted-foreground">
              {plan.refinementsPerDay} refinements/day · {plan.wordsPerInput.toLocaleString()} words/input
            </p>
          </CardHeader>
          <CardContent className="grid gap-5">
            <div className="grid gap-3">
              {plan.features.map((feature) => (
                <div key={feature} className="flex items-center gap-2 text-sm">
                  <Check className="h-4 w-4 text-secondary" />
                  {feature}
                </div>
              ))}
            </div>
            <Button asChild variant={plan.popular ? "default" : "outline"}>
              <Link href={plan.id === "free" ? "/register" : `/api/stripe/checkout?plan=${plan.id}`}>{plan.cta}</Link>
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
