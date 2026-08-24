import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"
import ChatDemo from "@/components/chat-demo"

describe("chat demo", () => {
  it("labels itself as a scripted preview instead of a working assistant", () => {
    render(<ChatDemo />)

    expect(screen.getByRole("heading", { name: /welcome to the smriti demo/i })).toBeInTheDocument()
    expect(document.body.textContent).toMatch(/scripted/i)
    // Leftover developer test data must not come back.
    expect(document.body.textContent).not.toMatch(/kailash/i)
  })

  it("answers with a clearly scripted reply on submit", async () => {
    const user = userEvent.setup()
    render(<ChatDemo />)

    await user.type(screen.getByLabelText(/message \(demo only\)/i), "remember this")
    await user.click(screen.getByRole("button", { name: /send message/i }))

    expect(screen.getByText("remember this")).toBeInTheDocument()
    expect(screen.getAllByText(/scripted reply/i).length).toBeGreaterThan(0)
  })

  it("keeps a way back to the marketing site", () => {
    render(<ChatDemo />)
    expect(screen.getByRole("link", { name: /back to site/i })).toHaveAttribute("href", "/")
  })
})
