import { BadRequest } from "@/modules/core/error";
import { prisma } from "@/modules/core/lib";
import { SignUpAPIReq } from "@/modules/core/types/requests";
import { hash } from "bcryptjs";

export const signUpAdmin = async (body: SignUpAPIReq) => {
  // Verificar que el email no exista
  const existingUser = await prisma.user.findUnique({
    where: { email: body.email },
  });

  if (existingUser) {
    throw new BadRequest("El email ya está registrado");
  }

  // Hashear la contraseña
  const hashedPassword = await hash(body.password, 10);

  const user = await prisma.user.create({
    data: {
      role: body.role,
      name: body.name,
      email: body.email,
      password: hashedPassword,
    },
  });
  return user;
};
