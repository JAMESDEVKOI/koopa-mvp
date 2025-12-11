import { z } from "zod"

export const signInZodSchema = z.object({
  email: z
    .string({
      message: "El correo es requerido",
    })
    .email({
      message: "El correo debe ser válido",
    })
    .min(3, {
      message: "Debe tener un mínimo de 3 caracteres",
    }),
  password: z
    .string({
      message: "La contraseña es requerido",
    })
    .min(3, {
      message: "Debe tener un mínimo de 3 caracteres",
    }),
})
