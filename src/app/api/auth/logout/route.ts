import { NextResponse } from "next/server";

export async function POST() {
  const response = NextResponse.json({
    data: { message: "Sesión cerrada exitosamente" },
  });

  // Eliminar la cookie del token
  response.cookies.delete("token");

  return response;
}
