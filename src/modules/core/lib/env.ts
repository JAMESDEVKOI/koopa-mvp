const AUTH_CONFIG = {
  JWT_SECRET: process.env.JWT_SECRET ?? "",
  JWT_AUDIENCE: process.env.JWT_AUDIENCE ?? "koopa-users",
  JWT_ISSUER: process.env.JWT_ISSUER ?? "koopa-mvp",
  JWT_TOKEN_EXPIRATION: Number(process.env.JWT_TOKEN_EXPIRATION ?? 168),
};

export const Env = {
  API_URL: process.env.NEXT_PUBLIC_API_URL,
  ...AUTH_CONFIG,
};
