import type { ReactNode } from "react"

import { Footer } from "@/components/layouts/footer"
import { Header } from "@/components/layouts/header"
import { cn } from "@/lib/utils"

type StandardLayoutProps = {
  children: ReactNode
  className?: string
}

export function StandardLayout({ children, className }: StandardLayoutProps) {
  return (
    <div className={cn("flex min-h-svh flex-col", className)}>
      <Header />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6">
        {children}
      </main>
      <Footer />
    </div>
  )
}
