import type { ReactNode } from "react"

import { StandardLayout } from "@/components/layouts/standard-layout"

export default function Layout({ children }: { children: ReactNode }) {
  return <StandardLayout>{children}</StandardLayout>
}
