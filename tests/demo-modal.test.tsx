import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import DemoModal from "@/components/demo-modal"

describe("demo modal", () => {
  it("renders nothing while closed", () => {
    const { container } = render(<DemoModal isOpen={false} onClose={vi.fn()} />)
    expect(container).toBeEmptyDOMElement()
  })

  it("is an accessible dialog with a labelled close button", () => {
    render(<DemoModal isOpen onClose={vi.fn()} />)

    const dialog = screen.getByRole("dialog")
    expect(dialog).toHaveAttribute("aria-modal", "true")
    expect(dialog).toHaveAttribute("aria-labelledby", "demo-modal-title")
    expect(dialog).toHaveAttribute("aria-describedby", "demo-modal-description")
    expect(within(dialog).getByRole("button", { name: /close dialog/i })).toBeInTheDocument()
  })

  it("carries no credential fields and no pre-filled test account", () => {
    const { container } = render(<DemoModal isOpen onClose={vi.fn()} />)

    expect(container.querySelectorAll("input")).toHaveLength(0)
    expect(container.textContent).not.toContain("kailash")
    expect(container.textContent?.toLowerCase()).toContain("nothing to sign in to")
  })

  it("closes on Escape", async () => {
    const onClose = vi.fn()
    const user = userEvent.setup()
    render(<DemoModal isOpen onClose={onClose} />)

    await user.keyboard("{Escape}")
    expect(onClose).toHaveBeenCalled()
  })

  it("focuses the primary action when opened", () => {
    render(<DemoModal isOpen onClose={vi.fn()} />)
    expect(screen.getByRole("link", { name: /open demo preview/i })).toHaveFocus()
  })
})
