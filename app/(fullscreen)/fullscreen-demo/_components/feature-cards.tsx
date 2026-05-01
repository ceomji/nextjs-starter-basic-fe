import {
  Layers,
  LayoutTemplate,
  TestTube,
  type LucideIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

interface FeatureCardItem {
  id: string
  icon: LucideIcon
  title: string
  description: string
}

interface FeatureCardsProps {
  cards?: FeatureCardItem[]
  className?: string
}

const defaultCards: FeatureCardItem[] = [
  {
    id: "app-router-ready",
    icon: LayoutTemplate,
    title: "App Router Ready",
    description:
      "Route groups and layout shells are pre-wired so you can ship pages instead of scaffolding.",
  },
  {
    id: "design-system",
    icon: Layers,
    title: "Composable UI System",
    description:
      "shadcn primitives and semantic tokens keep components consistent and easy to extend.",
  },
  {
    id: "testing-flow",
    icon: TestTube,
    title: "Testing Workflow",
    description:
      "Vitest and Testing Library are configured for fast feedback on component rendering and behavior.",
  },
]

const FeatureCards = ({ cards = defaultCards, className }: FeatureCardsProps) => {
  return (
    <section
      className={cn("mx-auto w-full max-w-6xl px-6 pb-20", className)}
      aria-label="Feature cards"
    >
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => {
          const Icon = card.icon

          return (
            <li key={card.id}>
              <Card className="h-full">
                <CardContent className="pt-1">
                  <Icon aria-hidden="true" className="text-muted-foreground" />
                </CardContent>
                <CardHeader>
                  <CardTitle>{card.title}</CardTitle>
                  <CardDescription>{card.description}</CardDescription>
                </CardHeader>
              </Card>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export { FeatureCards }
export type { FeatureCardItem, FeatureCardsProps }
