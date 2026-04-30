export default function FullscreenDemoPage() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-4 bg-background text-foreground">
      <h1 className="text-3xl font-bold">Fullscreen Layout</h1>
      <p className="max-w-md text-center text-muted-foreground">
        This page uses the fullscreen layout. No global header or footer is
        rendered — content fills the entire viewport.
      </p>
    </div>
  )
}
