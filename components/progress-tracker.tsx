"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { Footprints, Flame, Dumbbell } from "lucide-react"

interface ProgressData {
  steps: number
  calories: number
  exercises: number
}

function AnimatedNumber({ value, duration = 1500 }: { value: number; duration?: number }) {
  const [display, setDisplay] = useState(0)
  const frameRef = useRef<number | null>(null)

  useEffect(() => {
    if (value === 0) {
      setDisplay(0)
      return
    }

    const startTime = performance.now()
    const startValue = 0

    function animate(currentTime: number) {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = Math.round(startValue + (value - startValue) * eased)
      setDisplay(current)

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate)
      }
    }

    frameRef.current = requestAnimationFrame(animate)

    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current)
    }
  }, [value, duration])

  return <span>{display.toLocaleString()}</span>
}

function CircularProgress({
  value,
  max,
  label,
  icon: Icon,
}: {
  value: number
  max: number
  label: string
  icon: React.ComponentType<{ className?: string }>
}) {
  const percentage = max > 0 ? Math.min((value / max) * 100, 100) : 0
  const circumference = 2 * Math.PI * 45
  const offset = circumference - (percentage / 100) * circumference

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative h-32 w-32">
        <svg className="h-32 w-32 -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
            className="text-secondary"
          />
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="text-primary transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <Icon className="h-6 w-6 text-primary mb-1" />
          <span className="text-xl font-bold text-foreground">
            <AnimatedNumber value={Math.round(percentage)} />
            <span className="text-xs text-muted-foreground">%</span>
          </span>
        </div>
      </div>
      <span className="text-xs uppercase tracking-widest text-muted-foreground font-mono">
        {label}
      </span>
    </div>
  )
}

function ProgressBar({
  value,
  max,
  label,
  unit,
}: {
  value: number
  max: number
  label: string
  unit: string
}) {
  const percentage = max > 0 ? Math.min((value / max) * 100, 100) : 0

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold uppercase tracking-wider text-foreground">
          {label}
        </span>
        <span className="text-sm font-mono text-primary">
          <AnimatedNumber value={value} /> / {max.toLocaleString()} {unit}
        </span>
      </div>
      <div className="h-3 w-full overflow-hidden rounded-full bg-secondary">
        <div
          className="h-full rounded-full bg-primary transition-all duration-1000 ease-out glow-red-sm"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}

export function ProgressTracker() {
  const [steps, setSteps] = useState("")
  const [calories, setCalories] = useState("")
  const [exercises, setExercises] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [progress, setProgress] = useState<ProgressData>({ steps: 0, calories: 0, exercises: 0 })

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault()
      const newProgress: ProgressData = {
        steps: parseInt(steps) || 0,
        calories: parseInt(calories) || 0,
        exercises: parseInt(exercises) || 0,
      }
      setProgress(newProgress)
      setSubmitted(true)
    },
    [steps, calories, exercises]
  )

  const handleReset = useCallback(() => {
    setSteps("")
    setCalories("")
    setExercises("")
    setProgress({ steps: 0, calories: 0, exercises: 0 })
    setSubmitted(false)
  }, [])

  return (
    <section id="progress" className="relative bg-background py-20 md:py-28">
      {/* Subtle top divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-primary font-mono font-medium">
            Stay Accountable
          </p>
          <h2 className="text-4xl font-bold uppercase tracking-wider text-foreground md:text-5xl lg:text-6xl text-balance">
            Track Your{" "}
            <span className="text-primary text-glow-red">Progress</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-lg mx-auto font-mono text-sm leading-relaxed">
            {"Log your daily stats and watch your transformation unfold. Every step counts."}
          </p>
        </div>

        <div className="mx-auto max-w-4xl">
          {/* Input Form */}
          <div className="rounded-2xl border border-border bg-card/60 backdrop-blur-sm p-6 md:p-8">
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="flex flex-col gap-2">
                  <label htmlFor="steps" className="text-xs uppercase tracking-widest text-muted-foreground font-mono">
                    Steps Taken
                  </label>
                  <div className="relative">
                    <Footprints className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary" />
                    <input
                      id="steps"
                      type="number"
                      min={0}
                      placeholder="e.g. 8000"
                      value={steps}
                      onChange={(e) => setSteps(e.target.value)}
                      className="w-full rounded-lg border border-border bg-input px-4 py-3 pl-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary transition-colors font-mono"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="calories" className="text-xs uppercase tracking-widest text-muted-foreground font-mono">
                    Calories Burned
                  </label>
                  <div className="relative">
                    <Flame className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary" />
                    <input
                      id="calories"
                      type="number"
                      min={0}
                      placeholder="e.g. 500"
                      value={calories}
                      onChange={(e) => setCalories(e.target.value)}
                      className="w-full rounded-lg border border-border bg-input px-4 py-3 pl-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary transition-colors font-mono"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="exercises" className="text-xs uppercase tracking-widest text-muted-foreground font-mono">
                    Exercises Done
                  </label>
                  <div className="relative">
                    <Dumbbell className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary" />
                    <input
                      id="exercises"
                      type="number"
                      min={0}
                      placeholder="e.g. 6"
                      value={exercises}
                      onChange={(e) => setExercises(e.target.value)}
                      className="w-full rounded-lg border border-border bg-input px-4 py-3 pl-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary transition-colors font-mono"
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-3 justify-center">
                <button
                  type="submit"
                  className="bg-primary text-primary-foreground px-8 py-3 text-sm font-bold uppercase tracking-widest rounded-lg glow-red hover:scale-105 transition-all duration-300"
                >
                  Log Progress
                </button>
                {submitted && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="bg-secondary text-secondary-foreground px-8 py-3 text-sm font-bold uppercase tracking-widest rounded-lg hover:bg-secondary/80 transition-all duration-300"
                  >
                    Reset
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Progress Display */}
          {submitted && (
            <div className="mt-10 flex flex-col gap-10">
              {/* Circular Indicators */}
              <div className="flex flex-wrap justify-center gap-8 md:gap-16">
                <CircularProgress
                  value={progress.steps}
                  max={10000}
                  label="Steps Goal"
                  icon={Footprints}
                />
                <CircularProgress
                  value={progress.calories}
                  max={800}
                  label="Calorie Goal"
                  icon={Flame}
                />
                <CircularProgress
                  value={progress.exercises}
                  max={6}
                  label="Exercise Goal"
                  icon={Dumbbell}
                />
              </div>

              {/* Progress Bars */}
              <div className="rounded-2xl border border-border bg-card/60 backdrop-blur-sm p-6 md:p-8 flex flex-col gap-6">
                <ProgressBar
                  value={progress.steps}
                  max={10000}
                  label="Steps"
                  unit="steps"
                />
                <ProgressBar
                  value={progress.calories}
                  max={800}
                  label="Calories"
                  unit="kcal"
                />
                <ProgressBar
                  value={progress.exercises}
                  max={6}
                  label="Exercises"
                  unit="done"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
