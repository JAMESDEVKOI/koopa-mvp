import { z } from "zod";

export const baseUserSchema = z.object({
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
  password: z
    .string()
    .refine((val) => !val || val.length === 0 || val.length >= 6, {
      message: "La contraseña debe tener al menos 6 caracteres",
    })
    .optional(),
  role: z.enum(["ADMIN", "KOOPA_SALES"], {
    message: "El rol es requerido",
  }),
});

export const createUserSchema = baseUserSchema.refine(
  (data) => data.password && data.password.length > 0,
  {
    message: "La contraseña es requerida",
    path: ["password"],
  }
);

export const updateUserSchema = baseUserSchema;

export type CreateUserFormData = z.infer<typeof createUserSchema>;
export type UpdateUserFormData = z.infer<typeof updateUserSchema>;
export type UserFormData = z.infer<typeof baseUserSchema>;
