import { TRoles, roleLabelForUser } from "@/modules/core/constants"
export const getAvatarName = (name: string) => {
  return `${name.charAt(0)}${name.charAt(1)}`.toUpperCase()
}

export const getRoleLabel = (role: TRoles) => {
  if (!role) return
  return roleLabelForUser[role as TRoles]
}
