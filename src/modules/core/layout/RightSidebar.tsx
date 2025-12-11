"use client"

// import DetailUser from '@/modules/tickets/components/DetailUser';
import { usePathname } from "next/navigation"
import { PropsWithChildren } from "react"

export const RightSidebar = ({ children }: PropsWithChildren) => {
  const path = usePathname()
  const routesToNotHaveRightSidebar = ["/koopa/dashboard/users"]
  const hasSidebar = !routesToNotHaveRightSidebar.includes(path)

  if (!hasSidebar) return <> {children}</>

  return (
    <div className="grid grid-cols-[1fr,380px] min-w-full">
      {children}
      {/* <DetailUser /> */}
    </div>
  )
}
