"use client";

import Link from "next/link";
import { miniBarProducts } from "../data/products";
import { useCart } from "../components/CartProvider";
import { useState, useEffect } from "react";

export default function MiniBarPage() {
  const { items, addToCart } = useCart();
    const getCartQuantity = (productId: string) => {
    return items.find((item) => item.id === productId)?.quantity ?? 0;
  };

  const [stock, setStock] = useState<any[]>([]);
  const [loadingStock, setLoadingStock] = useState(true);

  useEffect(() => {
    fetch("/api/stock")
      .then((res) => res.json())
      .then((data) => {
        setStock(data);
        setLoadingStock(false);
      });
  }, []);

  const cartCount = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const boissons = miniBarProducts.filter(
    (product) => product.category === "boissons"
  );

  return (
    <main className="min-h-screen bg-pink-50 p-8">
      <div className="max-w-md mx-auto">

        <Link
          href="/"
          className="text-pink-600 hover:text-pink-700"
        >
          ← Retour
        </Link>

        <h1 className="text-3xl font-bold text-pink-700 text-center mb-8">
          🥤 Mini-Bar
        </h1>

        <div className="bg-white rounded-2xl shadow p-5 space-y-4">

          <div className="bg-pink-100 rounded-xl p-4 mb-6 text-center">
            ❤️ Votre panier : <strong>{cartCount}</strong> article
            {cartCount > 1 ? "s" : ""}
          </div>

          <Link
            href="/panier"
            className="block w-full bg-pink-600 text-white text-center py-3 rounded-xl hover:bg-pink-700 transition mb-6"
          >
            🛒 Voir mon panier
          </Link>

          {loadingStock ? (
            <p className="text-center text-gray-500">
              Recherche de la disponibilité...
            </p>
          ) : (
            <>
              {boissons.map((product) => {
                const productStock =
                  stock.find(
                    (s) => s.product_id === product.id
                  )?.quantity ?? 0;

                const cartQuantity = getCartQuantity(product.id);
const disponible = productStock > cartQuantity;

                return (
                  <div
                    key={product.id}
                    className="flex justify-between items-center border-b pb-3"
                  >

                    <div>
                      <span>{product.name}</span>

                      <div
                        className={`text-sm ${
                          disponible
                            ? "text-gray-500"
                            : "text-red-500 font-semibold"
                        }`}
                      >
                        {disponible
                          ? `Stock : ${productStock}`
                          : "Épuisé"}
                      </div>
                    </div>

                    <div className="flex items-center gap-4">

                      <span className="font-semibold">
                        {product.price} €
                      </span>

                      <button
                        disabled={!disponible}
                        onClick={() =>
                          addToCart({
                            id: product.id,
                            name: product.name,
                            price: product.price,
                            category: product.category,
                          })
                        }
                        className="bg-pink-600 hover:bg-pink-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white w-9 h-9 rounded-full text-xl transition"
                      >
                        +
                      </button>

                    </div>

                  </div>
                );
              })}

              <div className="border-b pb-4 pt-2">

                <div className="font-semibold mb-3">
                  Jus de fruits
                </div>

                <div className="space-y-3">

                  {stock
                    .filter((s) => s.category === "jus")
                    .map((jus) => {

                      const cartQuantity = getCartQuantity(jus.product_id);
const disponible = jus.quantity > cartQuantity;

                      return (
                        <div
                          key={jus.product_id}
                          className="flex justify-between items-center"
                        >

                          <div>
                            <span>
                              Jus de {jus.flavor}
                            </span>

                            <div
                              className={`text-sm ${
                                disponible
                                  ? "text-gray-500"
                                  : "text-red-500 font-semibold"
                              }`}
                            >
                              {disponible
                                ? `Stock : ${jus.quantity}`
                                : "Épuisé"}
                            </div>
                          </div>

                          <div className="flex items-center gap-4">

                            <span className="font-semibold">
                              2 €
                            </span>

                            <button
                              disabled={!disponible}
                              onClick={() =>
                                addToCart({
                                  id: jus.product_id,
                                  name: `Jus de ${jus.flavor}`,
                                  price: 2,
                                  category: "jus",
                                })
                              }
                              className="bg-pink-600 hover:bg-pink-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white w-9 h-9 rounded-full text-xl transition"
                            >
                              +
                            </button>

                          </div>

                        </div>
                      );
                    })}

                </div>

              </div>
            </>
          )}

        </div>

      </div>
    </main>
  );
}