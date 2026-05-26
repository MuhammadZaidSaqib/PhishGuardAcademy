import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { HeroSection } from "@/components/hero-section";
import { FeaturesSection } from "@/components/sections/features-section";
import { HowItWorksSection } from "@/components/sections/how-it-works-section";
import { StatsSection } from "@/components/sections/stats-section";
import { QuizPreviewSection } from "@/components/sections/quiz-preview-section";
import { PhishingDetector } from "@/components/phishing-detector";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <StatsSection />

      {/* Bonus: mock AI tools preview on landing */}
      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold mb-2">Try Our Security Tools</h2>
            <p className="text-muted-foreground text-sm">
              Demo analyzers — integrate with your SOC API in production
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <PhishingDetector />
          </div>
        </div>
      </section>

      <QuizPreviewSection />
      <Footer />
    </main>
  );
}
