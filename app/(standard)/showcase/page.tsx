import { Button } from "@/components/ui/button"

type ShowcaseSectionProps = {
  title: string
  children: React.ReactNode
}

function ShowcaseSection({ title, children }: ShowcaseSectionProps) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="font-heading text-lg font-semibold tracking-tight">{title}</h2>
      <div className="flex flex-col gap-6">{children}</div>
    </section>
  )
}

type ExampleRowProps = {
  label: string
  children: React.ReactNode
}

function ExampleRow({ label, children }: ExampleRowProps) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  )
}

export default function ShowcasePage() {
  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-2">
        <h1 className="font-heading text-2xl font-semibold tracking-tight">Components Showcase</h1>
        <p className="max-w-prose text-sm leading-relaxed text-muted-foreground">
          A living reference of available UI primitives and their usage patterns. Add a new section
          below when new components are introduced.
        </p>
      </div>

      <ShowcaseSection title="Button">
        <ExampleRow label="Variants">
          <Button variant="default">Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="link">Link</Button>
        </ExampleRow>

        <ExampleRow label="Sizes">
          <Button size="lg">Large</Button>
          <Button size="default">Default</Button>
          <Button size="sm">Small</Button>
        </ExampleRow>

        <ExampleRow label="States">
          <Button disabled>Disabled</Button>
        </ExampleRow>
      </ShowcaseSection>
    </div>
  )
}
