import { FeatureCards } from "@/components/ui/feature-cards"
import { Hero } from "@/components/ui/hero"
import { StackBadgeStrip } from "@/components/ui/stack-badge-strip"

export default function FullscreenDemoPage() {
  return (
    <main className="bg-background text-foreground">
      <Hero />
      <StackBadgeStrip />
      <FeatureCards />
    </main>
  )
}
