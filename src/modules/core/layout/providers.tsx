"use client"
import { QueryClientProvider } from "@tanstack/react-query"
import React from "react"
import ThemeProvider from "./ThemeToggle/theme-provider"
import { Toaster } from "react-hot-toast"
import { queryClient } from "@/modules/core/lib/react-query"

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          {children}
          <Toaster />
        </ThemeProvider>
      </QueryClientProvider>
    </>
  )
}
