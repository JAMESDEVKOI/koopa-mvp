import { Env } from "@/modules/core/lib";
import { JWTPayload, SignJWT, jwtVerify } from "jose";

export async function sign(
  payload: JWTPayload,
  secret: string
): Promise<string> {
  const iat = Math.floor(Date.now() / 1000);
  const exp = iat + Env.JWT_TOKEN_EXPIRATION * 60 * 60;

  const token = await new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setIssuedAt()
    .setIssuer(Env.JWT_ISSUER)
    .setAudience(Env.JWT_AUDIENCE)
    .setExpirationTime(exp)
    .sign(new TextEncoder().encode(secret));

  return token;
}

export async function verify(
  token: string,
  secret: string
): Promise<JWTPayload> {
  try {
    const { payload } = await jwtVerify(
      token,
      new TextEncoder().encode(secret),
      {
        issuer: Env.JWT_ISSUER,
        audience: Env.JWT_AUDIENCE,
      }
    );
    return payload;
  } catch (error) {
    throw new Error("Token inválido o expirado");
  }
}
