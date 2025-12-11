import { prisma } from "@/modules/core/lib"
import { SignUpAPIReq } from "@/modules/core/types/requests"

export const signUpAdmin = async (body: SignUpAPIReq) => {
  const user = await prisma.user.create({
    data: {
      role: body.role,
      name: body.name,
      email: body.email,
      password: body.password,
    },
  })
  return user
}
