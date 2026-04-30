export default function AboutPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="font-heading text-2xl font-semibold tracking-tight">About</h1>
      <p className="max-w-prose text-sm leading-relaxed text-muted-foreground">
        This is a reference page demonstrating the standard header-content-footer layout. It is
        included as part of the Next.js Starter boilerplate to validate layout consistency across
        routes.
      </p>
    </div>
  )
}
