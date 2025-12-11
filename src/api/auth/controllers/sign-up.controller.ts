import { signUpZodSchema } from "@/modules/auth/validators"
import { returnMiddlewareError } from "@/modules/core/helpers/middlewares"
import { SignUpAPIReq } from "@/modules/core/types/requests"
import { signUpAdmin } from "../services"

export async function signUpAdminController(req: Request) {
  try {
    const body = (await req.json()) as SignUpAPIReq
    signUpZodSchema.parse(body)

    const userCreated = await signUpAdmin(body)

    return Response.json({
      data: {
        user: {
          id: userCreated.id,
          name: userCreated.name,
          email: userCreated.email,
        },
      },
    })
  } catch (error) {
    returnMiddlewareError(error)
  }
}
