import { TRoles } from "../../constants"

export type ResponseAPI<T> = { data: T; message?: string }

export type userSignInResponse = {
  token: string
  user: {
    id: string
    name: string
    email: string
    role: TRoles
  }
}
