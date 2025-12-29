"use client"

import { useState, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Send, LogOut, Settings, User, Plus, Heart, Zap, Sliders } from "lucide-react"

export default function ChatPage() {
  const [isDark, setIsDark] = useState(true)
  const [messages, setMessages] = useState<{ role: string; content: string }[]>([])
  const [inputValue, setInputValue] = useState("")
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [userName, setUserName] = useState("Kailash")

  useEffect(() => {
    const savedTheme = localStorage.getItem("smriti-theme")
    if (savedTheme) {
      setIsDark(savedTheme === "dark")
      document.documentElement.classList.toggle("dark", savedTheme === "dark")
    }
  }, [])

  const toggleTheme = () => {
    const newDark = !isDark
    setIsDark(newDark)
    localStorage.setItem("smriti-theme", newDark ? "dark" : "light")
    document.documentElement.classList.toggle("dark", newDark)
  }

  const handleSendMessage = () => {
    if (!inputValue.trim()) return
    setMessages([
      ...messages,
      { role: "user", content: inputValue },
      { role: "assistant", content: "I remember that. How can I help?" },
    ])
    setInputValue("")
  }

  const recentMemories = [
    {
      title: "Ultroid Plugin Development...",
      date: "Dec 28th",
      description:
        "Your name is User Coding Helper. Your task is to create plugins for the Ultroid Telegram userbot. Follow these guidelines: 1. Imports: Include all necessary imports as demonstrated in the example code provided below. 2. Command Creation: Generate a random command. Ensure that this command can either...",
      count: 25,
    },
  ]

  return (
    <div
      className="h-screen flex flex-col"
      style={{
        background:
          "linear-gradient(135deg, var(--gradient-bg-start), var(--gradient-bg-mid) 50%, var(--gradient-bg-end))",
      }}
    >
      {/* Header */}
      <div className="glass-panel m-4 rounded-2xl p-4 flex items-center justify-between">
        {/* Left: Logo and Branding */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-400/50 to-blue-500/30 flex items-center justify-center flex-shrink-0">
            <span className="text-lg font-serif font-light" style={{ color: "var(--color-teal)" }}>
              Σ
            </span>
          </div>
          <div>
            <p className="text-sm font-light font-serif" style={{ color: "var(--text-primary)" }}>
              SmritiAI
            </p>
            <p className="text-xs" style={{ color: "var(--text-tertiary)" }}>
              Memory Active
            </p>
          </div>
        </div>

        {/* Center: Action buttons */}
        <div className="hidden md:flex items-center gap-2">
          <button className="p-2 rounded-lg transition-all hover:bg-white/10" title="Add Memory">
            <Plus size={18} style={{ color: "var(--color-teal)" }} />
          </button>
          <button className="p-2 rounded-lg transition-all hover:bg-white/10" title="Favorites">
            <Heart size={18} style={{ color: "var(--color-pink)" }} />
          </button>
          <button className="p-2 rounded-lg transition-all hover:bg-white/10" title="Quick actions">
            <Zap size={18} style={{ color: "var(--color-yellow)" }} />
          </button>
          <button className="p-2 rounded-lg transition-all hover:bg-white/10" title="Settings">
            <Sliders size={18} style={{ color: "var(--text-secondary)" }} />
          </button>
        </div>

        {/* Right: Theme toggle and menu */}
        <div className="flex items-center gap-2 relative">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg transition-all hover:bg-white/10"
            title="Toggle theme"
          >
            {isDark ? (
              <svg className="w-5 h-5" style={{ color: "var(--color-yellow)" }} fill="currentColor" viewBox="0 0 20 20">
                <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" style={{ color: "var(--color-blue)" }} fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 2a1 1 0 011 1v2a1 1 0 11-2 0V3a1 1 0 011-1zm4.293 1.293a1 1 0 011.414 0l1.414 1.414a1 1 0 11-1.414 1.414L14.586 4.707a1 1 0 010-1.414zm2.828 2.828a1 1 0 011.414 0l1.414 1.414a1 1 0 11-1.414 1.414l-1.414-1.414a1 1 0 010-1.414zm.707 4.243a1 1 0 11-1.414 1.414L17 12.414a1 1 0 011.414-1.414l1.414 1.414zM10 18a1 1 0 011-1h2a1 1 0 110 2h-2a1 1 0 01-1-1zm-4.293-2.707a1 1 0 011.414 0l1.414 1.414a1 1 0 11-1.414 1.414L5.414 15.293a1 1 0 010-1.414zM4 12a1 1 0 11-2 0 1 1 0 012 0zm3.586-1.293a1 1 0 01-1.414-1.414l1.414-1.414a1 1 0 011.414 1.414l-1.414 1.414z"
                  clipRule="evenodd"
                />
              </svg>
            )}
          </button>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 rounded-lg transition-all hover:bg-white/10"
          >
            <span style={{ color: "var(--text-primary)" }}>⋮</span>
          </button>

          {isMenuOpen && (
            <div className="absolute top-12 right-0 glass-panel rounded-xl w-48 z-50 overflow-hidden">
              <button className="w-full text-left px-4 py-3 hover:bg-white/10 transition-colors flex items-center gap-2 text-sm border-b border-white/10">
                <User size={16} /> Profile
              </button>
              <button className="w-full text-left px-4 py-3 hover:bg-white/10 transition-colors flex items-center gap-2 text-sm border-b border-white/10">
                <Settings size={16} /> Settings
              </button>
              <button
                onClick={() => {
                  localStorage.removeItem("smriti-theme")
                  window.location.href = "/"
                }}
                className="w-full text-left px-4 py-3 hover:bg-white/10 transition-colors flex items-center gap-2 text-sm"
              >
                <LogOut size={16} /> Logout
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-4">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center py-20">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-pink-400/20 to-blue-500/20 flex items-center justify-center mb-6">
              <span className="text-4xl font-serif" style={{ color: "var(--color-teal)" }}>
                Σ
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-light mb-3" style={{ color: "var(--text-primary)" }}>
              Welcome, {userName}
            </h1>
            <p style={{ color: "var(--text-secondary)" }} className="max-w-md text-base">
              Your memory is active and ready. Start a conversation and I'll remember everything.
            </p>

            {/* Suggestion chips */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12 max-w-3xl">
              {["Ask me anything", "Explore my capabilities", "View my memories"].map((suggestion, i) => (
                <button
                  key={i}
                  onClick={() => setInputValue(suggestion)}
                  className="glass-panel px-4 py-3 rounded-lg text-sm transition-all hover:bg-white/20"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className="glass-panel p-4 rounded-2xl max-w-xs"
                  style={{
                    background: msg.role === "user" ? "var(--color-teal)" : "var(--glass-bg)",
                    color: msg.role === "user" ? "#000" : "var(--text-primary)",
                  }}
                >
                  <p className="text-sm leading-relaxed">{msg.content}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Memory history indicator */}
        {messages.length > 0 && (
          <div className="text-center py-8">
            <p style={{ color: "var(--text-tertiary)" }} className="text-xs">
              Scroll down to see memories
            </p>
          </div>
        )}

        {/* Recent memories section */}
        {messages.length === 0 && (
          <div className="mt-auto pt-8 space-y-3">
            {recentMemories.map((memory, i) => (
              <div key={i} className="glass-panel p-4 rounded-lg cursor-pointer hover:bg-white/10 transition-all">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="text-sm font-light" style={{ color: "var(--text-primary)" }}>
                      {memory.title}
                    </p>
                    <p className="text-xs mt-1" style={{ color: "var(--text-tertiary)" }}>
                      {memory.date}
                    </p>
                    <p className="text-xs mt-2 line-clamp-2" style={{ color: "var(--text-secondary)" }}>
                      {memory.description}
                    </p>
                  </div>
                  <span className="text-xs font-mono ml-2" style={{ color: "var(--text-tertiary)" }}>
                    {memory.count} memories
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="px-4 pb-4">
        <div className="flex gap-2 md:gap-3">
          <button
            className="p-3 md:p-3 rounded-lg transition-all hidden md:flex items-center justify-center"
            style={{ background: "rgba(255, 255, 255, 0.1)" }}
          >
            <Plus size={18} style={{ color: "var(--text-secondary)" }} />
          </button>
          <Input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
            placeholder="Ask your SmritiAI..."
            className="flex-1 rounded-full h-12 border-0"
            style={{
              background: "rgba(255, 255, 255, 0.08)",
              color: "var(--text-primary)",
            }}
          />
          <button
            onClick={handleSendMessage}
            className="rounded-full h-12 w-12 p-0 transition-all duration-200 flex items-center justify-center"
            style={{
              background: "var(--color-teal)",
              color: "#000",
            }}
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}
