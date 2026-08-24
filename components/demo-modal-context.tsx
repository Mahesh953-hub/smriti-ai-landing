"use client"

import { createContext, useCallback, useContext, useState, type ReactNode } from "react"
import DemoModal from "@/components/demo-modal"

/**
 * Consumers only ever need to open the dialog, so the context value is a single
 * stable callback — opening or closing the modal never re-renders the navbar,
 * hero or footer.
 */
const DemoModalContext = createContext<(() => void) | null>(null)

/**
 * Owns the demo dialog state so the page shell and the static marketing
 * sections can stay server components instead of the whole homepage opting in
 * to client rendering.
 */
export function DemoModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)

  const open = useCallback(() => setIsOpen(true), [])
  const close = useCallback(() => setIsOpen(false), [])

  return (
    <DemoModalContext.Provider value={open}>
      {children}
      <DemoModal isOpen={isOpen} onClose={close} />
    </DemoModalContext.Provider>
  )
}

/** Returns the callback that opens the demo dialog. */
export function useDemoModal(): () => void {
  const open = useContext(DemoModalContext)
  if (!open) {
    throw new Error("useDemoModal must be used inside <DemoModalProvider>")
  }
  return open
}
