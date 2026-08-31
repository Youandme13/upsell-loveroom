"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Coffre = {
  id: number;
  available: boolean;
  code: string | null;
  status: string;
  commande_id: string | null;
};

async function verifierConnexion() {
  const response = await fetch("/api/admin/check");

  return response.ok;
}
export default function AdminPage() {
  const [motDePasse, setMotDePasse] = useState("");
  const [connecte, setConnecte] = useState(false);
  const [erreur, setErreur] = useState("");
  const [chargement, setChargement] = useState(false);
  useEffect(() => {
  verifierConnexion().then((authentifie) => {
    if (authentifie) {
      setConnecte(true);
    }
  });
}, []);

  const [coffre, setCoffre] = useState<Coffre | null>(null);
  const [chargementCoffre, setChargementCoffre] = useState(false);
  useEffect(() => {
  verifierConnexion().then((authentifie) => {
    if (authentifie) {
      setConnecte(true);
    }
  });
}, []);
  const [messageCoffre, setMessageCoffre] = useState("");

  async function seConnecter() {
    setChargement(true);
    setErreur("");

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ password: motDePasse }),
      });

      if (!response.ok) {
        setErreur("Mot de passe incorrect.");
        setChargement(false);
        return;
      }

      setConnecte(true);
    } catch {
      setErreur("Une erreur est survenue.");
    }

    setChargement(false);
  }

  async function chargerCoffre() {
    setChargementCoffre(true);
    setMessageCoffre("");

    try {
      const response = await fetch("/api/coffre");

      if (!response.ok) {
        setMessageCoffre("Impossible de récupérer le coffre.");
        setChargementCoffre(false);
        return;
      }

      const data = await response.json();
      setCoffre(data);
    } catch {
      setMessageCoffre("Erreur lors de la récupération du coffre.");
    }

    setChargementCoffre(false);
  }

  async function nouveauCoffre() {
    setChargementCoffre(true);
    setMessageCoffre("");

    try {
      const response = await fetch("/api/coffre", {
        method: "PATCH",
      });

      const data = await response.json();

      if (!response.ok) {
        setMessageCoffre(data.error || "Impossible de créer le coffre.");
        setChargementCoffre(false);
        return;
      }

      setCoffre(data);
      setMessageCoffre("Nouveau coffre disponible.");
    } catch {
      setMessageCoffre("Erreur lors de la création du coffre.");
    }

    setChargementCoffre(false);
  }

  useEffect(() => {
    if (connecte) {
      chargerCoffre();
    }
  }, [connecte]);

  if (connecte) {
    return (
      <main className="min-h-screen bg-pink-50 p-8">
        <div className="max-w-md mx-auto">

          <div className="bg-white rounded-2xl shadow p-6">

            <h1 className="text-3xl font-bold text-center text-pink-700">
              🔐 Espace propriétaire
            </h1>

            <div className="mt-8 bg-pink-50 rounded-2xl p-5">

              <h2 className="text-xl font-bold text-center">
                🎁 Coffre mystère
              </h2>

              {chargementCoffre ? (
                <p className="text-center mt-4 text-gray-600">
                  Chargement...
                </p>
              ) : coffre ? (
                <div className="mt-4 text-center">

                  <p className="text-gray-700">
                    Statut :
                  </p>

                  <p className="font-bold text-lg mt-1">
                    {coffre.available
                      ? "🟢 Disponible"
                      : "🔴 Indisponible"}
                  </p>

                  {coffre.available && coffre.code && (
                    <div className="mt-4 bg-white rounded-xl p-4">
                      <p className="text-gray-600">
                        Code du coffre
                      </p>

                      <p className="text-3xl font-bold tracking-widest text-pink-700 mt-2">
                        {coffre.code}
                      </p>
                    </div>
                  )}

                  {!coffre.available && (
                    <button
                      onClick={nouveauCoffre}
                      disabled={chargementCoffre}
                      className="w-full mt-5 bg-pink-600 text-white py-3 rounded-xl hover:bg-pink-700 disabled:bg-gray-300 transition"
                    >
                      {chargementCoffre
                        ? "Création..."
                        : "♻️ Remettre un nouveau coffre disponible"}
                    </button>
                  )}

                  {messageCoffre && (
                    <p className="text-center mt-4 text-pink-700">
                      {messageCoffre}
                    </p>
                  )}

                </div>
              ) : (
                <p className="text-center mt-4 text-gray-600">
                  Aucun coffre enregistré.
                </p>
              )}

            </div>

            <div className="mt-6 space-y-4">

              <Link
                href="/stock"
                className="block w-full bg-pink-600 text-white text-center py-3 rounded-xl hover:bg-pink-700 transition"
              >
                📦 Gestion du stock
              </Link>

              <Link
                href="/commandes"
                className="block w-full bg-pink-600 text-white text-center py-3 rounded-xl hover:bg-pink-700 transition"
              >
                🧾 Gestion des commandes
              </Link>

              <Link
                href="/"
                className="block w-full bg-gray-100 text-gray-700 text-center py-3 rounded-xl hover:bg-gray-200 transition"
              >
                ← Retour au site
              </Link>

            </div>

          </div>

        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-pink-50 p-8">
      <div className="max-w-md mx-auto">

        <div className="bg-white rounded-2xl shadow p-6">

          <h1 className="text-3xl font-bold text-center text-pink-700">
            🔐 Espace propriétaire
          </h1>

          <p className="text-center text-gray-600 mt-3">
            Accès réservé au propriétaire
          </p>

          <div className="mt-6">

            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Mot de passe
            </label>

            <input
              type="password"
              value={motDePasse}
              onChange={(e) => setMotDePasse(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  seConnecter();
                }
              }}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
              placeholder="Votre mot de passe"
            />

            <button
              onClick={seConnecter}
              disabled={chargement}
              className="w-full mt-4 bg-pink-600 text-white py-3 rounded-xl hover:bg-pink-700 disabled:bg-gray-300 transition"
            >
              {chargement ? "Connexion..." : "Se connecter"}
            </button>

            {erreur && (
              <p className="text-red-600 text-center mt-4">
                {erreur}
              </p>
            )}

          </div>

        </div>

      </div>
    </main>
  );
}