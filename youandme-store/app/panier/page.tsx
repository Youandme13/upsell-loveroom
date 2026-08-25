import Link from "next/link";
import Cart from "../components/Cart";

export default function PanierPage() {
  return (
    <main className="min-h-screen bg-pink-50 p-8">
      <div className="max-w-md mx-auto">

        <Link
          href="/"
          className="text-pink-600 hover:text-pink-700"
        >
          ← Continuer mes achats
        </Link>

        <h1 className="text-3xl font-bold text-pink-700 text-center mt-6 mb-8">
          🛒 Votre panier
        </h1>

        <Cart />

      </div>
    </main>
  );
}