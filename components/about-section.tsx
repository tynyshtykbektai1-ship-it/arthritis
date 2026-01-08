"use client"

import { useEffect, useRef, useState } from "react"
import { Card } from "@/components/ui/card"
import { Bone, HeartPulse, Microscope, ShieldCheck } from "lucide-react"

const features = [
  {
    icon: Bone,
    title: "Артрит туралы",
    description:
      "Артрит — буындардың қабынуына байланысты ауру. Ол буындарда ауырсыну, қатаю және қозғалыс қиындықтарын тудырады.",
  },
  {
    icon: HeartPulse,
    title: "Ерте анықтау маңыздылығы",
    description: "Артритті ерте анықтау емдеу тиімділігін арттырады және буындардың бұзылуын болдырмауға көмектеседі.",
  },
  {
    icon: Microscope,
    title: "AI диагностикасы",
    description: "Жасанды интеллект рентген суреттерін талдап, артриттің түрлерін жоғары дәлдікпен анықтайды.",
  },
  {
    icon: ShieldCheck,
    title: "Қауіпсіз және жылдам",
    description: "Деректеріңіз қорғалған. Талдау бірнеше секундта аяқталады және нәтижелер бірден көрсетіледі.",
  },
]

export default function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 px-4 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">Артрит деген не?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Артрит туралы білу және оны жасанды интеллект арқылы анықтау жолдары
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              className={`p-6 bg-card/80 backdrop-blur-sm border border-border hover:border-primary/30 transition-all duration-500 hover:shadow-lg hover:shadow-primary/5 group ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Animated Joint Illustration */}
        <div
          className={`mt-16 flex justify-center transition-all duration-1000 delay-500 ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
        >
          <div className="relative w-64 h-64">
            {/* Stylized Joint */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                {/* Upper Bone */}
                <div className="w-16 h-32 bg-gradient-to-b from-muted to-muted/50 rounded-t-full border border-border" />
                {/* Joint */}
                <div className="w-20 h-8 -ml-2 bg-primary/20 rounded-full border border-primary/30 animate-pulse" />
                {/* Lower Bone */}
                <div className="w-16 h-32 bg-gradient-to-t from-muted to-muted/50 rounded-b-full border border-border" />
              </div>
            </div>
            {/* Scanning Effect */}
            <div className="absolute inset-0 overflow-hidden rounded-full">
              <div className="w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent animate-scan-line" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
