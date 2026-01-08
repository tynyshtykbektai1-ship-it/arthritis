"use client"

import { useEffect, useRef, useState } from "react"
import { AlertTriangle, Stethoscope, Shield } from "lucide-react"

export default function DisclaimerSection() {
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
      <div className="max-w-4xl mx-auto">
        <div
          className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          {/* Warning Card */}
          <div className="p-8 rounded-2xl bg-amber-500/10 border border-amber-500/20">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 p-3 rounded-xl bg-amber-500/20">
                <AlertTriangle className="w-8 h-8 text-amber-600" />
              </div>

              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-foreground">Медициналық ескерту</h3>

                <div className="space-y-3 text-muted-foreground leading-relaxed">
                  <p>
                    <strong className="text-foreground">Бұл жүйе соңғы диагноз емес.</strong> Жасанды интеллект арқылы
                    алынған нәтижелер тек ақпараттық мақсатта берілген және медициналық кеңес ретінде қарастырылмауы
                    керек.
                  </p>

                  <p>
                    AI жүйесі дәрігерлерге көмекші құрал ретінде жасалған. Нақты диагноз қою және емдеу жоспарын құру
                    үшін білікті дәрігерге жүгіну қажет.
                  </p>
                </div>

                {/* Info Cards */}
                <div className="grid md:grid-cols-2 gap-4 mt-6">
                  <div className="flex items-start gap-3 p-4 rounded-xl bg-card border border-border">
                    <Stethoscope className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium text-foreground text-sm">Дәрігерге жүгіну</p>
                      <p className="text-sm text-muted-foreground">Нәтижелерді дәрігерге көрсетіңіз</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4 rounded-xl bg-card border border-border">
                    <Shield className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium text-foreground text-sm">Деректер қорғалған</p>
                      <p className="text-sm text-muted-foreground">Суреттер сақталмайды</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
