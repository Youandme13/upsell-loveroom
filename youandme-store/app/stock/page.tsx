"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type StockItem = {
  id: number;
  product_id: string;
  name: string;
  category: string;
  flavor: string | null;
  quantity: number;
};

export default function StockPage() {
  const [stock, setStock] = useState<StockItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    chargerStock();
  }, []);

  async function chargerStock() {
    try {
      const response = await fetch("/api/stock");
      const data = await response.json();
      setStock(data);
    } catch (error) {
      console.error("Erreur chargement stock :", error);
    } finally {
      setLoading(false);
    }
  }

  async function modifierStock(productId: string, nouvelleQuantite: number) {
    if (nouvelleQuantite < 0) return;

    const response = await fetch("/api/stock", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        product_id: productId,
        quantity: nouvelleQuantite,
      }),
    });

    if (!response.ok) {
      alert("Impossible de modifier le stock.");
      return;
    }

    setStock((ancienStock) =>
      ancienStock.map((produit) =>
        produit.product_id === productId
          ? { ...produit, quantity: nouvelleQuantite }
          : produit
      )
    );
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-pink-50 p-8">
        <div className="max-w-md mx-auto text-center">
          Chargement du stock...
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-pink-50 p-8">
      <div className="max-w-md mx-auto">
        <div className="flex justify-between mb-6">
  <Link
    href="/admin"
    className="text-pink-600 hover:text-pink-700"
  >
    ← Administration
  </Link>

  <Link
  href="/commandes"
  className="text-pink-600 hover:text-pink-700"
>
  Commandes →
</Link>
</div>
        <h1 className="text-3xl font-bold text-pink-700 text-center mb-8">
          Gestion du stock
        </h1>

        <div className="bg-white rounded-2xl shadow p-5 space-y-4">
          {stock.map((produit) => (
            <div
              key={produit.product_id}
              className="flex justify-between items-center border-b pb-4"
            >
              <div>
                <div className="font-semibold">
                  {produit.flavor
                    ? `Jus de ${produit.flavor}`
                    : produit.name}
                </div>

                <div className="text-sm text-gray-500">
                  Stock actuel : {produit.quantity}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() =>
                    modifierStock(
                      produit.product_id,
                      produit.quantity - 1
                    )
                  }
                  disabled={produit.quantity <= 0}
                  className="bg-gray-200 hover:bg-gray-300 disabled:bg-gray-100 disabled:text-gray-400 w-9 h-9 rounded-full text-xl"
                >
                  −
                </button>

                <span className="font-bold text-lg w-6 text-center">
                  {produit.quantity}
                </span>

                <button
                  onClick={() =>
                    modifierStock(
                      produit.product_id,
                      produit.quantity + 1
                    )
                  }
                  className="bg-pink-600 hover:bg-pink-700 text-white w-9 h-9 rounded-full text-xl"
                >
                  +
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}