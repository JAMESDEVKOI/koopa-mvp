"use server";

import { prisma } from "@/modules/core/lib/prisma";
import bcrypt from "bcryptjs";
import { getInfoCookiesServerAction } from "./get-userinfo-cookie";

interface UpdateUserData {
  id: string;
  name?: string;
  email?: string;
  password?: string;
  role?: "ADMIN" | "KOOPA_SALES";
}

export async function updateUserServerAction(data: UpdateUserData) {
  try {
    const { user: currentUser } = await getInfoCookiesServerAction();

    // Solo ADMIN puede actualizar usuarios
    if (!currentUser || currentUser.role !== "ADMIN") {
      return {
        success: false,
        error: "No autorizado",
      };
    }

    // Verificar que el usuario existe
    const existingUser = await prisma.user.findUnique({
      where: { id: data.id },
    });

    if (!existingUser) {
      return {
        success: false,
        error: "Usuario no encontrado",
      };
    }

    // Si se proporciona un nuevo email, verificar que no esté en uso
    if (data.email && data.email !== existingUser.email) {
      const emailInUse = await prisma.user.findUnique({
        where: { email: data.email },
      });

      if (emailInUse) {
        return {
          success: false,
          error: "El correo electrónico ya está en uso",
        };
      }
    }

    // Preparar datos de actualización
    const updateData: any = {};
    if (data.name) updateData.name = data.name;
    if (data.email) updateData.email = data.email;
    if (data.role) updateData.role = data.role;
    if (data.password) {
      updateData.password = await bcrypt.hash(data.password, 10);
    }

    // Actualizar el usuario
    const updatedUser = await prisma.user.update({
      where: { id: data.id },
      data: updateData,
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return {
      success: true,
      user: updatedUser,
    };
  } catch (error) {
    console.error("Error updating user:", error);
    return {
      success: false,
      error: "Error al actualizar usuario",
    };
  }
}
