import Stripe from "stripe";
import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function GET() {
  try {
    const sessions = await stripe.checkout.sessions.list({
      limit: 50,
    });

    const commandes = [];

    for (const session of sessions.data) {
      if (session.payment_status !== "paid") {
        continue;
      }

      const produits = JSON.parse(session.metadata?.items || "[]");

      const { data: coffres } = await supabase
        .from("coffre")
        .select("code, status, commande_id")
        .eq("commande_id", session.id)
        .limit(1);

      const coffre = coffres?.[0] || null;

      commandes.push({
        id: session.id,
        date: new Date(session.created * 1000).toLocaleString("fr-FR"),
        email:
          session.customer_details?.email || "Non renseigné",
        montant: (session.amount_total || 0) / 100,
        produits,
        coffre: coffre
          ? {
              code: coffre.code,
              status: coffre.status,
            }
          : null,
      });
    }

    return NextResponse.json(commandes);
  } catch (error) {
    console.error("Erreur récupération commandes :", error);

    return NextResponse.json(
      { error: "Impossible de récupérer les commandes." },
      { status: 500 }
    );
  }
}