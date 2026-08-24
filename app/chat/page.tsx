import ChatDemo from "@/components/chat-demo"
import { buildPageMetadata } from "@/lib/metadata"

export const metadata = buildPageMetadata({
  title: "Chat demo",
  description: "A scripted preview of the Smriti interaction model. No AI model, no backend, nothing stored.",
  path: "/chat",
})

export default function ChatPage() {
  return <ChatDemo />
}
