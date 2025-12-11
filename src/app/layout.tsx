import "./globals.css"

// import '@uploadthing/react/styles.css';
import type { Metadata } from "next"
import NextTopLoader from "nextjs-toploader"
import { Inter } from "next/font/google"
import Providers from "@/modules/core/layout/providers"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Koopa Admin",
  description: "Platform for companies",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} overflow-hidden `}
        suppressHydrationWarning={true}
      >
        <NextTopLoader showSpinner={false} />
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
