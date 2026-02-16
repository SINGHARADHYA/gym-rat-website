"use client"

import { useRef, useCallback, useState } from "react"
import Image from "next/image"
import { ChevronDown } from "lucide-react"

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const revealRef = useRef<HTMLDivElement>(null)
  const [isHovering, setIsHovering] = useState(false)

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    if (!sectionRef.current || !revealRef.current) return
    const rect = sectionRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    revealRef.current.style.clipPath = `circle(150px at ${x}px ${y}px)`
  }, [])

  const handleMouseEnter = useCallback(() => {
    setIsHovering(true)
  }, [])

  const handleMouseLeave = useCallback(() => {
    setIsHovering(false)
    if (revealRef.current) {
      revealRef.current.style.clipPath = `circle(0px at 50% 50%)`
    }
  }, [])

  const handleTouchMove = useCallback((e: React.TouchEvent<HTMLElement>) => {
    if (!sectionRef.current || !revealRef.current) return
    const touch = e.touches[0]
    const rect = sectionRef.current.getBoundingClientRect()
    const x = touch.clientX - rect.left
    const y = touch.clientY - rect.top
    revealRef.current.style.clipPath = `circle(120px at ${x}px ${y}px)`
    setIsHovering(true)
  }, [])

  const handleTouchEnd = useCallback(() => {
    setIsHovering(false)
    if (revealRef.current) {
      revealRef.current.style.clipPath = `circle(0px at 50% 50%)`
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative h-screen w-full overflow-hidden cursor-none select-none"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Layer 1 (bottom): Weak / skinny image - always fully visible */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-weak.jpg"
          alt="Starting point of fitness transformation"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Layer 2 (top): Muscular image - clipped to a circle around mouse */}
      <div
        ref={revealRef}
        className="absolute inset-0"
        style={{
          clipPath: "circle(0px at 50% 50%)",
          transition: "clip-path 250ms ease-out",
        }}
      >
        <Image
          src="/images/hero-strong.jpg"
          alt="Muscular bodybuilder representing transformation goal"
          fill
          className="object-cover"
        />
        {/* Subtle red tint on revealed area */}
        <div className="absolute inset-0 bg-red-900/10" />
      </div>

      {/* Glowing ring cursor indicator (visible only while hovering) */}
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{ mixBlendMode: "screen" }}
      >
        <div
          ref={(el) => {
            if (!el) return
            const section = sectionRef.current
            if (!section) return
            const onMove = (e: MouseEvent) => {
              const rect = section.getBoundingClientRect()
              el.style.left = `${e.clientX - rect.left}px`
              el.style.top = `${e.clientY - rect.top}px`
            }
            section.addEventListener("mousemove", onMove)
            return () => section.removeEventListener("mousemove", onMove)
          }}
          className={`absolute -translate-x-1/2 -translate-y-1/2 h-[300px] w-[300px] rounded-full transition-opacity duration-300 ${
            isHovering ? "opacity-100" : "opacity-0"
          }`}
          style={{
            background:
              "radial-gradient(circle, transparent 45%, rgba(220,38,38,0.15) 55%, transparent 70%)",
          }}
        />
      </div>

      {/* Content overlay */}
      <div className="relative z-20 flex h-full flex-col items-center justify-center px-6 text-center pointer-events-none">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-red-400/70 font-medium font-mono">
          Hover to Reveal
        </p>
        <h1 className="text-5xl font-bold uppercase tracking-wider text-white md:text-7xl lg:text-8xl text-balance">
          Become the{" "}
          <span className="text-primary text-glow-red">Beast</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-300 font-mono font-light">
          Your transformation starts now. No excuses, no shortcuts — just
          raw dedication and iron will.
        </p>
        <a
          href="#workout"
          className="pointer-events-auto mt-10 inline-flex items-center gap-2 rounded-lg bg-primary px-8 py-4 text-sm font-bold uppercase tracking-widest text-primary-foreground glow-red transition-all duration-300 hover:scale-105 cursor-pointer"
        >
          Start Your Journey
        </a>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2 animate-bounce">
        <ChevronDown className="h-8 w-8 text-white/60" />
      </div>
    </section>
  )
}
