import Stripe from "stripe";
import { NextResponse } from "next/server";
import { allProducts } from "../../data/products";
import { supabase } from "@/lib/supabase";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(request: Request) {
  try {
    const { items } = await request.json();

    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: "Le panier est vide." },
        { status: 400 }
      );
    }
    const coffreAchete = items.some(
  (item: { id: string }) => item.id === "coffre-mystere"
);

if (coffreAchete) {
  const { data: coffreDisponible, error: coffreError } =
    await supabase
      .from("coffre")
      .select("id")
      .eq("available", true)
      .limit(1)
      .maybeSingle();

  if (coffreError) {
    console.error("Erreur vérification coffre :", coffreError);

    return NextResponse.json(
      { error: "Impossible de vérifier la disponibilité du coffre." },
      { status: 500 }
    );
  }

  if (!coffreDisponible) {
    return NextResponse.json(
      {
        error:
          "Le Coffre des Tentations n'est actuellement plus disponible.",
      },
      { status: 400 }
    );
  }
}

    const lineItems = items.map(
      (item: {
        id: string;
        quantity: number;
      }) => {
        const product = allProducts.find(
          (product) => product.id === item.id
        );

        if (!product) {
          throw new Error(`Produit inconnu : ${item.id}`);
        }

        return {
          price_data: {
            currency: "eur",
            product_data: {
              name: product.name,
            },
            unit_amount: product.price * 100,
          },
          quantity: item.quantity,
        };
      }
    );

    const host = request.headers.get("x-forwarded-host");
    const protocol =
      request.headers.get("x-forwarded-proto") || "https";

    const origin = host
      ? `${protocol}://${host}`
      : request.headers.get("origin");

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: lineItems,
      success_url: `${origin}/confirmation?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/panier`,
      metadata: {
        items: JSON.stringify(
          items.map(
            (item: {
              id: string;
              quantity: number;
            }) => {
              const product = allProducts.find(
                (product) => product.id === item.id
              );

              return {
                id: product?.id,
                name: product?.name,
                price: product?.price,
                quantity: item.quantity,
              };
            }
          )
        ),
      },
    });

    return NextResponse.json({
      url: session.url,
    });
  } catch (error) {
    console.error("Erreur Stripe :", error);

    return NextResponse.json(
      { error: "Impossible de créer le paiement." },
      { status: 500 }
    );
  }
}