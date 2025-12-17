"use server";

import { prisma } from "@/modules/core/lib/prisma";
import { getInfoCookiesServerAction } from "./get-userinfo-cookie";

export async function getAllUsersServerAction() {
  try {
    const { user: currentUser } = await getInfoCookiesServerAction();

    // Solo ADMIN puede obtener lista de usuarios
    if (!currentUser || currentUser.role !== "ADMIN") {
      return {
        success: false,
        error: "No autorizado",
      };
    }

    const users = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
        updatedAt: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return {
      success: true,
      users,
    };
  } catch (error) {
    console.error("Error getting users:", error);
    return {
      success: false,
      error: "Error al obtener usuarios",
    };
  }
}
