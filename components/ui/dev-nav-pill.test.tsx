import { render, screen } from "@testing-library/react"
import { describe, it, expect } from "vitest"
import { DevNavPill } from "./dev-nav-pill"

describe("DevNavPill", () => {
  it("renders a nav landmark", () => {
    render(<DevNavPill />)
    expect(screen.getByRole("navigation", { name: "Developer navigation" })).toBeInTheDocument()
  })

  it("renders a link to Home with correct href", () => {
    render(<DevNavPill />)
    const link = screen.getByRole("link", { name: "Home" })
    expect(link).toBeInTheDocument()
    expect(link).toHaveAttribute("href", "/")
  })

  it("renders a link to Fullscreen Demo with correct href", () => {
    render(<DevNavPill />)
    const link = screen.getByRole("link", { name: "Fullscreen Demo" })
    expect(link).toBeInTheDocument()
    expect(link).toHaveAttribute("href", "/fullscreen-demo")
  })

  it("renders a link to Showcase with correct href", () => {
    render(<DevNavPill />)
    const link = screen.getByRole("link", { name: "Showcase" })
    expect(link).toBeInTheDocument()
    expect(link).toHaveAttribute("href", "/showcase")
  })

  it("renders a link to About with correct href", () => {
    render(<DevNavPill />)
    const link = screen.getByRole("link", { name: "About" })
    expect(link).toBeInTheDocument()
    expect(link).toHaveAttribute("href", "/about")
  })

  it("renders all four route links", () => {
    render(<DevNavPill />)
    const links = screen.getAllByRole("link")
    expect(links).toHaveLength(4)
  })
})
