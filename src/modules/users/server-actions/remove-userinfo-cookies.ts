"use server"

import { cookies } from "next/headers"

export async function removeUserInfoCookiesServerAction() {
  const cookieStore = await cookies()
  cookieStore.delete("token")
  cookieStore.delete("user")
}
