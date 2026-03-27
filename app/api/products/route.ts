import Stripe from "stripe";
import { NextResponse } from "next/server";

const stripe = new Stripe(process.env.STRIPE_SK!, {
  apiVersion: "2026-03-25.dahlia",
});

export async function GET() {
  try {
    const products = await stripe.products.list({
      limit: 100,
    });

    return NextResponse.json(products);
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 },
    );
  }
}
