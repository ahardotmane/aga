import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Services } from "@/components/services"
import { About } from "@/components/about"
import { Portfolio } from "@/components/portfolio"
import { Footer } from "@/components/footer"
import { LanguageProvider } from "@/components/language-context"

export default function Page() {
  return (
    <LanguageProvider>
      <div className="min-h-screen relative overflow-hidden" style={{ backgroundColor: "#f4f4f4" }}>
        {/* Floating symbols background */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Plus symbols */}
          <div className="floating-symbol plus-1">+</div>
          <div className="floating-symbol plus-2">+</div>
          <div className="floating-symbol plus-3">+</div>
          <div className="floating-symbol plus-4">+</div>
          <div className="floating-symbol plus-5">+</div>

          {/* Dot symbols */}
          <div className="floating-symbol dot-1">.</div>
          <div className="floating-symbol dot-2">.</div>
          <div className="floating-symbol dot-3">.</div>
          <div className="floating-symbol dot-4">.</div>
          <div className="floating-symbol dot-5">.</div>
          <div className="floating-symbol dot-6">.</div>

          {/* Triangle symbols */}
          <div className="floating-symbol triangle-1">▲</div>
          <div className="floating-symbol triangle-2">▲</div>
          <div className="floating-symbol triangle-3">▲</div>
          <div className="floating-symbol triangle-4">▲</div>
          <div className="floating-symbol triangle-5">▲</div>
        </div>

        {/* Header */}
        <Header />

        {/* Hero Section */}
        <section id="accueil">
          <Hero />
        </section>

        {/* Services Section */}
        <Services />

        {/* About Section */}
        <About />

        {/* Portfolio Section */}
        <Portfolio />

        {/* Footer */}
        <Footer />
      </div>
    </LanguageProvider>
  )
}
