"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";

export default function CartButton() {
  const { items } = useCart();

  const count = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <Link
      href="/panier"
      className="fixed top-4 right-4 z-50 bg-white shadow-lg rounded-full px-4 py-3 text-pink-700 font-semibold hover:bg-pink-50 transition"
    >
      🛒 Panier ({count}) — {total} €
    </Link>
  );
}