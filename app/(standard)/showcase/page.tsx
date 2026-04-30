import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ShowcaseDialog } from "@/components/ui/showcase-dialog"
import { ShowcaseSelect } from "@/components/ui/showcase-select"
import { ShowcaseTabs } from "@/components/ui/showcase-tabs"
import { ShowcaseSonner } from "@/components/ui/showcase-sonner"
import { ShowcaseTooltip } from "@/components/ui/showcase-tooltip"
import { Skeleton } from "@/components/ui/skeleton"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"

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

      <ShowcaseSection title="Badge">
        <ExampleRow label="Variants">
          <Badge variant="default">Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="destructive">Destructive</Badge>
        </ExampleRow>
      </ShowcaseSection>

      <ShowcaseSection title="Card">
        <ExampleRow label="Basic card">
          <Card className="w-72">
            <CardHeader>
              <CardTitle>Card Title</CardTitle>
              <CardDescription>A short description of the card content.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm">Card body content goes here.</p>
            </CardContent>
            <CardFooter>
              <Button size="sm">Action</Button>
            </CardFooter>
          </Card>
        </ExampleRow>
      </ShowcaseSection>

      <ShowcaseSection title="Input + Label">
        <ExampleRow label="Text input with label">
          <div className="flex w-full max-w-sm flex-col gap-1.5">
            <Label htmlFor="showcase-input">Email address</Label>
            <Input id="showcase-input" type="email" placeholder="you@example.com" />
          </div>
        </ExampleRow>
        <ExampleRow label="Disabled state">
          <div className="flex w-full max-w-sm flex-col gap-1.5">
            <Label htmlFor="showcase-input-disabled">Disabled field</Label>
            <Input id="showcase-input-disabled" type="text" placeholder="Not editable" disabled />
          </div>
        </ExampleRow>
      </ShowcaseSection>

      <ShowcaseSection title="Dialog">
        <ExampleRow label="Trigger opens modal dialog">
          <ShowcaseDialog />
        </ExampleRow>
      </ShowcaseSection>

      <ShowcaseSection title="Select">
        <ExampleRow label="Dropdown select">
          <ShowcaseSelect />
        </ExampleRow>
      </ShowcaseSection>

      <ShowcaseSection title="Tabs">
        <ExampleRow label="Tabbed panels">
          <ShowcaseTabs />
        </ExampleRow>
      </ShowcaseSection>

      <ShowcaseSection title="Sonner">
        <ExampleRow label="Toast notification trigger">
          <ShowcaseSonner />
        </ExampleRow>
      </ShowcaseSection>

      <ShowcaseSection title="Skeleton">
        <ExampleRow label="Loading placeholder">
          <div className="flex flex-col gap-2 w-64">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
            <Skeleton className="h-4 w-3/5" />
          </div>
        </ExampleRow>
      </ShowcaseSection>

      <ShowcaseSection title="Avatar">
        <ExampleRow label="With image fallback">
          <Avatar>
            <AvatarImage src="" alt="User avatar" />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" alt="shadcn" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
        </ExampleRow>
      </ShowcaseSection>

      <ShowcaseSection title="Tooltip">
        <ExampleRow label="Hover to reveal">
          <ShowcaseTooltip />
        </ExampleRow>
      </ShowcaseSection>

      <ShowcaseSection title="Separator">
        <ExampleRow label="Horizontal divider">
          <div className="w-64 flex flex-col gap-2">
            <p className="text-sm">Section A</p>
            <Separator />
            <p className="text-sm">Section B</p>
          </div>
        </ExampleRow>
        <ExampleRow label="Vertical divider">
          <div className="flex h-8 items-center gap-2">
            <span className="text-sm">Left</span>
            <Separator orientation="vertical" />
            <span className="text-sm">Right</span>
          </div>
        </ExampleRow>
      </ShowcaseSection>
    </div>
  )
}
