import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(request: Request) {
  try {
    const { product_id, quantity } = await request.json();

    if (!product_id || !quantity || quantity < 1) {
      return NextResponse.json(
        { error: "Données invalides" },
        { status: 400 }
      );
    }

    const { data: product, error: fetchError } = await supabase
      .from("stock")
      .select("quantity")
      .eq("product_id", product_id)
      .single();

    if (fetchError || !product) {
      return NextResponse.json(
        { error: "Produit introuvable" },
        { status: 404 }
      );
    }

    if (product.quantity < quantity) {
      return NextResponse.json(
        { error: "Stock insuffisant" },
        { status: 400 }
      );
    }

    const newQuantity = product.quantity - quantity;

    const { data, error: updateError } = await supabase
      .from("stock")
      .update({ quantity: newQuantity })
      .eq("product_id", product_id)
      .select()
      .single();

    if (updateError) {
      return NextResponse.json(
        { error: "Impossible de mettre à jour le stock" },
        { status: 500 }
      );
    }

    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { error: "Erreur serveur" },
      { status: 500 }
    );
  }
}