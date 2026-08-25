import Stripe from "stripe";
import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { Resend } from "resend";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const body = await request.text();
    const signature = request.headers.get("stripe-signature");

    if (!signature) {
      return new Response("Signature Stripe manquante", {
        status: 400,
      });
    }

    const event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );

    console.log("Webhook Stripe reçu :", event.type);

    if (event.type === "checkout.session.completed") {
      const session = event.data.object;

      console.log("Paiement confirmé :", session.id);

      const items = JSON.parse(
        session.metadata?.items || "[]"
      );

      for (const item of items) {
        /*
         * 🎁 COFFRE MYSTÈRE
         */
        if (item.id === "coffre-mystere") {
          console.log("Coffre mystère acheté.");

          const { data: coffre, error: coffreError } =
            await supabase
              .from("coffre")
              .select("*")
              .eq("available", true)
              .limit(1)
              .maybeSingle();

          if (coffreError) {
            console.error(
              "Erreur recherche coffre :",
              coffreError
            );

            continue;
          }

          if (!coffre) {
            console.error(
              "Aucun coffre disponible pour cette commande."
            );

            continue;
          }

          const { error: updateCoffreError } =
            await supabase
              .from("coffre")
              .update({
                available: false,
                status: "vendu",
                commande_id: session.id,
              })
              .eq("id", coffre.id)
              .eq("available", true);

          if (updateCoffreError) {
            console.error(
              "Erreur attribution coffre :",
              updateCoffreError
            );

            continue;
          }

console.log(
  "🎁 Coffre attribué :",
  coffre.id,
  "Code :",
  coffre.code
);

const emailClient = session.customer_details?.email;
console.log("📧 Adresse e-mail client :", emailClient);

if (emailClient && coffre.code) {
  try {
    const { data: emailData, error: emailError } =
  await resend.emails.send({
      from: "Coffre des Tentations <coffre@youandmeloveroom.fr>",
      to: emailClient,
      subject: "🔐 Votre code pour le Coffre des Tentations",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
          <h1 style="color: #be185d;">
            🎁 Votre Coffre des Tentations
          </h1>

          <p>
            Merci pour votre commande 💕
          </p>

          <p>
            Voici votre code d'accès au coffre :
          </p>

          <div style="background: #fce7f3; padding: 20px; text-align: center; border-radius: 12px;">
            <div style="font-size: 36px; font-weight: bold; letter-spacing: 8px; color: #be185d;">
              ${coffre.code}
            </div>
          </div>

          <p style="margin-top: 20px;">
            Conservez précieusement ce code. Il vous permettra
            d'ouvrir votre coffre.
          </p>

          <p>
            Profitez pleinement de votre parenthèse à deux ❤️
          </p>
        </div>
      `,
    });
if (emailError) {
  console.error("Erreur Resend :", emailError);
} else {
  console.log("E-mail Resend envoyé :", emailData);
}

    console.log(
      "📧 Code du coffre envoyé à :",
      emailClient
    );
  } catch (emailError) {
    console.error(
      "Erreur envoi e-mail coffre :",
      emailError
    );
  }
}

continue;
        }

        /*
         * ⏰ DÉPART TARDIF
         *
         * Aucun stock à diminuer.
         */
        if (
          item.id === "depart-1h" ||
          item.id === "depart-2h"
        ) {
          console.log(
            "Départ tardif acheté :",
            item.id
          );

          continue;
        }

        /*
         * 🥤 BOISSONS / JUS
         *
         * Tous les autres produits du panier
         * correspondent actuellement au stock Supabase.
         */
        console.log(
          "Stock à diminuer :",
          item.id,
          "quantité :",
          item.quantity
        );

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_APP_URL}/api/stock/update`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              product_id: item.id,
              quantity: item.quantity,
            }),
          }
        );

        if (!response.ok) {
          console.error(
            "Erreur mise à jour stock :",
            await response.text()
          );
        }
      }
    }

    return new Response("OK", {
      status: 200,
    });
  } catch (error) {
    console.error("Erreur webhook :", error);

    return new Response("Webhook invalide", {
      status: 400,
    });
  }
}