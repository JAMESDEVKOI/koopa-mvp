import { z } from "zod";

export const updateProfileSchema = z
  .object({
    name: z
      .string({
        message: "El nombre es requerido",
      })
      .min(1, {
        message: "El nombre es requerido",
      })
      .min(2, {
        message: "El nombre debe tener al menos 2 caracteres",
      }),
    email: z
      .string({
        message: "El correo electrónico es requerido",
      })
      .email({
        message: "El correo electrónico debe ser válido",
      })
      .min(1, {
        message: "El correo electrónico es requerido",
      }),
    phone: z
      .string()
      .refine(
        (val) => !val || val.length === 0 || /^[\d\s\-\+\(\)]+$/.test(val),
        {
          message: "El teléfono debe tener un formato válido",
        }
      )
      .optional()
      .or(z.literal("")),
    avatar: z
      .union([
        z
          .string()
          .refine((val) => val.length === 0 || /^https?:\/\/.+/.test(val), {
            message:
              "La URL del avatar debe ser válida (debe comenzar con http:// o https://)",
          }),
        z.literal(""),
      ])
      .optional(),
  })
  .passthrough(); // Permite campos adicionales que no están en el schema

export type UpdateProfileFormData = z.infer<typeof updateProfileSchema>;
