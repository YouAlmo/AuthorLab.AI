import { NextRequest, NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import { plans } from "@/lib/plans";

export async function GET(request: NextRequest) {
  const planId = request.nextUrl.searchParams.get("plan");
  const plan = plans.find((item) => item.id === planId);
  const stripe = getStripe();

  if (!plan || plan.id === "free") {
    return NextResponse.redirect(new URL("/pricing", request.url));
  }

  if (!stripe || !plan.priceEnv || !process.env[plan.priceEnv]) {
    return NextResponse.json({ error: "Stripe is not configured for this plan yet." }, { status: 503 });
  }

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    line_items: [{ price: process.env[plan.priceEnv], quantity: 1 }],
    success_url: `${request.nextUrl.origin}/dashboard?checkout=success`,
    cancel_url: `${request.nextUrl.origin}/pricing?checkout=cancelled`,
    metadata: { plan: plan.id }
  });

  return NextResponse.redirect(session.url ?? new URL("/pricing", request.url));
}
