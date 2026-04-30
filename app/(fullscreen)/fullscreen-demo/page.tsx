import { FeatureCards } from "@/components/ui/feature-cards"
import { Hero } from "@/components/ui/hero"

export default function FullscreenDemoPage() {
  return (
    <main className="bg-background text-foreground">
      <Hero />
      <FeatureCards />
    </main>
  )
}
