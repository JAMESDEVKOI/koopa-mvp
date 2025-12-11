import { userSignInResponse } from "."
import { TRoles } from "../constants"

export type TUser = userSignInResponse["user"]

export type TSession = { user: TUser; token: string }
