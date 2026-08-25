import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET() {
  const { data, error } = await supabase
    .from("stock")
    .select("*")
    .order("id", { ascending: true });

  if (error) {
    console.error("Erreur Supabase :", error);

    return NextResponse.json(
      { error: "Impossible de récupérer le stock" },
      { status: 500 }
    );
  }

  return NextResponse.json(data);
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();

    const { product_id, quantity } = body;

    if (!product_id || quantity === undefined) {
      return NextResponse.json(
        { error: "product_id et quantity sont obligatoires" },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from("stock")
      .update({ quantity })
      .eq("product_id", product_id)
      .select()
      .single();

    if (error) {
      console.error("Erreur mise à jour stock :", error);

      return NextResponse.json(
        { error: "Impossible de mettre à jour le stock" },
        { status: 500 }
      );
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error("Erreur PATCH stock :", error);

    return NextResponse.json(
      { error: "Requête invalide" },
      { status: 400 }
    );
  }
}