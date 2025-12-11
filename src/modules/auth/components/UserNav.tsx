"use client"
import { Avatar, AvatarFallback, AvatarImage } from "@/modules/core/ui/avatar"
import { Badge } from "@/modules/core/ui/badge"
import { Button } from "@/modules/core/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/modules/core/ui/dropdown-menu"
import { getAvatarName } from "@/modules/core/utils"
import { getRoleLabel } from "@/modules/core/utils"
import { TRoles } from "@/modules/core/constants"

type TUserNav = {
  role: TRoles
  name: string
}
export function UserNav({ role, name }: TUserNav) {
  const roleLabel = getRoleLabel(role)

  return (
    <div className="flex items-center gap-3">
      <Badge className="rounded-xl h-6 !bg-primary">{roleLabel}</Badge>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="relative h-8 w-8 rounded-full">
            <Avatar className="h-8 w-8">
              <AvatarImage src={""} alt={""} />
              <AvatarFallback>{getAvatarName(name ?? "")}</AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" align="end" forceMount>
          <DropdownMenuLabel className="font-normal">
            <div className="flex flex-col space-y-1">
              <p className="text-sm font-medium leading-none">Hola, {name}</p>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem>
              Profile
              <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
