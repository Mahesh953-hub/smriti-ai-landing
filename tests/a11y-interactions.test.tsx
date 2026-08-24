import { render, screen, waitFor, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import DemoModal from "@/components/demo-modal"
import { DemoModalProvider } from "@/components/demo-modal-context"
import Navbar from "@/components/navbar"

describe("demo modal escape handling", () => {
  it("closes on Escape even when focus has left the panel", async () => {
    const onClose = vi.fn()
    const user = userEvent.setup()
    render(<DemoModal isOpen onClose={onClose} />)

    // Simulate focus escaping the dialog (browser chrome, iframe, programmatic blur).
    ;(document.activeElement as HTMLElement | null)?.blur()
    expect(document.activeElement).toBe(document.body)

    await user.keyboard("{Escape}")
    expect(onClose).toHaveBeenCalled()
  })
})

describe("mobile navigation disclosure", () => {
  it("is a disclosure, not a half-implemented modal", async () => {
    const user = userEvent.setup()
    render(
      <DemoModalProvider>
        <Navbar />
      </DemoModalProvider>,
    )

    const toggle = screen.getByRole("button", { name: /^menu$/i })
    expect(toggle).toHaveAttribute("aria-expanded", "false")
    expect(toggle).toHaveAttribute("aria-controls", "mobile-menu")

    await user.click(toggle)

    expect(toggle).toHaveAttribute("aria-expanded", "true")
    // No `aria-modal` claim without a focus trap / inert background.
    expect(document.querySelector("[aria-modal]")).toBeNull()

    const panel = document.getElementById("mobile-menu")
    expect(panel).not.toBeNull()
    expect(within(panel as HTMLElement).getByRole("navigation", { name: /mobile/i })).toBeInTheDocument()
  })

  it("moves focus into the panel and restores it on Escape", async () => {
    const user = userEvent.setup()
    render(
      <DemoModalProvider>
        <Navbar />
      </DemoModalProvider>,
    )

    const toggle = screen.getByRole("button", { name: /^menu$/i })
    await user.click(toggle)

    const close = screen.getByRole("button", { name: /close menu/i })
    await waitFor(() => expect(close).toHaveFocus())

    await user.keyboard("{Escape}")

    await waitFor(() => expect(screen.queryByRole("button", { name: /close menu/i })).toBeNull())
    expect(toggle).toHaveFocus()
    expect(toggle).toHaveAttribute("aria-expanded", "false")
  })
})
