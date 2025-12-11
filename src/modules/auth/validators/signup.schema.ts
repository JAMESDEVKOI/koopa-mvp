import { z } from "zod"
import { signInZodSchema } from "./signin.schema"
export const signUpZodSchema = signInZodSchema.and(
  z.object({
    role: z.enum(["ADMIN", "KOOPA_SALES"]),
    name: z.string({
      message: "El nombre es requerido",
    }),
  })
)
