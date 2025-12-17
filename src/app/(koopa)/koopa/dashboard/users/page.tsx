import { getInfoCookiesServerAction } from "@/modules/users/server-actions/get-userinfo-cookie";
import { redirect } from "next/navigation";
import { UsersPageClient } from "./UsersPageClient";

export default async function UsersPage() {
  const { user } = await getInfoCookiesServerAction();

  if (!user) {
    redirect("/");
  }

  // Validar que el usuario sea ADMIN
  if (user.role !== "ADMIN") {
    redirect("/koopa/dashboard");
  }

  return <UsersPageClient currentUserId={user.id} />;
}
