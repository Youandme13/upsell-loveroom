import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

function estAuthentifie(request: Request) {
  const cookie = request.headers
    .get("cookie")
    ?.split(";")
    .map((item) => item.trim())
    .find((item) => item.startsWith("admin-auth="));

  return cookie === "admin-auth=authenticated";
}

function genererCode() {
  return Math.floor(1000 + Math.random() * 9000).toString();
}

export async function GET(request: Request) {
  if (!estAuthentifie(request)) {
    return NextResponse.json(
      { error: "Accès non autorisé." },
      { status: 401 }
    );
  }

  try {
    const { data, error } = await supabase
      .from("coffre")
      .select("*")
      .order("id", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (error) {
      console.error("Erreur récupération coffre :", error);

      return NextResponse.json(
        { error: "Impossible de récupérer le coffre." },
        { status: 500 }
      );
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error("Erreur serveur coffre :", error);

    return NextResponse.json(
      { error: "Erreur serveur." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  if (!estAuthentifie(request)) {
    return NextResponse.json(
      { error: "Accès non autorisé." },
      { status: 401 }
    );
  }

  try {
    const { data: coffreExistant, error: rechercheError } = await supabase
      .from("coffre")
      .select("*")
      .eq("available", true)
      .maybeSingle();

    if (rechercheError) {
      console.error("Erreur recherche coffre :", rechercheError);

      return NextResponse.json(
        { error: "Impossible de vérifier le coffre." },
        { status: 500 }
      );
    }

    if (coffreExistant) {
      return NextResponse.json(coffreExistant);
    }

    const code = genererCode();

    const { data, error } = await supabase
      .from("coffre")
      .insert({
        available: true,
        code,
        status: "disponible",
        commande_id: null,
      })
      .select()
      .single();

    if (error) {
      console.error("Erreur création coffre :", error);

      return NextResponse.json(
        { error: "Impossible de créer le coffre." },
        { status: 500 }
      );
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error("Erreur serveur coffre :", error);

    return NextResponse.json(
      { error: "Erreur serveur." },
      { status: 500 }
    );
  }
}
export async function PATCH(request: Request) {
  if (!estAuthentifie(request)) {
    return NextResponse.json(
      { error: "Accès non autorisé." },
      { status: 401 }
    );
  }

  try {
    const { data: coffre, error: rechercheError } = await supabase
      .from("coffre")
      .select("*")
      .order("id", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (rechercheError) {
      console.error("Erreur recherche coffre :", rechercheError);

      return NextResponse.json(
        { error: "Impossible de récupérer le coffre." },
        { status: 500 }
      );
    }

    if (coffre?.available === true) {
      return NextResponse.json(
        {
          error:
            "Un coffre est déjà disponible. Il ne faut pas générer un nouveau code.",
        },
        { status: 400 }
      );
    }

    const code = genererCode();

    if (coffre) {
      const { data, error } = await supabase
        .from("coffre")
        .update({
          available: true,
          code,
          status: "disponible",
          commande_id: null,
        })
        .eq("id", coffre.id)
        .select()
        .single();

      if (error) {
        console.error("Erreur remise en disponibilité :", error);

        return NextResponse.json(
          { error: "Impossible de remettre le coffre disponible." },
          { status: 500 }
        );
      }

      return NextResponse.json(data);
    }

    const { data, error } = await supabase
      .from("coffre")
      .insert({
        available: true,
        code,
        status: "disponible",
        commande_id: null,
      })
      .select()
      .single();

    if (error) {
      console.error("Erreur création coffre :", error);

      return NextResponse.json(
        { error: "Impossible de créer le coffre." },
        { status: 500 }
      );
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error("Erreur serveur coffre :", error);

    return NextResponse.json(
      { error: "Erreur serveur." },
      { status: 500 }
    );
  }
}