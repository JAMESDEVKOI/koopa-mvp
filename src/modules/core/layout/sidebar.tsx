"use client"
import React from "react"
import { cn } from "@/modules/core/lib/utils"
import { ChevronLeft } from "lucide-react"
import { useSidebar } from "@/modules/core/hooks/useSidebar"
import { DashboardNav } from "../components/dashboard-nav"
import { Logo } from "../components/logo"

import { SidebarProps } from "../types"

export default function Sidebar({ className, role }: SidebarProps) {
  const { isMinimized, toggle } = useSidebar()

  return (
    <aside
      className={cn(
        `relative  hidden h-screen flex-none border-r bg-card transition-[width] duration-500 md:block`,
        !isMinimized ? "w-72" : "w-[72px]",
        className
      )}
    >
      <div className="hidden p-5 pt-10 lg:block">
        <Logo href="/koopa/dashboard" />
      </div>

      <ChevronLeft
        className={cn(
          "absolute -right-3 top-10 z-50  cursor-pointer rounded-full border bg-background text-3xl text-foreground",
          isMinimized && "rotate-180"
        )}
        onClick={toggle}
      />

      <div className="space-y-4 py-4">
        <div className="px-3 py-2">
          <div className="mt-3 space-y-1">
            {role && <DashboardNav role={role} />}
          </div>
        </div>
      </div>
    </aside>
  )
}
