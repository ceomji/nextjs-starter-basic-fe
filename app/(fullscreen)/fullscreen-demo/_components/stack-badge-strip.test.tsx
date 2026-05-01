import { render, screen, within } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { StackBadgeStrip } from "./stack-badge-strip"

describe("StackBadgeStrip", () => {
  it("renders the default technology badges", () => {
    render(<StackBadgeStrip />)

    const list = screen.getByRole("list")
    const items = within(list).getAllByRole("listitem")

    expect(items).toHaveLength(5)
    expect(screen.getByText("Next.js")).toBeInTheDocument()
    expect(screen.getByText("React")).toBeInTheDocument()
    expect(screen.getByText("TypeScript")).toBeInTheDocument()
    expect(screen.getByText("Tailwind")).toBeInTheDocument()
    expect(screen.getByText("shadcn/ui")).toBeInTheDocument()
  })

  it("renders the strip as a named region", () => {
    render(<StackBadgeStrip />)

    expect(screen.getByRole("region", { name: "Stack badges" })).toBeInTheDocument()
  })

  it("allows overriding default badges", () => {
    render(
      <StackBadgeStrip
        badges={[
          { id: "custom-1", label: "Custom One" },
          { id: "custom-2", label: "Custom Two" },
        ]}
      />
    )

    expect(screen.getByText("Custom One")).toBeInTheDocument()
    expect(screen.getByText("Custom Two")).toBeInTheDocument()
    expect(screen.queryByText("Next.js")).not.toBeInTheDocument()
  })
})
