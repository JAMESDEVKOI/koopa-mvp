import { signInZodSchema } from "@/modules/auth/validators";
import { BadRequest } from "@/modules/core/error";
import { returnMiddlewareError } from "@/modules/core/helpers/middlewares";
import { SignInAPIReq } from "@/modules/core/types/requests";
import { NextResponse } from "next/server";
import { signInAdmin } from "../services/sign-in.service";

export async function signInAdminController(req: Request) {
  try {
    const body = (await req.json()) as SignInAPIReq;
    signInZodSchema.parse(body);

    const { email, password } = body;

    if (!email || !password) {
      throw new BadRequest("Incorrect credentials");
    }

    const data = await signInAdmin({ email, password });

    // Crear respuesta con cookie
    const response = NextResponse.json({
      data,
    });

    // Establecer cookie HTTP-only con el token
    response.cookies.set("token", data.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 días
      path: "/",
    });

    return response;
  } catch (error) {
    return returnMiddlewareError(error);
  }
}
