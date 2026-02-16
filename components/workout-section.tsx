"use client"

import { useState } from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"

interface Exercise {
  name: string
  image: string
}

interface DayPlan {
  day: string
  label: string
  exercises: Exercise[]
}

const weeklyPlan: DayPlan[] = [
  {
    day: "Monday",
    label: "Chest & Tricep",
    exercises: [
      { name: "Barbell Bench Press", image: "/images/exercises/bench-press.jpg" },
      { name: "Incline Dumbbell Press", image: "/images/exercises/incline-press.jpg" },
      { name: "Cable Chest Fly", image: "/images/exercises/chest-fly.jpg" },
      { name: "Tricep Dips", image: "/images/exercises/tricep-dip.jpg" },
      { name: "Tricep Pushdown", image: "/images/exercises/tricep-pushdown.jpg" },
      { name: "Skull Crushers", image: "/images/exercises/skull-crusher.jpg" },
    ],
  },
  {
    day: "Tuesday",
    label: "Back & Bicep",
    exercises: [
      { name: "Deadlift", image: "/images/exercises/deadlift.jpg" },
      { name: "Lat Pulldown", image: "/images/exercises/lat-pulldown.jpg" },
      { name: "Barbell Row", image: "/images/exercises/barbell-row.jpg" },
      { name: "Dumbbell Bicep Curl", image: "/images/exercises/bicep-curl.jpg" },
      { name: "Hammer Curl", image: "/images/exercises/hammer-curl.jpg" },
      { name: "Preacher Curl", image: "/images/exercises/preacher-curl.jpg" },
    ],
  },
  {
    day: "Wednesday",
    label: "Shoulder, Legs & Arms",
    exercises: [
      { name: "Shoulder Press", image: "/images/exercises/shoulder-press.jpg" },
      { name: "Lateral Raise", image: "/images/exercises/lateral-raise.jpg" },
      { name: "Barbell Squat", image: "/images/exercises/squat.jpg" },
      { name: "Leg Press", image: "/images/exercises/leg-press.jpg" },
      { name: "Concentration Curl", image: "/images/exercises/concentration-curl.jpg" },
      { name: "Overhead Extension", image: "/images/exercises/overhead-extension.jpg" },
    ],
  },
  {
    day: "Thursday",
    label: "Chest & Tricep",
    exercises: [
      { name: "Dumbbell Chest Press", image: "/images/exercises/dumbbell-press.jpg" },
      { name: "Cable Crossover", image: "/images/exercises/cable-crossover.jpg" },
      { name: "Chest Dips", image: "/images/exercises/chest-dip.jpg" },
      { name: "Close Grip Bench", image: "/images/exercises/close-grip-bench.jpg" },
      { name: "Tricep Pushdown", image: "/images/exercises/tricep-pushdown.jpg" },
      { name: "Skull Crushers", image: "/images/exercises/skull-crusher.jpg" },
    ],
  },
  {
    day: "Friday",
    label: "Back & Bicep",
    exercises: [
      { name: "Pull-Ups", image: "/images/exercises/pullup.jpg" },
      { name: "Seated Cable Row", image: "/images/exercises/cable-row.jpg" },
      { name: "T-Bar Row", image: "/images/exercises/t-bar-row.jpg" },
      { name: "EZ Bar Curl", image: "/images/exercises/ez-bar-curl.jpg" },
      { name: "Hammer Curl", image: "/images/exercises/hammer-curl.jpg" },
      { name: "Face Pull", image: "/images/exercises/face-pull.jpg" },
    ],
  },
  {
    day: "Saturday",
    label: "Shoulder & Legs",
    exercises: [
      { name: "Shoulder Press", image: "/images/exercises/shoulder-press.jpg" },
      { name: "Front Raise", image: "/images/exercises/front-raise.jpg" },
      { name: "Rear Delt Fly", image: "/images/exercises/rear-delt-fly.jpg" },
      { name: "Leg Extension", image: "/images/exercises/leg-extension.jpg" },
      { name: "Leg Curl", image: "/images/exercises/leg-curl.jpg" },
      { name: "Calf Raise", image: "/images/exercises/calf-raise.jpg" },
    ],
  },
]

function ExerciseCard({ exercise }: { exercise: Exercise }) {
  return (
    <div className="group/card relative overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:scale-105 hover:border-primary hover:glow-red-sm hover:shadow-xl">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={exercise.image}
          alt={exercise.name}
          fill
          className="object-cover transition-transform duration-500 group-hover/card:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-3">
          <p className="text-sm font-semibold uppercase tracking-wider text-white">
            {exercise.name}
          </p>
        </div>
      </div>
    </div>
  )
}

export function WorkoutSection() {
  const [activeDay, setActiveDay] = useState(0)

  return (
    <section id="workout" className="relative bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-primary font-mono font-medium">
            Weekly Program
          </p>
          <h2 className="text-4xl font-bold uppercase tracking-wider text-foreground md:text-5xl lg:text-6xl text-balance">
            Your <span className="text-primary text-glow-red">Workout</span> Plan
          </h2>
          <p className="mt-4 text-muted-foreground max-w-lg mx-auto font-mono text-sm leading-relaxed">
            Six days of structured training. Every muscle, every rep, every set — designed to build the best version of you.
          </p>
        </div>

        {/* Day Tabs */}
        <div className="mb-12 flex flex-wrap justify-center gap-2 md:gap-3">
          {weeklyPlan.map((plan, index) => (
            <button
              key={plan.day}
              onClick={() => setActiveDay(index)}
              className={cn(
                "rounded-lg px-4 py-2.5 text-xs font-semibold uppercase tracking-wider transition-all duration-300 md:px-6 md:py-3 md:text-sm",
                activeDay === index
                  ? "bg-primary text-primary-foreground glow-red-sm scale-105"
                  : "bg-secondary text-secondary-foreground hover:bg-primary/20 hover:text-primary"
              )}
            >
              <span className="hidden sm:inline">{plan.day}</span>
              <span className="sm:hidden">{plan.day.slice(0, 3)}</span>
            </button>
          ))}
        </div>

        {/* Day Label */}
        <div className="mb-8 text-center">
          <h3 className="text-2xl font-bold uppercase tracking-wider text-foreground md:text-3xl">
            {weeklyPlan[activeDay].day} —{" "}
            <span className="text-primary">{weeklyPlan[activeDay].label}</span>
          </h3>
        </div>

        {/* Exercise Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-6">
          {weeklyPlan[activeDay].exercises.map((exercise) => (
            <ExerciseCard key={`${weeklyPlan[activeDay].day}-${exercise.name}`} exercise={exercise} />
          ))}
        </div>
      </div>
    </section>
  )
}
