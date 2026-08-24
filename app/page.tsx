import Navbar from "@/components/navbar"
import Hero from "@/components/hero"
import ProblemSection from "@/components/sections/problem-section"
import HowItWorks from "@/components/sections/how-it-works"
import ResearchSection from "@/components/sections/research-section"
import DevelopersSection from "@/components/sections/developers-section"
import BlogPreview from "@/components/sections/blog-preview"
import Footer from "@/components/footer"
import GoToTopButton from "@/components/go-to-top-button"
import { DemoModalProvider } from "@/components/demo-modal-context"

/**
 * Server component. Only the pieces that need interactivity (navbar, hero
 * headline rotation, carousels, demo dialog) are client components.
 */
export default function Home() {
  return (
    <DemoModalProvider>
      <div className="relative">
        <Navbar />
        <main id="main">
          <Hero />
          <ProblemSection />
          <HowItWorks />
          <ResearchSection />
          <DevelopersSection />
          <BlogPreview />
        </main>
        <Footer />
        <GoToTopButton />
      </div>
    </DemoModalProvider>
  )
}
