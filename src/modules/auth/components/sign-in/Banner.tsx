import Image from "next/image"

// import BannerSVG from "../../../../../public/images/drawkit-grape-pack-illustration-2.svg"
import { Logo } from "@/modules/core/components/logo"

export const SignInBanner = () => (
  <div className="relative hidden h-full flex-col bg-muted p-10 text-white lg:flex dark:border-r">
    <div className="absolute inset-0 bg-zinc-900" />
    <div className="relative z-20 flex items-center text-lg font-medium">
      <Logo href="/" />
    </div>

    {/* <div className="relative inset-0 flex items-center justify-center h-full">
      <Image alt="Banner" src={BannerSVG} />
    </div> */}
  </div>
)
