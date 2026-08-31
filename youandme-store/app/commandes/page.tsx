"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Produit = {
  name: string;
  price: number;
  quantity: number;
};

type Commande = {
  id: string;
  date: string;
  email: string;
  montant: number;
  produits: Produit[];
  coffre?: {
    code: string;
    status: string;
  } | null;
};

export default function Commandes() {
  const [commandes, setCommandes] = useState<Commande[]>([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState("");

  useEffect(() => {
    async function chargerCommandes() {
      try {
        const response = await fetch("/api/commandes");

        if (!response.ok) {
          throw new Error("Erreur lors du chargement");
        }

        const data = await response.json();
        setCommandes(data);
      } catch {
        setErreur("Impossible de charger les commandes.");
      } finally {
        setChargement(false);
      }
    }

    chargerCommandes();
  }, []);

  return (
    <main className="min-h-screen bg-pink-50 p-8">
      <div className="max-w-3xl mx-auto">
        
<div className="flex justify-between mb-6">
  <Link
    href="/admin"
    className="text-pink-600 hover:text-pink-700"
  >
    ← Administration
  </Link>

  <Link
    href="/stock"
    className="text-pink-600 hover:text-pink-700"
  >
    Stock →
  </Link>
</div>
        <h1 className="text-3xl font-bold text-center">
          Gestion des commandes
        </h1>

        <p className="text-center text-gray-600 mt-2">
          Commandes payées
        </p>

        {chargement && (
          <div className="bg-white rounded-2xl shadow p-6 mt-6 text-center">
            Chargement des commandes...
          </div>
        )}

        {erreur && (
          <div className="bg-white rounded-2xl shadow p-6 mt-6 text-center text-red-600">
            {erreur}
          </div>
        )}

        {!chargement && !erreur && commandes.length === 0 && (
          <div className="bg-white rounded-2xl shadow p-6 mt-6 text-center text-gray-500">
            Aucune commande payée pour le moment.
          </div>
        )}

        <div className="space-y-5 mt-6">
          {commandes.map((commande) => (
            <div
              key={commande.id}
              className="bg-white rounded-2xl shadow p-6"
            >
              <div className="flex justify-between items-start gap-4">
                <div>
                  <p className="font-bold text-lg">
                    Commande
                  </p>

                  <p className="text-sm text-gray-500 mt-1">
                    {commande.date}
                  </p>

                  <p className="text-sm text-gray-500">
                    {commande.email}
                  </p>
                </div>

                <p className="text-xl font-bold text-pink-600">
                  {commande.montant.toFixed(2)} €
                </p>
              </div>

              <div className="border-t mt-5 pt-4">
                <p className="font-semibold mb-3">
                  Produits :
                </p>

                <div className="space-y-2">
                  {commande.produits.map((produit, index) => (
                    <div
                      key={`${produit.name}-${index}`}
                      className="flex justify-between"
                    >
                      <span>
                        {produit.name} × {produit.quantity}
                      </span>

                      <span className="font-semibold">
                        {(produit.price * produit.quantity).toFixed(2)} €
                      </span>
                    </div>
                  ))}
                </div>
              </div>

{commande.coffre && (
  <div className="bg-pink-50 rounded-xl p-4 mt-5">
    <p className="font-bold text-pink-700">
      🎁 Coffre mystère
    </p>

    <p className="mt-2">
      🔐 Code :{" "}
      <span className="font-bold text-xl text-pink-600">
        {commande.coffre.code}
      </span>
    </p>

    <p className="text-sm text-green-600 mt-1">
      ✅ Statut : {commande.coffre.status}
    </p>
  </div>
)}
              <p className="text-xs text-gray-400 mt-5 break-all">
                ID Stripe : {commande.id}
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}