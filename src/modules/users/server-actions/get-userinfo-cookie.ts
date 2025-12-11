"use server"

import { TUser } from "@/modules/core/types"

import { cookies } from "next/headers"

export async function getInfoCookiesServerAction() {
  const cookieStore = await cookies()
  const userCookie = cookieStore.get("user")?.value
  const tokenCookie = cookieStore.get("token")?.value

  if (!userCookie || !tokenCookie) {
    return { user: null, token: null }
  }
  const userInfo = JSON.parse(userCookie) as { user: TUser }

  const token = cookieStore.get("token")?.value

  return {
    user: userInfo?.user,
    token,
  }
}
