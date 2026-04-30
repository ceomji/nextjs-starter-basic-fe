import type { ReactNode } from "react"

import { FullscreenLayout } from "@/components/layouts/fullscreen-layout"

export default function Layout({ children }: { children: ReactNode }) {
  return <FullscreenLayout>{children}</FullscreenLayout>
}
