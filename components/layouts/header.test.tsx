import { render, screen } from "@testing-library/react"
import { describe, it, expect } from "vitest"
import { Header } from "./header"

describe("Header", () => {
  it("renders the site title", () => {
    render(<Header />)
    expect(screen.getByText("Next.js Starter")).toBeInTheDocument()
  })

  it("renders the Home navigation link", () => {
    render(<Header />)
    const homeLink = screen.getByRole("link", { name: "Home" })
    expect(homeLink).toBeInTheDocument()
    expect(homeLink).toHaveAttribute("href", "/")
  })

  it("renders the About navigation link", () => {
    render(<Header />)
    const aboutLink = screen.getByRole("link", { name: "About" })
    expect(aboutLink).toBeInTheDocument()
    expect(aboutLink).toHaveAttribute("href", "/about")
  })

  it("applies a custom className to the header element", () => {
    render(<Header className="custom-header" />)
    expect(screen.getByRole("banner")).toHaveClass("custom-header")
  })
})
