import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, it, expect, vi } from "vitest"
import ShowcasePage from "./page"
import { ShowcaseDialog } from "@/components/ui/showcase-dialog"
import { ShowcaseTabs } from "@/components/ui/showcase-tabs"
import { ShowcaseSonner } from "@/components/ui/showcase-sonner"
import { ShowcaseTooltip } from "@/components/ui/showcase-tooltip"
import { TooltipProvider } from "@/components/ui/tooltip"

vi.mock("sonner", () => ({
  toast: vi.fn(),
  Toaster: () => null,
}))

const renderPage = () =>
  render(
    <TooltipProvider>
      <ShowcasePage />
    </TooltipProvider>,
  )

describe("ShowcasePage", () => {
  it("renders the page heading", () => {
    renderPage()
    expect(screen.getByRole("heading", { name: "Components Showcase" })).toBeInTheDocument()
  })

  it("renders the Button section heading", () => {
    renderPage()
    expect(screen.getByRole("heading", { name: "Button" })).toBeInTheDocument()
  })

  it("renders Button variant examples", () => {
    renderPage()
    // "Default" appears in both Variants and Sizes rows — assert at least one exists
    expect(screen.getAllByRole("button", { name: "Default" }).length).toBeGreaterThanOrEqual(1)
    expect(screen.getByRole("button", { name: "Secondary" })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Outline" })).toBeInTheDocument()
  })

  it("renders the disabled Button state example", () => {
    renderPage()
    expect(screen.getByRole("button", { name: "Disabled" })).toBeDisabled()
  })

  // New section headings — AC-1
  it.each([
    "Badge",
    "Card",
    "Input + Label",
    "Dialog",
    "Select",
    "Tabs",
    "Sonner",
    "Skeleton",
    "Avatar",
    "Tooltip",
    "Separator",
  ])("renders the %s section heading", (name) => {
    renderPage()
    expect(screen.getByRole("heading", { name })).toBeInTheDocument()
  })

  // Badge variants — AC-2
  it("renders Badge variants with usage label", () => {
    renderPage()
    // Multiple "Variants" labels exist (Button + Badge sections) — assert at least two
    expect(screen.getAllByText("Variants").length).toBeGreaterThanOrEqual(2)
    // "Outline" appears only in the Badge section (not as a button in the page)
    expect(screen.getAllByText("Outline").length).toBeGreaterThanOrEqual(1)
    // "Destructive" appears in both Badge and Button sections
    expect(screen.getAllByText("Destructive").length).toBeGreaterThanOrEqual(1)
  })

  // Card — AC-2
  it("renders Card with title and description", () => {
    renderPage()
    expect(screen.getByText("Card Title")).toBeInTheDocument()
    expect(screen.getByText("A short description of the card content.")).toBeInTheDocument()
  })

  // Input + Label — AC-2
  it("renders labeled Input", () => {
    renderPage()
    expect(screen.getByLabelText("Email address")).toBeInTheDocument()
  })

  // Skeleton — AC-2
  it("renders Skeleton loading placeholder", () => {
    renderPage()
    expect(screen.getByText("Loading placeholder")).toBeInTheDocument()
  })

  // Avatar fallback — AC-2
  it("renders Avatar with fallback initials", () => {
    renderPage()
    expect(screen.getByText("JD")).toBeInTheDocument()
  })
})

// Dialog — AC-3
describe("ShowcaseDialog", () => {
  it("opens the dialog when trigger is clicked", async () => {
    const user = userEvent.setup()
    render(<ShowcaseDialog />)
    await user.click(screen.getByRole("button", { name: "Open dialog" }))
    expect(screen.getByRole("dialog", { name: "Example dialog" })).toBeInTheDocument()
  })

  it("closes the dialog when Cancel is clicked", async () => {
    const user = userEvent.setup()
    render(<ShowcaseDialog />)
    await user.click(screen.getByRole("button", { name: "Open dialog" }))
    await user.click(screen.getByRole("button", { name: "Cancel" }))
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  })
})

// Tabs — AC-4
describe("ShowcaseTabs", () => {
  it("renders the initial tab panel", () => {
    render(<ShowcaseTabs />)
    expect(screen.getByText("Manage your account settings here.")).toBeInTheDocument()
  })

  it("switches panel content when a different tab is selected", async () => {
    const user = userEvent.setup()
    render(<ShowcaseTabs />)
    await user.click(screen.getByRole("tab", { name: "Password" }))
    expect(screen.getByText("Change your password and security options.")).toBeInTheDocument()
    expect(screen.queryByText("Manage your account settings here.")).not.toBeInTheDocument()
  })
})

// Sonner — AC-5
describe("ShowcaseSonner", () => {
  it("calls toast when Show toast button is clicked", async () => {
    const { toast } = await import("sonner")
    const user = userEvent.setup()
    render(<ShowcaseSonner />)
    await user.click(screen.getByRole("button", { name: "Show toast" }))
    expect(toast).toHaveBeenCalledWith(
      "Event has been created",
      expect.objectContaining({ description: expect.any(String) }),
    )
  })
})

// Tooltip — AC-2
describe("ShowcaseTooltip", () => {
  it("renders the tooltip trigger button", () => {
    render(
      <TooltipProvider>
        <ShowcaseTooltip />
      </TooltipProvider>,
    )
    expect(screen.getByRole("button", { name: "Hover me" })).toBeInTheDocument()
  })
})

