import { NextResponse } from "next/server"

export const returnMiddlewareError = (error: unknown) => {
  const err = error as Error

  let message: string | object

  // Intenta parsear si parece JSON, sino usa el string directamente
  try {
    message =
      typeof err.message === "string" && err.message.startsWith("{")
        ? JSON.parse(err.message)
        : err.message
  } catch {
    message = err.message || "Unexpected error"
  }

  return new NextResponse(
    JSON.stringify({
      status: "error",
      message,
    }),
    { status: 500 }
  )
}
