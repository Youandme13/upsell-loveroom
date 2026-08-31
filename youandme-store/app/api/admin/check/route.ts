import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const cookie = request.headers
    .get("cookie")
    ?.split(";")
    .find((item) => item.trim().startsWith("admin-auth="));

  if (cookie?.trim() === "admin-auth=authenticated") {
    return NextResponse.json({ authenticated: true });
  }

  return NextResponse.json(
    { authenticated: false },
    { status: 401 }
  );
}