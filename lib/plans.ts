export type PlanId = "free" | "starter" | "plus" | "pro";

export type Plan = {
  id: PlanId;
  name: string;
  price: string;
  cadence: string;
  refinementsPerDay: number;
  wordsPerInput: number;
  features: readonly string[];
  cta: string;
  priceEnv?: string;
  popular?: boolean;
};

export const plans: readonly Plan[] = [
  {
    id: "free",
    name: "Free",
    price: "$0",
    cadence: "forever",
    refinementsPerDay: 10,
    wordsPerInput: 1000,
    features: ["Basic refinement modes", "Quality score preview", "Private workspace"],
    cta: "Start free"
  },
  {
    id: "starter",
    name: "Starter",
    price: "$19",
    cadence: "month",
    refinementsPerDay: 50,
    wordsPerInput: 5000,
    features: ["All tone controls", "Citation-preserving mode", "Saved history"],
    cta: "Choose Starter",
    priceEnv: "STRIPE_STARTER_PRICE_ID"
  },
  {
    id: "plus",
    name: "Plus",
    price: "$49",
    cadence: "month",
    refinementsPerDay: 150,
    wordsPerInput: 10000,
    features: ["Priority speed", "History export", "Advanced quality scoring"],
    cta: "Choose Plus",
    priceEnv: "STRIPE_PLUS_PRICE_ID",
    popular: true
  },
  {
    id: "pro",
    name: "Pro",
    price: "$99",
    cadence: "month",
    refinementsPerDay: 350,
    wordsPerInput: 25000,
    features: ["API access", "Team workspace", "Bulk processing"],
    cta: "Choose Pro",
    priceEnv: "STRIPE_PRO_PRICE_ID"
  }
];

export function getPlan(planId?: string | null) {
  return plans.find((plan) => plan.id === planId) ?? plans[0];
}
