import { render, screen } from "@testing-library/react"
import { describe, it, expect } from "vitest"
import { Button } from "./button"

describe("Button", () => {
  it("renders with default text", () => {
    render(<Button>Click me</Button>)
    expect(screen.getByRole("button", { name: "Click me" })).toBeInTheDocument()
  })

  it("applies the correct data-variant attribute for secondary variant", () => {
    render(<Button variant="secondary">Secondary</Button>)
    const btn = screen.getByRole("button", { name: "Secondary" })
    expect(btn).toHaveAttribute("data-variant", "secondary")
  })

  it("is disabled when the disabled prop is set", () => {
    render(<Button disabled>Disabled</Button>)
    expect(screen.getByRole("button", { name: "Disabled" })).toBeDisabled()
  })

  it("applies the correct data-size attribute for large size", () => {
    render(<Button size="lg">Large</Button>)
    const btn = screen.getByRole("button", { name: "Large" })
    expect(btn).toHaveAttribute("data-size", "lg")
  })
})
