import { jwtVerify } from "jose";
import { NextRequest, NextResponse } from "next/server";

const protectedRoutes = ["/koopa/dashboard"];
const authRoutes = ["/"];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("token")?.value;
  const user = request.cookies.get("user")?.value;

  // Verificar si es una ruta protegida
  const isProtectedRoute = protectedRoutes.some((route) =>
    pathname.startsWith(route)
  );

  // Verificar si es la ruta de login
  const isLoginRoute = pathname === "/";

  // Si es ruta protegida, verificar autenticación
  if (isProtectedRoute) {
    // Verificar que ambos cookies existan
    if (!token || !user) {
      const url = new URL("/", request.url);
      const response = NextResponse.redirect(url);
      // Limpiar ambos cookies si falta alguno
      response.cookies.delete("token");
      response.cookies.delete("user");
      return response;
    }

    try {
      // Verificar el token usando JWT_SECRET
      await jwtVerify(
        token,
        new TextEncoder().encode(process.env.JWT_SECRET ?? ""),
        {
          issuer: process.env.JWT_ISSUER,
          audience: process.env.JWT_AUDIENCE,
        }
      );
    } catch (error) {
      // Token inválido o expirado
      const url = new URL("/", request.url);
      const response = NextResponse.redirect(url);
      response.cookies.delete("token");
      return response;
    }
  }

  // Si ya está autenticado y trata de ir a login, redirigir al dashboard
  if (isLoginRoute && token) {
    try {
      await jwtVerify(
        token,
        new TextEncoder().encode(process.env.JWT_SECRET ?? ""),
        {
          issuer: process.env.JWT_ISSUER,
          audience: process.env.JWT_AUDIENCE,
        }
      );
      const url = new URL("/koopa/dashboard", request.url);
      return NextResponse.redirect(url);
    } catch (error) {
      // Token inválido, dejar pasar al login
      const response = NextResponse.next();
      response.cookies.delete("token");
      return response;
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};
