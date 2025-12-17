import { BadRequest } from "@/modules/core/error";
import { prisma } from "@/modules/core/lib";
import { compare, hash } from "bcryptjs";

export interface ChangePasswordReq {
  userId: string;
  currentPassword: string;
  newPassword: string;
}

export const changePassword = async ({
  userId,
  currentPassword,
  newPassword,
}: ChangePasswordReq) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (!user || !user.password) {
    throw new BadRequest("Usuario no encontrado");
  }

  const isPasswordValid = await compare(currentPassword, user.password);
  if (!isPasswordValid) {
    throw new BadRequest("La contraseña actual es incorrecta");
  }

  if (currentPassword === newPassword) {
    throw new BadRequest("La nueva contraseña debe ser diferente a la actual");
  }

  const hashedPassword = await hash(newPassword, 10);

  await prisma.user.update({
    where: { id: userId },
    data: { password: hashedPassword },
  });

  return { message: "Contraseña actualizada exitosamente" };
};
