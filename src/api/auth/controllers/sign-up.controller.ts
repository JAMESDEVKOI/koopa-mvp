import { requireRole } from "@/modules/auth/helpers";
import { signUpZodSchema } from "@/modules/auth/validators";
import { Roles } from "@/modules/core/constants";
import { returnMiddlewareError } from "@/modules/core/helpers/middlewares";
import { SignUpAPIReq } from "@/modules/core/types/requests";
import { signUpAdmin } from "../services";

export async function signUpAdminController(req: Request) {
  try {
    // Verificar que el usuario que crea la cuenta sea ADMIN
    await requireRole([Roles.ADMIN]);

    const body = (await req.json()) as SignUpAPIReq;
    signUpZodSchema.parse(body);

    const userCreated = await signUpAdmin(body);

    return Response.json({
      data: {
        user: {
          id: userCreated.id,
          name: userCreated.name,
          email: userCreated.email,
          role: userCreated.role,
        },
      },
    });
  } catch (error) {
    return returnMiddlewareError(error);
  }
}
