import Link from "next/link"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface HeroProps {
  headline?: string
  subheadline?: string
  primaryCta?: {
    label: string
    href: string
  }
  outlineCta?: {
    label: string
    href: string
  }
  className?: string
}

const Hero = ({
  headline = "Next.js Boilerplate",
  subheadline = "A production-ready starter with App Router, shadcn/ui, Tailwind CSS, and Testing Library — configured so you can focus on building.",
  primaryCta = { label: "View Components", href: "/showcase" },
  outlineCta = { label: "About", href: "/about" },
  className,
}: HeroProps) => {
  return (
    <section
      className={cn(
        "flex min-h-svh flex-col items-center justify-center px-6 py-24 text-center",
        className
      )}
      aria-label="Hero section"
    >
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-8">
        <div className="flex flex-col items-center gap-4">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            {headline}
          </h1>
          <p className="max-w-xl text-base text-muted-foreground sm:text-lg lg:text-xl">
            {subheadline}
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
          <Button size="lg" asChild>
            <Link href={primaryCta.href}>{primaryCta.label}</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href={outlineCta.href}>{outlineCta.label}</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

export { Hero }
export type { HeroProps }
