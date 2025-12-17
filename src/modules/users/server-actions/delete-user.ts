"use server";

import { prisma } from "@/modules/core/lib/prisma";
import { getInfoCookiesServerAction } from "./get-userinfo-cookie";

export async function deleteUserServerAction(userId: string) {
  try {
    const { user: currentUser } = await getInfoCookiesServerAction();

    // Solo ADMIN puede eliminar usuarios
    if (!currentUser || currentUser.role !== "ADMIN") {
      return {
        success: false,
        error: "No autorizado",
      };
    }

    // No permitir que un usuario se elimine a sí mismo
    if (currentUser.id === userId) {
      return {
        success: false,
        error: "No puedes eliminar tu propia cuenta",
      };
    }

    // Verificar que el usuario existe
    const existingUser = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!existingUser) {
      return {
        success: false,
        error: "Usuario no encontrado",
      };
    }

    // Eliminar el usuario
    await prisma.user.delete({
      where: { id: userId },
    });

    return {
      success: true,
      message: "Usuario eliminado exitosamente",
    };
  } catch (error) {
    console.error("Error deleting user:", error);
    return {
      success: false,
      error: "Error al eliminar usuario",
    };
  }
}
