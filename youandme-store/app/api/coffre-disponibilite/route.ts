import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET() {
  try {
    const { data, error } = await supabase
      .from("coffre")
      .select("id")
      .eq("available", true)
      .limit(1)
      .maybeSingle();

    if (error) {
      console.error("Erreur vérification disponibilité coffre :", error);

      return NextResponse.json(
        { error: "Impossible de vérifier la disponibilité." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      disponible: !!data,
    });
  } catch (error) {
    console.error("Erreur serveur disponibilité coffre :", error);

    return NextResponse.json(
      { error: "Erreur serveur." },
      { status: 500 }
    );
  }
}