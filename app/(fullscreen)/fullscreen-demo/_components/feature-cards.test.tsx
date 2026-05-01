import { Star } from "lucide-react"
import { render, screen, within } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { FeatureCards } from "./feature-cards"

describe("FeatureCards", () => {
  it("renders three default feature cards", () => {
    render(<FeatureCards />)

    const list = screen.getByRole("list")
    const cards = within(list).getAllByRole("listitem")

    expect(cards).toHaveLength(3)
    expect(screen.getByText("App Router Ready")).toBeInTheDocument()
    expect(screen.getByText("Composable UI System")).toBeInTheDocument()
    expect(screen.getByText("Testing Workflow")).toBeInTheDocument()
  })

  it("renders a feature cards region", () => {
    render(<FeatureCards />)

    expect(screen.getByRole("region", { name: "Feature cards" })).toBeInTheDocument()
  })

  it("allows overriding default card content with custom cards", () => {
    render(
      <FeatureCards
        cards={[
          {
            id: "custom",
            icon: Star,
            title: "Custom Feature",
            description: "Custom description for adopters.",
          },
        ]}
      />
    )

    expect(screen.getByText("Custom Feature")).toBeInTheDocument()
    expect(
      screen.getByText("Custom description for adopters.")
    ).toBeInTheDocument()
    expect(screen.queryByText("App Router Ready")).not.toBeInTheDocument()
  })
})
