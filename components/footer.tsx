import { Brain, Heart } from "lucide-react"

export default function Footer() {
  return (
    <footer className="py-12 px-4 bg-card border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-primary/10">
              <Brain className="w-5 h-5 text-primary" />
            </div>
            <span className="font-semibold text-foreground">AI Arthritis Detection</span>
          </div>

          {/* Copyright */}
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-primary fill-primary" />
            <span>for better healthcare</span>
          </div>

          {/* Year */}
          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Барлық құқықтар қорғалған</p>
        </div>
      </div>
    </footer>
  )
}
