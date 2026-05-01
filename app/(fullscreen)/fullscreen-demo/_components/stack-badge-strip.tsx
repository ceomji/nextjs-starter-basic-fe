import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"

interface StackBadgeItem {
  id: string
  label: string
}

interface StackBadgeStripProps {
  badges?: StackBadgeItem[]
  className?: string
}

const defaultBadges: StackBadgeItem[] = [
  { id: "nextjs", label: "Next.js" },
  { id: "react", label: "React" },
  { id: "typescript", label: "TypeScript" },
  { id: "tailwind", label: "Tailwind" },
  { id: "shadcn", label: "shadcn/ui" },
]

const StackBadgeStrip = ({
  badges = defaultBadges,
  className,
}: StackBadgeStripProps) => {
  return (
    <section
      className={cn("mx-auto w-full max-w-6xl px-6 pb-10", className)}
      aria-label="Stack badges"
    >
      <ul className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        {badges.map((badge) => (
          <li key={badge.id}>
            <Badge variant="secondary">{badge.label}</Badge>
          </li>
        ))}
      </ul>
    </section>
  )
}

export { StackBadgeStrip }
export type { StackBadgeItem, StackBadgeStripProps }
