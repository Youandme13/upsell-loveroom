import Stripe from "stripe";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import ClearCart from "../components/ClearCart";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export default async function Confirmation({
  searchParams,
}: {
  searchParams: Promise<{
    session_id?: string;
  }>;
}) {
  const params = await searchParams;

  if (!params.session_id) {
    return (
      <main className="min-h-screen bg-pink-50 p-8">
        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-2xl shadow p-6 mt-6 text-center">
            <div className="text-5xl mb-4">
              ⚠️
            </div>

            <h1 className="text-2xl font-bold">
              Commande introuvable
            </h1>

            <Link
              href="/"
              className="block w-full mt-6 bg-pink-600 text-white py-3 rounded-xl"
            >
              Retour à l'accueil
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const session = await stripe.checkout.sessions.retrieve(
    params.session_id
  );

  if (session.payment_status !== "paid") {
    return (
      <main className="min-h-screen bg-pink-50 p-8">
        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-2xl shadow p-6 mt-6 text-center">
            <div className="text-5xl mb-4">
              ⚠️
            </div>

            <h1 className="text-2xl font-bold">
              Paiement non confirmé
            </h1>

            <p className="text-gray-600 mt-4">
              Le paiement n'a pas encore été confirmé.
            </p>

            <Link
              href="/panier"
              className="block w-full mt-6 bg-pink-600 text-white py-3 rounded-xl"
            >
              Retour au panier
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const items = JSON.parse(
    session.metadata?.items || "[]"
  );

  const coffreAchete = items.some(
    (item: { id: string }) =>
      item.id === "coffre-mystere"
  );

  let codeCoffre: string | null = null;

  if (coffreAchete) {
    const { data: coffre } = await supabase
      .from("coffre")
      .select("code")
      .eq("commande_id", session.id)
      .maybeSingle();

    if (coffre) {
      codeCoffre = coffre.code;
    }
  }

  return (
    <main className="min-h-screen bg-pink-50 p-8">

      <ClearCart />

      <div className="max-w-md mx-auto">

        <div className="bg-white rounded-2xl shadow p-6 mt-6">

          <div className="text-center">

            <div className="text-5xl mb-4">
              ✅
            </div>

            <h1 className="text-3xl font-bold">
              Paiement confirmé
            </h1>

            <p className="text-gray-600 mt-4">
              Merci pour votre commande 💕
            </p>

          </div>

          {coffreAchete && codeCoffre && (
            <div className="bg-pink-100 rounded-2xl p-6 mt-6 text-center">

              <div className="text-4xl mb-3">
                🎁
              </div>

              <h2 className="text-xl font-bold text-pink-700">
                Votre Coffre des Tentations
              </h2>

              <p className="text-gray-700 mt-3">
                Votre code d'accès au coffre est :
              </p>

              <div className="bg-white rounded-xl p-4 mt-4">
                <p className="text-4xl font-bold tracking-[0.4em] text-pink-700">
                  {codeCoffre}
                </p>
              </div>

              <p className="text-sm text-gray-600 mt-4">
                Conservez précieusement ce code. Il vous permettra
                d'ouvrir votre coffre.
              </p>

            </div>
          )}

          <div className="bg-pink-50 rounded-xl p-5 mt-6">

            <h2 className="font-bold text-lg text-pink-700">
              Votre commande
            </h2>

            <div className="mt-4 space-y-3">

              {items.map(
                (item: {
                  name: string;
                  price: number;
                  quantity: number;
                }) => (
                  <div
                    key={item.name}
                    className="flex justify-between"
                  >
                    <span>
                      {item.name} × {item.quantity}
                    </span>

                    <span className="font-semibold">
                      {item.price * item.quantity} €
                    </span>
                  </div>
                )
              )}

            </div>

            <div className="border-t mt-4 pt-4 flex justify-between font-bold text-xl">
              <span>Total</span>

              <span>
                {((session.amount_total || 0) / 100).toFixed(2)} €
              </span>
            </div>

          </div>

          <p className="text-gray-600 text-center mt-6">
            Votre commande a bien été enregistrée.
            Profitez pleinement de votre parenthèse à deux. ❤️
          </p>

          <Link
            href="/"
            className="block w-full mt-6 bg-pink-600 text-white py-3 rounded-xl hover:bg-pink-700 transition text-center"
          >
            Retour à l'accueil
          </Link>

        </div>

      </div>
    </main>
  );
}