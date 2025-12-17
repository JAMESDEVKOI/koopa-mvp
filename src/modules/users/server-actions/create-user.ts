"use server";

import { prisma } from "@/modules/core/lib/prisma";
import bcrypt from "bcryptjs";
import { getInfoCookiesServerAction } from "./get-userinfo-cookie";

interface CreateUserData {
  name: string;
  email: string;
  password: string;
  role: "ADMIN" | "KOOPA_SALES";
}

export async function createUserServerAction(data: CreateUserData) {
  try {
    const { user: currentUser } = await getInfoCookiesServerAction();

    // Solo ADMIN puede crear usuarios
    if (!currentUser || currentUser.role !== "ADMIN") {
      return {
        success: false,
        error: "No autorizado",
      };
    }

    // Verificar si el email ya existe
    const existingUser = await prisma.user.findUnique({
      where: { email: data.email },
    });

    if (existingUser) {
      return {
        success: false,
        error: "El correo electrónico ya está registrado",
      };
    }

    // Hashear la contraseña
    const hashedPassword = await bcrypt.hash(data.password, 10);

    // Crear el usuario
    const newUser = await prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        password: hashedPassword,
        role: data.role,
      },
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
      user: newUser,
    };
  } catch (error) {
    console.error("Error creating user:", error);
    return {
      success: false,
      error: "Error al crear usuario",
    };
  }
}
