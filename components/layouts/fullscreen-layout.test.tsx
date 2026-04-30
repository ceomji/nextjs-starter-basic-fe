import { render, screen } from "@testing-library/react"
import { describe, it, expect } from "vitest"
import { FullscreenLayout } from "./fullscreen-layout"

describe("FullscreenLayout", () => {
  it("renders children", () => {
    render(<FullscreenLayout><p>Page content</p></FullscreenLayout>)
    expect(screen.getByText("Page content")).toBeInTheDocument()
  })

  it("applies viewport-fill classes", () => {
    const { container } = render(<FullscreenLayout><span /></FullscreenLayout>)
    const wrapper = container.firstElementChild as HTMLElement
    expect(wrapper.className).toContain("min-h-svh")
    expect(wrapper.className).toContain("w-full")
  })

  it("does not render a header element", () => {
    render(<FullscreenLayout><span>content</span></FullscreenLayout>)
    expect(document.querySelector("header")).toBeNull()
  })

  it("does not render a footer element", () => {
    render(<FullscreenLayout><span>content</span></FullscreenLayout>)
    expect(document.querySelector("footer")).toBeNull()
  })

  it("accepts and applies a custom className", () => {
    const { container } = render(<FullscreenLayout className="custom-class"><span /></FullscreenLayout>)
    const wrapper = container.firstElementChild as HTMLElement
    expect(wrapper.className).toContain("custom-class")
  })
})
