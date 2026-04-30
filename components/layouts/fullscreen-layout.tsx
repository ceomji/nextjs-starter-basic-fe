import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

type FullscreenLayoutProps = {
  children: ReactNode
  className?: string
}

export function FullscreenLayout({ children, className }: FullscreenLayoutProps) {
  return (
    <div className={cn("min-h-svh w-full", className)}>
      {children}
    </div>
  )
}
