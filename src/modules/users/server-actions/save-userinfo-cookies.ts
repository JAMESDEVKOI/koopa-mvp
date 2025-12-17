"use server";

import { TSession } from "@/modules/core/types";
import { cookies } from "next/headers";

export async function saveUserInfoCookiesServerAction({
  user,
  token,
}: TSession) {
  const cookieStore = await cookies();

  cookieStore.set(
    "user",
    JSON.stringify({
      user,
    })
  );
  cookieStore.set("token", token);
}
