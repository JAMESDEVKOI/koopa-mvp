import { Env } from "@/modules/core/lib";
import { cookies } from "next/headers";
import { verify } from "./jwt.helper";

export interface AuthUser {
  id: string;
  email: string;
  name: string | null;
  role: string;
}

/**
 * Obtiene el usuario autenticado desde las cookies
 * @returns Usuario autenticado o null si no hay sesión válida
 */
export async function getAuthUser(): Promise<AuthUser | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return null;
    }

    const payload = await verify(token, Env.JWT_SECRET ?? "");

    return {
      id: payload.id as string,
      email: payload.email as string,
      name: payload.name as string | null,
      role: payload.role as string,
    };
  } catch (error) {
    return null;
  }
}

/**
 * Verifica que el usuario esté autenticado
 * Lanza un error si no hay sesión válida
 */
export async function requireAuth(): Promise<AuthUser> {
  const user = await getAuthUser();

  if (!user) {
    throw new Error("No autorizado. Debe iniciar sesión.");
  }

  return user;
}

/**
 * Verifica que el usuario tenga un rol específico
 */
export async function requireRole(allowedRoles: string[]): Promise<AuthUser> {
  const user = await requireAuth();

  if (!allowedRoles.includes(user.role)) {
    throw new Error("No tiene permisos para realizar esta acción");
  }

  return user;
}
