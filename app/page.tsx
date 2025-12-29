"use client"

import { useState, useEffect } from "react"
import Navbar from "@/components/navbar"
import Hero from "@/components/hero"
import ProblemSection from "@/components/sections/problem-section"
import HowItWorks from "@/components/sections/how-it-works"
import ResearchSection from "@/components/sections/research-section"
import DevelopersSection from "@/components/sections/developers-section"
import BlogPreview from "@/components/sections/blog-preview"
import Footer from "@/components/footer"
import LoginModal from "@/components/login-modal"
import GoToTopButton from "@/components/go-to-top-button"

export default function Home() {
  const [isLoginOpen, setIsLoginOpen] = useState(false)
  const [isDark, setIsDark] = useState(true)
  const [isMobileDevice, setIsMobileDevice] = useState(false)

  useEffect(() => {
    const savedTheme = localStorage.getItem("smriti-theme")
    if (savedTheme) {
      setIsDark(savedTheme === "dark")
      document.documentElement.classList.toggle("dark", savedTheme === "dark")
    } else {
      document.documentElement.classList.add("dark")
    }

    const mobileRegex = /Android|iPhone|iPad|iPod|webOS|BlackBerry|IEMobile|Opera Mini/i
    const isMobile = mobileRegex.test(navigator.userAgent)

    setIsMobileDevice(isMobile)
    if (isMobile) {
      if (typeof window !== "undefined") {
        window.location.href = "about:blank"
      }
    }
  }, [])

  const toggleTheme = () => {
    const newDark = !isDark
    setIsDark(newDark)
    localStorage.setItem("smriti-theme", newDark ? "dark" : "light")
    document.documentElement.classList.toggle("dark", newDark)
  }

  return (
    <div className="relative">
      <Navbar onLoginClick={() => setIsLoginOpen(true)} onThemeToggle={toggleTheme} isDark={isDark} />
      <Hero onLoginClick={() => setIsLoginOpen(true)} />
      <ProblemSection />
      <HowItWorks />
      <ResearchSection />
      <DevelopersSection />
      <BlogPreview />
      <Footer onLoginClick={() => setIsLoginOpen(true)} />
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />

      <GoToTopButton />
    </div>
  )
}
