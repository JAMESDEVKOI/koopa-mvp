"use server";

import { prisma } from "@/modules/core/lib/prisma";
import { getInfoCookiesServerAction } from "./get-userinfo-cookie";
import { saveUserInfoCookiesServerAction } from "./save-userinfo-cookies";

interface UpdateProfileData {
  name?: string;
  email?: string;
  phone?: string;
  avatar?: string;
}

export async function updateProfileServerAction(data: UpdateProfileData) {
  try {
    console.log("UpdateProfileData recibido:", data);
    const { user: currentUser } = await getInfoCookiesServerAction();

    if (!currentUser) {
      return {
        success: false,
        error: "No autenticado",
      };
    }

    console.log("Usuario actual:", currentUser.id);

    // Si se proporciona un nuevo email, verificar que no esté en uso
    if (data.email && data.email !== currentUser.email) {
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
    if (data.name !== undefined) updateData.name = data.name;
    if (data.email !== undefined) updateData.email = data.email;
    if (data.phone !== undefined) {
      // Si phone es string vacío, establecerlo como null
      updateData.phone = data.phone.trim() === "" ? null : data.phone;
    }
    if (data.avatar !== undefined) {
      // Si avatar es string vacío, establecerlo como null
      updateData.avatar = data.avatar.trim() === "" ? null : data.avatar;
    }

    console.log("Datos a actualizar:", updateData);

    // Actualizar el usuario
    const updatedUser = await prisma.user.update({
      where: { id: currentUser.id },
      data: updateData,
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        avatar: true,
        role: true,
      },
    });

    // Actualizar las cookies con la nueva información
    const { token } = await getInfoCookiesServerAction();
    if (token) {
      await saveUserInfoCookiesServerAction({
        user: {
          id: updatedUser.id,
          name: updatedUser.name || "",
          email: updatedUser.email || "",
          phone: updatedUser.phone ?? null,
          avatar: updatedUser.avatar ?? null,
          role: updatedUser.role,
        },
        token,
      });
    }

    return {
      success: true,
      user: updatedUser,
    };
  } catch (error) {
    console.error("Error updating profile:", error);
    const errorMessage =
      error instanceof Error ? error.message : "Error al actualizar perfil";
    return {
      success: false,
      error: errorMessage,
    };
  }
}
