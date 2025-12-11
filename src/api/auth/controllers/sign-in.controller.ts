import { returnMiddlewareError } from "@/modules/core/helpers/middlewares"
import { signInZodSchema } from "@/modules/auth/validators"
import { SignInAPIReq } from "@/modules/core/types/requests"
import { BadRequest } from "@/modules/core/error"
import { signInAdmin } from "../services/sign-in.service"
import { NextResponse } from "next/server"

export async function signInAdminController(req: Request) {
  try {
    const body = (await req.json()) as SignInAPIReq
    signInZodSchema.parse(body)

    const { email, password } = body

    if (!email || !password) {
      throw new BadRequest("Incorrect credentials")
    }

    const data = await signInAdmin({ email, password })

    return NextResponse.json({
      data,
    })
  } catch (error) {
    return returnMiddlewareError(error)
  }
}
