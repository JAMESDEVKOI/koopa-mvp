import { FooterAdmin } from "@/modules/core/layout/footer-admin";
import Header from "@/modules/core/layout/header";
import { RightSidebar } from "@/modules/core/layout/RightSidebar";
import Sidebar from "@/modules/core/layout/sidebar";
import { getInfoCookiesServerAction } from "@/modules/users/server-actions/get-userinfo-cookie";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
export const metadata: Metadata = {
  title: "Dashboard Koopa Admin",
  description: "Basic dashboard with Next.js and Shadcn",
};

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user } = await getInfoCookiesServerAction();

  if (!user) return redirect("/");

  return (
    <div className="flex">
      <Sidebar role={user.role} />
      <main className="w-full h-screen overflow-auto">
        <Header role={user.role} name={user.name} />

        <RightSidebar>{children}</RightSidebar>

        <FooterAdmin />
      </main>
    </div>
  );
}
