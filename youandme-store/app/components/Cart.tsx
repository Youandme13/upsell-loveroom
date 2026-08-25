"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";

export default function Cart() {
  const { items, removeFromCart, clearCart } = useCart();

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  async function handleCheckout() {
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          items,
        }),
      });

    const data = await response.json();

if (data.url) {
  window.location.href = data.url;
} else {
  alert(data.error || "Une erreur est survenue.");
}
    } catch (error) {
      alert("Une erreur est survenue.");
    }
  }

  if (items.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow p-6 text-center">
        <p className="text-gray-500">
          Votre panier est vide.
        </p>

        <Link
          href="/"
          className="inline-block mt-5 bg-pink-600 text-white px-5 py-3 rounded-xl hover:bg-pink-700 transition"
        >
          ← Découvrir nos expériences
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow p-5">

      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex justify-between items-center border-b pb-4"
          >
            <div>
              <p className="font-semibold">
                {item.name}
              </p>

              <p className="text-gray-500">
                {item.quantity} × {item.price} €
              </p>
            </div>

            <div className="text-right">
              <p className="font-bold">
                {item.price * item.quantity} €
              </p>

              <button
                onClick={() => removeFromCart(item.id)}
                className="text-sm text-red-500 mt-1"
              >
                Supprimer
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t pt-5 mt-5 flex justify-between text-xl font-bold">
        <span>Total</span>
        <span>{total} €</span>
      </div>

      <button
        onClick={handleCheckout}
        className="w-full mt-6 bg-pink-600 text-white py-3 rounded-xl hover:bg-pink-700 transition"
      >
        💳 Passer au paiement
      </button>

      <button
        onClick={clearCart}
        className="w-full mt-3 border border-gray-300 py-2 rounded-xl hover:bg-gray-50 transition"
      >
        Vider le panier
      </button>

      <Link
        href="/"
        className="block text-center text-pink-600 mt-5 hover:text-pink-700"
      >
        ← Continuer mes achats
      </Link>

    </div>
  );
}