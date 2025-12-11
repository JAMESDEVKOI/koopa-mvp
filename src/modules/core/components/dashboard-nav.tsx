"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { Icons } from "@/modules/core/components/icons"
import { cn } from "@/modules/core/lib/utils"
import { Dispatch, SetStateAction } from "react"
import { useSidebar } from "@/modules/core/hooks/useSidebar"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../ui/tooltip"
import { Separator } from "../ui/separator"
import { Badge } from "../ui/badge"
import { removeUserInfoCookiesServerAction } from "@/modules/users/server-actions/remove-userinfo-cookies"
import { navItemsForUser } from "../constants"

interface DashboardNavProps {
  role: any
  setOpen?: Dispatch<SetStateAction<boolean>>
  isMobileNav?: boolean
}

export function DashboardNav({
  role,
  setOpen,
  isMobileNav = false,
}: DashboardNavProps) {
  const path = usePathname()
  const { isMinimized } = useSidebar()

  const logout = async () => {
    await removeUserInfoCookiesServerAction()
    window.location.href = "/"
  }

  return (
    <nav className="grid items-start gap-2">
      <TooltipProvider>
        {navItemsForUser(role).map((itemGroup, i) => (
          <div className="mb-6 flex flex-col gap-3" key={i}>
            <div>
              {itemGroup
                .filter((item) =>
                  item.label === "logout" ? true : item.roles.includes(role)
                )
                .map((item, index) => {
                  const Icon = Icons[item.icon || "arrowRight"]
                  const classNameStyle = cn(
                    "cursor-pointer flex items-center gap-2 overflow-hidden rounded-md py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground",
                    path === item.href ? "bg-accent" : "transparent",
                    item.disabled && "cursor-not-allowed opacity-80"
                  )
                  const itemContent = (
                    <>
                      <Icon className={`ml-3 size-5 flex-none`} />

                      {isMobileNav || (!isMinimized && !isMobileNav) ? (
                        <span className="mr-2 flex gap-3 truncate">
                          {item.title}{" "}
                          {item.tag && (
                            <Badge className="!rounded-xl !bg-primary">
                              {item.tag}
                            </Badge>
                          )}{" "}
                        </span>
                      ) : (
                        ""
                      )}
                    </>
                  )
                  return (
                    item.href && (
                      <Tooltip key={index}>
                        <TooltipTrigger asChild>
                          {item.label === "logout" ? (
                            <div className={classNameStyle} onClick={logout}>
                              {itemContent}
                            </div>
                          ) : (
                            <Link
                              href={item.disabled ? "/" : item.href}
                              className={classNameStyle}
                              onClick={() => {
                                if (setOpen) setOpen(false)
                              }}
                            >
                              {itemContent}
                            </Link>
                          )}
                        </TooltipTrigger>
                        <TooltipContent
                          align="center"
                          side="right"
                          sideOffset={8}
                          className={!isMinimized ? "hidden" : "inline-block"}
                        >
                          {item.title}
                        </TooltipContent>
                      </Tooltip>
                    )
                  )
                })}
            </div>
            {i !== navItemsForUser.length - 1 && <Separator />}
          </div>
        ))}
      </TooltipProvider>
    </nav>
  )
}
