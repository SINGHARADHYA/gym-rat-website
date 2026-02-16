import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { WorkoutSection } from "@/components/workout-section"
import { ProgressTracker } from "@/components/progress-tracker"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <WorkoutSection />
      <ProgressTracker />
      <Footer />
    </main>
  )
}
