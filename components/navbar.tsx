"use client"

import { useState } from "react"
import { Dumbbell, Menu, X } from "lucide-react"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="mx-auto max-w-7xl flex items-center justify-between px-6 py-4">
        <a href="#" className="flex items-center gap-2">
          <Dumbbell className="h-7 w-7 text-primary" />
          <span className="text-xl font-bold tracking-wider text-foreground uppercase">
            Gym <span className="text-primary">Rat</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          <a href="#hero" className="text-sm uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors duration-300">
            Home
          </a>
          <a href="#workout" className="text-sm uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors duration-300">
            Workouts
          </a>
          <a href="#progress" className="text-sm uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors duration-300">
            Progress
          </a>
          <a
            href="#workout"
            className="bg-primary text-primary-foreground px-5 py-2 text-sm font-semibold uppercase tracking-wider rounded-lg hover:glow-red transition-all duration-300 hover:scale-105"
          >
            Start Training
          </a>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-foreground"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-md border-b border-border px-6 pb-6 flex flex-col gap-4">
          <a href="#hero" onClick={() => setIsOpen(false)} className="text-sm uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">
            Home
          </a>
          <a href="#workout" onClick={() => setIsOpen(false)} className="text-sm uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">
            Workouts
          </a>
          <a href="#progress" onClick={() => setIsOpen(false)} className="text-sm uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">
            Progress
          </a>
          <a
            href="#workout"
            onClick={() => setIsOpen(false)}
            className="bg-primary text-primary-foreground px-5 py-2 text-sm font-semibold uppercase tracking-wider rounded-lg text-center"
          >
            Start Training
          </a>
        </div>
      )}
    </nav>
  )
}
