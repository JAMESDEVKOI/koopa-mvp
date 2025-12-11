"use client"
import ThemeToggle from "@/modules/core/layout/ThemeToggle/theme-toggle"
import { cn } from "@/modules/core/lib/utils"
import { MobileSidebar } from "./mobile-sidebar"
import { UserNav } from "../../auth/components/UserNav"
import { TRoles } from "../constants"

export type THeader = { role: TRoles; name: string }
export default function Header({ role, name }: THeader) {
  return (
    <header className="sticky inset-x-0 top-0 w-full bg-white z-10">
      <nav className="flex items-center justify-between px-4 py-2 md:justify-end">
        <div className={cn("block lg:!hidden")}>
          <MobileSidebar role={role} />
        </div>
        <div className="flex items-center gap-2">
          <UserNav role={role} name={name} />
          <ThemeToggle />
        </div>
      </nav>
    </header>
  )
}
