"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "../components/CartProvider";

export default function DepartTardif() {
  const [added, setAdded] = useState(false);
  const { addToCart, removeFromCart, items } = useCart();

  const departChoisi = items.find(
    (item) =>
      item.id === "depart-1h" || item.id === "depart-2h"
  );

  function ajouterAuPanier(duree: 1 | 2) {
    if (departChoisi) {
      removeFromCart(departChoisi.id);
    }

    if (duree === 1) {
      addToCart({
        id: "depart-1h",
        name: "Départ tardif - 1 heure",
        price: 30,
        category: "depart-tardif",
      });
    }

    if (duree === 2) {
      addToCart({
        id: "depart-2h",
        name: "Départ tardif - 2 heures",
        price: 50,
        category: "depart-tardif",
      });
    }

    setAdded(true);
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
            ⏰ Départ tardif
          </h1>

          <p className="text-center text-gray-600 mt-4">
            Profitez encore un peu de votre parenthèse romantique.
          </p>

          <div className="bg-pink-50 rounded-xl p-5 mt-6">
            <p className="text-center text-gray-700">
              Prolongez votre moment à deux et profitez de votre
              Love Room un peu plus longtemps.
            </p>
          </div>

          <div className="mt-6 space-y-3">
            <button
              onClick={() => ajouterAuPanier(1)}
              className={`w-full py-3 rounded-xl transition ${
                departChoisi?.id === "depart-1h"
                  ? "bg-pink-800 text-white"
                  : "bg-pink-600 text-white hover:bg-pink-700"
              }`}
            >
              ⏰ 1 heure supplémentaire — 30 €
            </button>

            <button
              onClick={() => ajouterAuPanier(2)}
              className={`w-full py-3 rounded-xl transition ${
                departChoisi?.id === "depart-2h"
                  ? "bg-pink-800 text-white"
                  : "bg-pink-600 text-white hover:bg-pink-700"
              }`}
            >
              ⏰ 2 heures supplémentaires — 50 €
            </button>
          </div>

          {added && (
            <Link
              href="/panier"
              className="block w-full mt-5 bg-pink-100 text-pink-700 py-3 rounded-xl hover:bg-pink-200 transition text-center"
            >
              🛒 Voir mon panier
            </Link>
          )}
        </div>
      </div>
    </main>
  );
}