const AUTH_CONFIG = {
  JWT_SECRET: process.env.SECRET ?? "",
  JWT_AUDIENCE: process.env.NEXT_JWT_AUDIENCE ?? "urn:example:issuer",
  JWT_ISSUER: process.env.NEXT_JWT_ISSUER ?? "urn:example:audience",
  JWT_TOKEN_EXPIRATION: Number(process.env.NEXT_JWT_TOKEN_EXPIRATION ?? 24),
}

export const Env = {
  API_URL: process.env.NEXT_PUBLIC_API_URL,
  ...AUTH_CONFIG,
}
