"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Activity, Brain, Scan } from "lucide-react"

export default function HeroSection() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const scrollToUpload = () => {
    document.getElementById("detection")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />

        {/* Animated Particles */}
        {mounted && (
          <>
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute w-2 h-2 rounded-full bg-primary/20 animate-particle"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 8}s`,
                  animationDuration: `${8 + Math.random() * 4}s`,
                }}
              />
            ))}
          </>
        )}

        {/* Pulse Rings */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="w-96 h-96 rounded-full border border-primary/10 animate-pulse-ring" />
          <div
            className="absolute inset-0 w-96 h-96 rounded-full border border-primary/20 animate-pulse-ring"
            style={{ animationDelay: "0.5s" }}
          />
          <div
            className="absolute inset-0 w-96 h-96 rounded-full border border-primary/30 animate-pulse-ring"
            style={{ animationDelay: "1s" }}
          />
        </div>

        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,0,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      {/* Content */}
      <div
        className={`relative z-10 text-center px-4 max-w-5xl mx-auto transition-all duration-1000 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        {/* Floating Icons */}
        <div className="flex justify-center gap-8 mb-8">
          <div
            className="p-4 rounded-2xl bg-card/80 backdrop-blur-sm border border-border shadow-lg animate-float"
            style={{ animationDelay: "0s" }}
          >
            <Brain className="w-8 h-8 text-primary" />
          </div>
          <div
            className="p-4 rounded-2xl bg-card/80 backdrop-blur-sm border border-border shadow-lg animate-float"
            style={{ animationDelay: "0.5s" }}
          >
            <Activity className="w-8 h-8 text-primary" />
          </div>
          <div
            className="p-4 rounded-2xl bg-card/80 backdrop-blur-sm border border-border shadow-lg animate-float"
            style={{ animationDelay: "1s" }}
          >
            <Scan className="w-8 h-8 text-primary" />
          </div>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 text-balance leading-tight">
          Артритті жасанды интеллект арқылы анықтау
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-3xl mx-auto text-pretty leading-relaxed">
          Біздің жүйе медициналық суреттерді талдау арқылы артритті анықтайды. Жасанды интеллект технологиясы
          дәрігерлерге ерте диагноз қоюға көмектеседі.
        </p>

        {/* CTA Button */}
        <Button
          onClick={scrollToUpload}
          size="lg"
          className="text-lg px-8 py-6 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/25 transition-all hover:scale-105 hover:shadow-xl hover:shadow-primary/30"
        >
          <Scan className="w-5 h-5 mr-2" />
          Суретті жүктеу
        </Button>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
          {[
            { value: "99%", label: "Дәлдік" },
            { value: "< 5с", label: "Талдау уақыты" },
            { value: "24/7", label: "Қолжетімділік" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-primary">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-muted-foreground/50 rounded-full" />
        </div>
      </div>
    </section>
  )
}
