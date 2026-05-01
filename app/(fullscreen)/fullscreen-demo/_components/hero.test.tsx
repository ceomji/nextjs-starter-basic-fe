import { render, screen } from "@testing-library/react"
import { describe, it, expect } from "vitest"
import { Hero } from "./hero"

describe("Hero", () => {
  it("renders the default headline", () => {
    render(<Hero />)
    expect(
      screen.getByRole("heading", { level: 1, name: "Next.js Boilerplate" })
    ).toBeInTheDocument()
  })

  it("renders the default subheadline", () => {
    render(<Hero />)
    expect(
      screen.getByText(
        "A production-ready starter with App Router, shadcn/ui, Tailwind CSS, and Testing Library — configured so you can focus on building."
      )
    ).toBeInTheDocument()
  })

  it("renders a custom headline when provided", () => {
    render(<Hero headline="Custom Headline" />)
    expect(
      screen.getByRole("heading", { level: 1, name: "Custom Headline" })
    ).toBeInTheDocument()
  })

  it("renders the primary CTA link with correct href", () => {
    render(<Hero />)
    const primaryLink = screen.getByRole("link", { name: "View Components" })
    expect(primaryLink).toBeInTheDocument()
    expect(primaryLink).toHaveAttribute("href", "/showcase")
  })

  it("renders the outline CTA link with correct href", () => {
    render(<Hero />)
    const outlineLink = screen.getByRole("link", { name: "About" })
    expect(outlineLink).toBeInTheDocument()
    expect(outlineLink).toHaveAttribute("href", "/about")
  })

  it("renders custom CTA labels and hrefs when provided", () => {
    render(
      <Hero
        primaryCta={{ label: "Get Started", href: "/start" }}
        outlineCta={{ label: "Learn More", href: "/docs" }}
      />
    )
    const primaryLink = screen.getByRole("link", { name: "Get Started" })
    const outlineLink = screen.getByRole("link", { name: "Learn More" })
    expect(primaryLink).toHaveAttribute("href", "/start")
    expect(outlineLink).toHaveAttribute("href", "/docs")
  })

  it("renders a section with the hero aria-label", () => {
    render(<Hero />)
    expect(screen.getByRole("region", { name: "Hero section" })).toBeInTheDocument()
  })

  it("applies a custom className to the section element", () => {
    render(<Hero className="custom-hero" />)
    expect(screen.getByRole("region", { name: "Hero section" })).toHaveClass(
      "custom-hero"
    )
  })
})
