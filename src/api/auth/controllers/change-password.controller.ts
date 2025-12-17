import { requireAuth } from "@/modules/auth/helpers";
import { returnMiddlewareError } from "@/modules/core/helpers/middlewares";
import { changePassword } from "../services";

export async function changePasswordController(req: Request) {
  try {
    const authUser = await requireAuth();

    const body = await req.json();

    const { currentPassword, newPassword } = body;

    if (!currentPassword || !newPassword) {
      return Response.json(
        { error: "Todos los campos son requeridos" },
        { status: 400 }
      );
    }

    // Validar longitud mínima de contraseña
    if (newPassword.length < 8) {
      return Response.json(
        { error: "La contraseña debe tener al menos 8 caracteres" },
        { status: 400 }
      );
    }

    // Usar el userId del usuario autenticado
    const result = await changePassword({
      userId: authUser.id,
      currentPassword,
      newPassword,
    });

    return Response.json({
      data: result,
    });
  } catch (error) {
    return returnMiddlewareError(error);
  }
}
