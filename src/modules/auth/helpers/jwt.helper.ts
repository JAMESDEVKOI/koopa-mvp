import { Env } from "@/modules/core/lib"
import { JWTPayload, SignJWT, jwtVerify } from "jose"

export async function sign(
  payload: JWTPayload,
  secret: string
): Promise<string> {
  const iat = Math.floor(Date.now() / 1000)
  const exp = iat + Env.JWT_TOKEN_EXPIRATION * 60 * 60

  const token = await new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setIssuedAt()
    .setIssuer(Env.JWT_ISSUER)
    .setAudience(Env.JWT_AUDIENCE)
    .setExpirationTime(exp)
    .sign(new TextEncoder().encode(secret))

  return token
}
