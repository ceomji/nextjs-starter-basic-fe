import { render, screen } from "@testing-library/react"
import { describe, it, expect } from "vitest"
import ShowcasePage from "./page"

describe("ShowcasePage", () => {
  it("renders the page heading", () => {
    render(<ShowcasePage />)
    expect(screen.getByRole("heading", { name: "Components Showcase" })).toBeInTheDocument()
  })

  it("renders the Button section heading", () => {
    render(<ShowcasePage />)
    expect(screen.getByRole("heading", { name: "Button" })).toBeInTheDocument()
  })

  it("renders Button variant examples", () => {
    render(<ShowcasePage />)
    // "Default" appears in both Variants and Sizes rows — assert at least one exists
    expect(screen.getAllByRole("button", { name: "Default" }).length).toBeGreaterThanOrEqual(1)
    expect(screen.getByRole("button", { name: "Secondary" })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Outline" })).toBeInTheDocument()
  })

  it("renders the disabled Button state example", () => {
    render(<ShowcasePage />)
    expect(screen.getByRole("button", { name: "Disabled" })).toBeDisabled()
  })
})
