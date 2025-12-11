import { SignInBanner, SignInContent } from "@/modules/auth/components"

export default function Home() {
  return (
    <div className="relative h-screen flex-col items-center justify-center md:grid lg:max-w-none lg:px-0">
      <SignInContent />
    </div>
  )
}
