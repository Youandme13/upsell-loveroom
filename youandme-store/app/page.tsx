"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "./components/CartProvider";

export default function Home() {
  const { items } = useCart();

  const cartCount = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <main className="min-h-screen bg-pink-50 p-8">
      <div className="max-w-md mx-auto">

        <div className="flex justify-center mb-6">
          <Image
            src="/logo.png"
            alt="Logo You & Me"
            width={220}
            height={220}
            priority
          />
        </div>

        <p className="text-center text-gray-600 text-lg mb-6">
          Votre expérience romantique commence ici
        </p>

        <Link
          href="/panier"
          className="block bg-white rounded-2xl shadow p-4 text-center mb-8 hover:bg-pink-50 transition"
        >
          <span className="text-lg font-semibold text-pink-700">
            🛒 Mon panier
          </span>

          <span className="text-gray-600 ml-2">
            — {cartCount} article{cartCount > 1 ? "s" : ""}
          </span>
        </Link>

        <div className="space-y-5">

          <div className="bg-white rounded-2xl shadow p-5">
            <h2 className="text-2xl">🥤 Mini-Bar</h2>

            <p className="text-gray-500 mt-2">
              Softs disponibles immédiatement.
            </p>

            <Link
              href="/minibar"
              className="mt-4 inline-block bg-pink-600 text-white px-4 py-2 rounded-xl hover:bg-pink-700 transition"
            >
              Découvrir
            </Link>
          </div>

          <div className="bg-white rounded-2xl shadow p-5">
            <h2 className="text-2xl">🎁 Coffre des Tentations</h2>

            <p className="text-gray-500 mt-2">
              Une surprise vous attend...
            </p>

            <Link
              href="/coffre"
              className="mt-4 inline-block bg-pink-600 text-white px-4 py-2 rounded-xl hover:bg-pink-700 transition"
            >
              Découvrir
            </Link>
          </div>

          <div className="bg-white rounded-2xl shadow p-5">
            <h2 className="text-2xl">⏰ Départ tardif</h2>

            <p className="text-gray-500 mt-2">
              Profitez un peu plus longtemps.
            </p>

            <Link
              href="/depart-tardif"
              className="mt-4 inline-block bg-pink-600 text-white px-4 py-2 rounded-xl hover:bg-pink-700 transition"
            >
              Découvrir
            </Link>
          </div>

        </div>

      </div>
    </main>
  );
}