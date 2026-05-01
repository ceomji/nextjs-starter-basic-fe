import { FeatureCards } from "./_components/feature-cards"
import { Hero } from "./_components/hero"
import { StackBadgeStrip } from "./_components/stack-badge-strip"

export default function FullscreenDemoPage() {
  return (
    <main className="bg-background text-foreground">
      <Hero />
      <StackBadgeStrip />
      <FeatureCards />
    </main>
  )
}
