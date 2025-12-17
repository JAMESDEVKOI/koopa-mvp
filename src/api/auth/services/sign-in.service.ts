import { sign } from "@/modules/auth/helpers";
import { BadRequest } from "@/modules/core/error";
import { Env } from "@/modules/core/lib";
import { prisma } from "@/modules/core/lib/prisma";
import { SignInAPIReq } from "@/modules/core/types/requests";
import { compare } from "bcryptjs";

export const signInAdmin = async ({ email, password }: SignInAPIReq) => {
  const user = await prisma.user.findUnique({
    where: {
      email,
    },
  });
  if (!user) {
    throw new BadRequest("This is user not exist");
  }
  const isSamePassword = await compare(password, user.password!);
  if (!isSamePassword) {
    throw new BadRequest("Incorrect password");
  }

  const token = await sign(
    {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    },
    Env.JWT_SECRET ?? ""
  );
  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      avatar: user.avatar,
      role: user.role,
    },
  };
};
