import { signInZodSchema, signUpZodSchema } from "@/modules/auth/validators"
import z from "zod"

export type SignInAPIReq = z.infer<typeof signInZodSchema>
export type SignUpAPIReq = z.infer<typeof signUpZodSchema>
