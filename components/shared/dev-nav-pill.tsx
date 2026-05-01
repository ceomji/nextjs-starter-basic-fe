import Link from "next/link"

import { cn } from "@/lib/utils"

const DEV_ROUTES = [
  { label: "Home", href: "/" },
  { label: "Fullscreen Demo", href: "/fullscreen-demo" },
  { label: "Showcase", href: "/showcase" },
  { label: "About", href: "/about" },
]

interface DevNavPillProps {
  className?: string
}

const DevNavPill = ({ className }: DevNavPillProps) => {
  return (
    <nav
      aria-label="Developer navigation"
      className={cn(
        "fixed bottom-4 right-4 z-50 flex flex-col gap-1 rounded-2xl border border-border bg-background/80 px-4 py-3 shadow-lg backdrop-blur-md",
        className
      )}
    >
      <span className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
        Dev Nav
      </span>
      <ul className="flex flex-col gap-1">
        {DEV_ROUTES.map(({ label, href }) => (
          <li key={href}>
            <Link
              href={href}
              className="text-xs font-medium text-foreground underline-offset-2 hover:text-primary hover:underline"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export { DevNavPill }
