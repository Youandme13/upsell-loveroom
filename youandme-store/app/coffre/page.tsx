"use client";

import Link from "next/link";
import { useCart } from "../components/CartProvider";
import { useEffect, useState } from "react";

export default function Coffre() {
  const { addToCart, items } = useCart();

  const [ajouté, setAjouté] = useState(false);
  const [disponible, setDisponible] = useState<boolean | null>(null);
  const [chargement, setChargement] = useState(true);

  const coffreDejaDansPanier = items.some(
    (item) => item.id === "coffre-mystere"
  );

  useEffect(() => {
    async function verifierDisponibilite() {
      try {
        const response = await fetch("/api/coffre-disponibilite");

        if (!response.ok) {
          setDisponible(false);
          return;
        }

        const data = await response.json();
        setDisponible(data.disponible);
      } catch {
        setDisponible(false);
      } finally {
        setChargement(false);
      }
    }

    verifierDisponibilite();
  }, []);

  function ajouterAuPanier() {
    if (!disponible || coffreDejaDansPanier) {
      return;
    }

    addToCart({
      id: "coffre-mystere",
      name: "Coffre mystère",
      price: 49,
      category: "coffre",
    });

    setAjouté(true);
  }

  return (
    <main className="min-h-screen bg-pink-50 p-8">
      <div className="max-w-md mx-auto">
        <Link
          href="/"
          className="text-pink-600 hover:text-pink-700"
        >
          ← Retour
        </Link>

        <div className="bg-white rounded-2xl shadow p-6 mt-6">
          <h1 className="text-3xl font-bold text-center">
            🎁 Coffre des Tentations
          </h1>

          <p className="text-center text-gray-600 mt-4">
            Une expérience mystérieuse et coquine vous attend...
          </p>

          <div className="bg-pink-50 rounded-xl p-5 mt-6">
            <p className="text-center text-gray-700">
              Découvrez votre surprise et laissez-vous tenter
              par une expérience spécialement imaginée pour les amoureux.
            </p>
          </div>

          {chargement ? (
            <p className="text-center text-gray-500 mt-6">
              Vérification de la disponibilité...
            </p>
          ) : !disponible ? (
            <div className="mt-6 bg-gray-100 rounded-xl p-5 text-center">
              <p className="font-bold text-gray-700">
                🔴 Coffre actuellement indisponible
              </p>

              <p className="text-sm text-gray-500 mt-2">
                Revenez prochainement.
              </p>
            </div>
          ) : (
            <>
              <button
                onClick={ajouterAuPanier}
                disabled={coffreDejaDansPanier}
                className="w-full mt-6 bg-pink-600 text-white py-3 rounded-xl hover:bg-pink-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition"
              >
                {coffreDejaDansPanier
                  ? "🎁 Coffre déjà dans votre panier"
                  : "💝 S'offrir le coffre mystère — 49 €"}
              </button>

              {ajouté || coffreDejaDansPanier ? (
                <Link
                  href="/panier"
                  className="block w-full mt-4 bg-pink-100 text-pink-700 text-center py-3 rounded-xl hover:bg-pink-200 transition"
                >
                  🛒 Voir mon panier
                </Link>
              ) : null}
            </>
          )}
        </div>
      </div>
    </main>
  );
}