import { cn } from "@/lib/utils"

export function Footer({ className }: { className?: string }) {
  return (
    <footer
      className={cn(
        "w-full border-t border-border bg-background",
        className,
      )}
    >
      <div className="mx-auto flex h-12 max-w-5xl items-center px-4 text-xs text-muted-foreground sm:px-6">
        <span>© {new Date().getFullYear()} Next.js Starter. All rights reserved.</span>
      </div>
    </footer>
  )
}
